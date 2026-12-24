import { alwaysDrawn, families, guidance, laws, questions, rules, start, tunes } from "./options.js";
import { principle } from "./principles.js";
import { dress, sample } from "./samples.js";

const storageKey = "configurator";
const singles = Object.keys(questions).filter((key) => questions[key].pick === "one");
const samples = []; // { box, over }: `over` is what this sample always shows
const refreshers = [];

/* What has been chosen */

const state = load();

function load() {
  const clean = { name: "", picks: {}, techniques: [], tuned: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey)) ?? {};
    if (typeof saved.name === "string") clean.name = saved.name.slice(0, 24);
    for (const key of singles) if (Object.hasOwn(questions[key].options, saved.picks?.[key] ?? "")) clean.picks[key] = saved.picks[key];
    clean.techniques = Object.keys(questions.technique.options).filter((key) => saved.techniques?.includes(key));
    for (const [key, [, min, max]] of Object.entries(tunes)) {
      const value = saved.tuned?.[key];
      if (Number.isFinite(value) && value >= min && value <= max) clean.tuned[key] = value;
    }
  } catch {
    // Nothing saved, or storage is switched off: start fresh.
  }
  return clean;
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // The page still works, it just won't remember.
  }
}

const suggestedBy = (style) => questions.style.options[style]?.[2] ?? {};
const look = (style = state.picks.style) => ({ ...start, ...suggestedBy(style), ...state.picks });
const starting = Object.fromEntries(Object.entries(tunes).map(([key, tune]) => [key, tune[4]]));
const tuning = (style = state.picks.style) => ({ ...starting, ...questions.style.options[style]?.[3], ...state.tuned });

/* Drawing the page */

function make(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) key.includes("-") ? el.setAttribute(key, value) : (el[key] = value);
  el.append(...children);
  return el;
}

function addSample(view, over = {}, style, variant) {
  const box = sample(view, variant);
  samples.push({ box, over, style });
  return box;
}

function optionCard(question, key, [name, about]) {
  const { pick, view } = questions[question];
  const id = `${question}-${key}`;
  const input = make("input", { type: pick === "one" ? "radio" : "checkbox", name: question, value: key, id });
  input.setAttribute("aria-describedby", `${id}-about`);
  const badge = make("span", { className: "badge", textContent: "Suggested", hidden: true });
  const label = make("label", { className: "pick", htmlFor: id }, input, make("span", { className: "name", textContent: name }), badge);
  const card = make("div", { className: "card" });

  const box = question === "style" ? addSample(view, {}, key) : question === "technique" ? addSample(key) : addSample(view, { [question]: key }, undefined, key);
  const frame = make("div", { className: "frame" }, box);
  // Using the element chooses it too. Only pressing the name or the space around it clears it again.
  frame.addEventListener("click", () => input.checked || input.click());
  card.append(frame);
  if (box.playOnce && ["motion", "technique"].includes(question)) playWhenSeen(box);
  card.append(label, make("p", { id: `${id}-about`, textContent: about }));

  input.addEventListener("change", () => {
    if (pick === "one") state.picks[question] = key;
    else state.techniques = Object.keys(questions.technique.options).filter((k) => (k === key ? input.checked : state.techniques.includes(k)));
    changed();
  });
  // Pressing a chosen option again clears it. A click arrives before the change it causes.
  input.addEventListener("click", () => {
    if (pick !== "one" || state.picks[question] !== key) return;
    delete state.picks[question];
    changed();
  });
  refreshers.push(() => {
    input.checked = pick === "one" ? state.picks[question] === key : state.techniques.includes(key);
    badge.hidden = pick !== "one" || question === "style" || question in state.picks || suggestedBy(state.picks.style)[question] !== key;
  });
  return card;
}

const seen = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue;
    seen.unobserve(target);
    target.playOnce();
  }
}, { threshold: 0.7 });
const playWhenSeen = (box) => seen.observe(box);

function slider(key) {
  const [name, min, max, step, , say] = tunes[key];
  const id = `tune-${key}`;
  const input = make("input", { type: "range", id, min, max, step });
  const value = make("output", { htmlFor: id });
  input.addEventListener("input", () => {
    state.tuned[key] = Number(input.value);
    changed();
  });
  refreshers.push(() => {
    input.value = tuning()[key];
    value.textContent = say(tuning()[key]);
    input.setAttribute("aria-valuetext", value.textContent);
  });
  return make("div", { className: `tune tune-${key}` }, make("label", { htmlFor: id, textContent: name }), value, input);
}

function questionBlock(key) {
  const { title, help, options, pick, wide, also, tunes: sliders = [] } = questions[key];
  const undo = make("button", { type: "button", className: "undo", textContent: "Undo choice" });
  undo.setAttribute("aria-label", `Undo choice: ${title}`);
  undo.addEventListener("click", () => {
    if (pick === "one") delete state.picks[key];
    else state.techniques = [];
    changed();
    block.querySelector(".pick input").focus();
  });
  refreshers.push(() => (undo.hidden = pick === "one" ? !(key in state.picks) : !state.techniques.length));

  const cards = make("div", { className: wide ? "cards cards-wide" : "cards" }, ...Object.entries(options).map(([option, details]) => optionCard(key, option, details)));
  const block = make("fieldset", { id: key, className: "question" }, make("legend", {}, make("h3", {}, `${title} `, make("span", { className: "count", textContent: `${Object.keys(options).length} options` }))), undo);
  if (help) block.append(make("p", { className: "help", textContent: help }));
  if (sliders.length) block.append(make("div", { className: "tunes" }, ...sliders.map(slider)));
  if (also) block.append(addSample(also));
  block.append(cards);
  return block;
}

function factCard(name, about, art) {
  return make("div", { className: "card fact" }, make("div", { className: "frame" }, art), make("h4", { textContent: name }), make("p", { textContent: about }));
}

// On a phone these rows are swiped, so the keyboard needs a way to scroll them too.
const swiped = matchMedia("(max-width: 40rem)");
function factRow(label, cards) {
  const facts = make("div", { className: "cards", role: "group", "aria-label": label }, ...cards);
  const update = () => (swiped.matches ? (facts.tabIndex = 0) : facts.removeAttribute("tabindex"));
  swiped.addEventListener("change", update);
  update();
  return facts;
}

const main = document.querySelector("#choices");
for (const [id, title, about, keys] of families) {
  main.append(make("section", { id, className: "family" }, make("h2", { textContent: title }), make("p", { className: "about", textContent: about }), ...keys.map(questionBlock)));
}
const block = (title, help, ...content) => make("div", { className: "question" }, make("h3", { textContent: title }), make("p", { className: "help", textContent: help }), ...content);
main.append(
  make("section", { id: "built-in", className: "family" },
    make("h2", { textContent: "Built in" }),
    make("p", { className: "about", textContent: "Part of every project, so there is nothing to choose." }),
    block("The moments people forget to design", "Shown in the style you have chosen. How it looks while people wait is a choice, under Content.",
      factRow("Moments", alwaysDrawn.map(([view, name, text]) => factCard(name, text, addSample(view))))),
    block("Three laws that always apply", "They describe how people behave, so they are the same for every brand. Try the first and last.",
      factRow("Laws", laws.map(([key, name, text]) => factCard(name, text, principle(key))))),
    block("Five principles that guide the design", "Advice for whoever does the design work. These never block a change.",
      factRow("Principles", guidance.map(([key, name, text]) => factCard(name, text, principle(key))))),
    block("Ten rules every project keeps", "Your choices can make these stricter, but not looser.",
      make("ol", { className: "rules" }, ...rules.map((rule) => make("li", { textContent: rule })))),
  ),
);

/* Your design, side by side with the choices */

const preview = document.querySelector("#preview");
let summaryEntry;
let summaryShape;
// The summary shows the chosen kind of picker and toggle, so it is rebuilt when either changes.
function showSummary() {
  const { choice, toggle } = look();
  if (summaryShape === `${choice} ${toggle}`) return;
  summaryShape = `${choice} ${toggle}`;
  if (summaryEntry) samples.splice(samples.indexOf(summaryEntry), 1);
  preview.replaceChildren(addSample("summary", {}, undefined, { choice, toggle }));
  summaryEntry = samples.at(-1);
}
document.querySelector("#thumbnail").append(addSample("swatch"));

const panel = document.querySelector("#panel");
const toggle = document.querySelector("#open-panel");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Close" : "Open";
  toggle.setAttribute("aria-label", `${toggle.textContent} your design`);
  panel.classList.toggle("open", open);
});
panel.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && panel.classList.contains("open")) {
    toggle.click();
    toggle.focus();
  }
});

document.querySelector("#decisions").addEventListener("click", (event) => {
  if (event.target.closest("a") && panel.classList.contains("open")) toggle.click();
});

const nameInput = document.querySelector("#project-name");
nameInput.addEventListener("input", () => {
  state.name = nameInput.value;
  changed();
});

document.querySelector("#clear").addEventListener("click", () => {
  Object.assign(state, { name: "", picks: {}, techniques: [], tuned: {} });
  changed();
  document.querySelector("#said").textContent = "Everything is cleared.";
});

function clashes({ style, scheme, motion, depth, mode, image, layout, form, nav, screen }) {
  const found = [];
  if (motion === "still" && state.techniques.length) found.push("You chose Still, so the motion techniques you chose would only fade.");
  if (depth === "soft" && scheme === "contrast") found.push("Extruded shapes rely on faint edges, which works against High contrast.");
  if (layout === "full" && image === "none") found.push("Full width usually needs a strong picture, and you chose No images.");
  if (depth === "glow" && mode === "light") found.push("Glowing edges hardly show on a light background.");
  if (form === "side" && screen === "phone") found.push("Labels beside fields need width, and you chose Phone first.");
  if (nav === "side" && screen === "phone") found.push("A side rail takes a lot of room on a phone. Bottom tabs would fit better.");
  if (tuning().height < 44 && screen !== "desktop") found.push("Buttons under 44 px high are hard to press on a touch screen.");
  if (depth === "shadow" && mode === "dark") found.push("Shadows hardly show on a dark background. Outlined or Flat would be clearer.");
  if (style === "dense" && tuning().space > 115) found.push("Dense and practical works best with tighter spacing.");
  return found;
}

const list = document.querySelector("#decisions");
function summarise() {
  const now = look();
  const decided = singles.filter((key) => key in state.picks);
  for (const el of document.querySelectorAll("[data-count]")) el.textContent = `${decided.length} of ${singles.length} chosen`;
  const lines = decided.map((key) => [questions[key].title, questions[key].options[state.picks[key]][0], key]);
  if (state.techniques.length) lines.push([questions.technique.title, state.techniques.map((key) => questions.technique.options[key][0]).join(", "), "technique"]);
  list.replaceChildren(...lines.map(([title, answer, key]) => make("li", {}, make("a", { href: `#${key}`, textContent: title }), make("span", { textContent: answer }))));
  document.querySelector("#nothing").hidden = lines.length > 0;
  const notes = clashes(now);
  const clash = document.querySelector("#clashes");
  if (clash.textContent !== notes.join("")) clash.replaceChildren(...notes.map((note) => make("p", { textContent: note })));
}

function refresh() {
  showSummary();
  const name = state.name.trim() || "Coastwise";
  for (const { box, over, style } of samples) {
    // A style card shows that style alone. Every other sample builds on what you have chosen.
    const own = style ? { ...start, ...suggestedBy(style) } : { ...look(), ...over };
    const tune = style ? { ...starting, ...questions.style.options[style][3], hue: tuning().hue } : tuning();
    dress(box, own, tune, name);
  }
  dress(document.body, look(), tuning());
  for (const run of refreshers) run();
  if (nameInput.value !== state.name) nameInput.value = state.name;
  summarise();
}

let waiting = 0;
function changed() {
  document.querySelector("#said").textContent = "";
  save();
  cancelAnimationFrame(waiting);
  waiting = requestAnimationFrame(refresh);
}

matchMedia("(prefers-color-scheme: dark)").addEventListener("change", refresh);
refresh();

// The sections are drawn after the browser has looked for the address's #target.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
