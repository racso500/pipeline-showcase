// The working elements shown beside each option. Each one reads its look from the data
// attributes and variables that `dress` sets, so one stylesheet covers all of them.
import { copy, questions, tunes } from "./options.js";
import { wire } from "./behaviour.js";

const paths = {
  pin: '<path class="t" d="M12 2.5a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7Z"/><circle class="k" cx="12" cy="9.5" r="2.4"/>',
  clock: '<circle class="t" cx="12" cy="12" r="9"/><path class="k" d="M12 7v5.3l3.4 2"/>',
  sun: '<circle class="t" cx="12" cy="12" r="4.6"/><path d="M12 1.8v2.6M12 19.6v2.6M1.8 12h2.6M19.6 12h2.6M4.8 4.8l1.8 1.8M17.4 17.4l1.8 1.8M4.8 19.2l1.8-1.8M17.4 6.6l1.8-1.8"/>',
  bag: '<path class="t" d="M5 9.5A4.5 4.5 0 0 1 9.5 5h5A4.5 4.5 0 0 1 19 9.5V21H5Z"/><path d="M9.5 5V3h5v2"/><path class="k" d="M8.5 13.5h7M12 13.5v3"/>',
  heart: '<path class="t" d="M12 20.5S3.5 15.5 3.5 9.3A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.5 2.6c0 6.2-8.5 11.2-8.5 11.2Z"/>',
  tick: '<path d="m5 12.5 4.7 4.7L19 7.5"/>',
  play: '<path class="t" d="M7 4.5v15l12.5-7.5Z"/>',
  pause: '<path class="t" d="M6 4.5h4v15H6zM14 4.5h4v15h-4z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  down: '<path d="m6 9.5 6 6 6-6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
};
const svg = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${paths[name]}</svg>`;

const walks = [["Cove Head", "Saturday", 4], ["Low Sands", "Sunday", 11], ["Beacon", "Sunday", 2], ["Mill Lane", "Monday", 8]];
const join = (list, draw) => list.map(draw).join("");
const btn = (text, extra = "") => `<button type="button" class="btn" ${extra}><span class="btn-icon">${svg("tick")}</span><span>${text}</span></button>`;
const main = `<button type="button" class="btn" data-press><span class="btn-icon">${svg("tick")}</span><span data-copy="b"></span></button>`;
const quiet = (text, extra = "") => `<button type="button" class="quiet" ${extra}>${text}</button>`;
const mini = (icon, name, extra = "") => `<button type="button" class="mini" aria-label="${name}" ${extra}>${svg(icon)}</button>`;
const words = '<p class="h" data-copy="h"></p><p class="p" data-copy="p"></p>';
const field = (id, label, type, value = "") => `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="${type}" value="${value}" placeholder=" " autocomplete="off"></div>`;
const card = (icon, title, text) => `<div class="panel item">${svg(icon)}<div><b>${title}</b><small>${text}</small></div></div>`;
const toggles = {
  switch: (id) => `<label class="tog" for="${id}"><input id="${id}" type="checkbox" role="switch" checked><span>Remind me</span></label>`,
  tick: (id) => `<label class="tog tog-tick" for="${id}"><input id="${id}" type="checkbox" checked><span>Remind me</span></label>`,
  pair: () => '<div class="seg" role="group" aria-label="Remind me"><button type="button" data-one aria-pressed="true">On</button><button type="button" data-one aria-pressed="false">Off</button></div>',
  pressed: () => `<button type="button" class="quiet hold" data-hold aria-pressed="true">${svg("heart")}Remind me</button>`,
};
const answers = [["Easy", "3 miles, flat"], ["Steady", "6 miles, some hills"], ["Hard", "11 miles, steep"]];
const pickers = {
  dropdown: (id) => `<div class="field"><label for="${id}">How far?</label><select id="${id}">${join(answers, ([a]) => `<option>${a}</option>`)}</select></div>`,
};
const picker = (kind, id) => pickers[kind]?.(id) ?? `<div class="picks picks-${kind}" role="radiogroup" aria-label="How far?">${join(answers, ([a, about], i) => `<label for="${id}-${i}"><input id="${id}-${i}" type="radio" name="${id}" ${i ? "" : "checked"}><span>${a}${kind === "cards" ? `<small>${about}</small>` : ""}</span></label>`)}</div>`;

const places = [["pin", "Walks"], ["clock", "Dates"], ["bag", "Kit"]];
const links = join(places, ([icon, name], i) => `<button type="button" data-one ${i ? "" : 'aria-current="true"'}>${svg(icon)}<span>${name}</span></button>`);
const logo = '<span class="logo"><span class="mark"></span><b data-name></b></span>';
const bars = {
  menu: `<div class="bar-in">${logo}${mini("menu", "Menu", 'data-toggle aria-expanded="true"')}</div><div class="pop panel links">${links}</div>`,
  dropdown: `<div class="bar-in">${logo}<button type="button" class="quiet" data-toggle aria-expanded="true">Walks ${svg("down")}</button></div><div class="pop panel links links-two">${join(walks, ([name]) => `<button type="button" data-one><span>${name}</span></button>`)}</div>`,
  search: (id) => `<div class="bar-in">${logo}</div><div class="find"><label for="${id}">Search walks</label><input id="${id}" type="search" data-find autocomplete="off" value="be"></div><ul class="found">${join(walks, ([name]) => `<li>${name}</li>`)}<li data-none hidden>No walks match</li></ul>`,
};
const bar = (kind, id) => {
  const own = typeof bars[kind] === "function" ? bars[kind](id) : bars[kind];
  return `<div class="bar bar-${kind}" role="group" aria-label="Sample navigation">${own ?? `${logo}<div class="links">${links}</div>`}</div>`;
};

const parts = [["Route", "Six miles along the cliffs, with one steep climb."], ["Kit", "Boots, a coat and something to drink."], ["Meeting", "The harbour wall at nine o’clock."]];
const sections = {
  tabs: `<div class="tabs" role="group" aria-label="Parts">${join(parts, ([name], i) => `<button type="button" data-one data-shows="${i}" aria-pressed="${!i}">${name}</button>`)}</div>${join(parts, ([, text], i) => `<p class="p part" ${i ? "hidden" : ""}>${text}</p>`)}`,
  accordion: join(parts, ([name, text], i) => `<details class="fold" ${i ? "" : "open"}><summary>${name}${svg("down")}</summary><p class="p">${text}</p></details>`),
  steps: `<ol class="steps">${join(parts, ([name], i) => `<li ${i ? "" : 'aria-current="step"'}>${name}</li>`)}</ol>${join(parts, ([, text], i) => `<p class="p part" ${i ? "hidden" : ""}>${text}</p>`)}<div class="pair">${quiet("Back", "data-step=\"-1\"")}${btn("Next", 'data-step="1"')}</div>`,
  more: `<p class="p">${parts[0][1]}</p><div class="pop">${join(parts.slice(1), ([, text]) => `<p class="p">${text}</p>`)}</div><button type="button" class="quiet" data-toggle aria-expanded="false" data-words="Show more|Show less">Show more</button>`,
};

const table = `<table><thead><tr>${join(["Walk", "Day", "Places"], (name) => `<th scope="col"><button type="button" data-sort>${name}</button></th>`)}</tr></thead><tbody>${join(walks, (row) => `<tr>${join(row, (cell) => `<td>${cell}</td>`)}</tr>`)}</tbody></table>`;
const ask = `<b class="h2">Cancel your place?</b><p class="p">Someone else will be offered it.</p><div class="pair">${btn("Keep it", "data-close")}${quiet("Cancel it", "data-close")}</div>`;
const opener = (text) => `<div class="pair">${quiet(text, 'data-toggle aria-expanded="true"')}</div>`;
// Two kinds open beside their button. The others cover the page, so they are shown here and can be opened for real.
const dialog = (kind) => (["popover", "inline"].includes(kind)
  ? `<div class="stack wide">${opener("Cancel my place")}<div class="pop dlg dlg-${kind}" role="group" aria-label="Cancel your place?">${ask}</div></div>`
  : `<div class="stack wide"><div class="dlg dlg-${kind}" role="group" aria-label="${kind} sample"><b class="h2">Cancel your place?</b><p class="p">Someone else will be offered it.</p></div><div class="pair">${quiet("Open it", "data-modal")}</div></div><dialog class="dlg dlg-${kind}" aria-label="Cancel your place?">${ask}</dialog>`);
const notice = `<div class="near"><span class="bag">${svg("bag")}<b class="pop count">1</b></span>${btn("Add to bag", 'data-toggle="show"')}</div><div class="pop note"><span class="seal">${svg("tick")}</span><span>Added to your bag</span>${mini("close", "Close", "data-close")}</div>`;
const loading = `<div class="load"><div class="done">${card("sun", "Beacon", "Sunrise, 2 places")}${card("clock", "Low Sands", "Sunday, 11 places")}</div><div class="wait-skeleton">${'<div class="panel item"><i></i><div><i></i><i></i></div></div>'.repeat(2)}</div><div class="wait-spinner"><span class="spin"></span>Finding walks</div><div class="wait-bar"><span class="track"><span></span></span>Finding walks</div></div><button type="button" class="btn" data-load><span class="spin"></span><span>Find walks</span></button>`;
const image = '<div class="pic"><img alt=""><span class="wash"></span></div>';
const row = (name, day) => `<li class="panel"><b>${name}</b><small>${day}</small></li>`;

const views = {
  kit: (id) => `<div class="panel stack kit">${svg("pin")}${words}<div class="pair">${main}</div>${toggles.switch(id)}</div>`,
  colours: () => `<div class="stack"><div class="chips"><i></i><i></i><i></i><i></i><i></i></div><div class="pair">${main}<span class="tag">4 left</span></div>${card("pin", "Cove Head", "Saturday")}</div>`,
  mode: () => `<div class="stack"><div class="seg only-choose" role="group" aria-label="Light or dark"><button type="button" data-mode-is="light" aria-pressed="true">Light</button><button type="button" data-mode-is="dark" aria-pressed="false">Dark</button></div>${card("sun", "Beacon", "Sunrise walk")}<div class="pair">${main}</div></div>`,
  words: (id) => `<div class="stack">${words}<details class="fold only-ask"><summary>Tell me more${svg("down")}</summary><p class="p" data-copy="more"></p></details><div class="pair" id="${id}">${main}</div></div>`,
  measure: () => '<p class="p run">Small groups walk the coast path every Saturday, whatever the season. A guide leads the way and knows where the seals rest, when the tide turns and which café opens early. You don’t need a map, special kit or any experience.</p>',
  card: () => `<div class="panel stack">${svg("pin")}<b class="h2">Cove Head</b><p class="p">Six miles of cliffs, with a café at the end.</p><div class="pair">${quiet("Details", "data-press=\"Opened\"")}</div></div>`,
  icons: () => `<div class="icons">${join([["pin", "Places"], ["clock", "Times"], ["sun", "Weather"], ["bag", "Bag"], ["heart", "Saved"], ["search", "Search"]], ([icon, name], i) => mini(icon, name, `data-hold aria-pressed="${!i}"`))}</div>`,
  image: () => `<div class="stack wide">${image}<b class="only-none h">Cove Head</b><small>Cove Head at first light</small></div>`,
  buttons: () => `<div class="stack">${main}<button type="button" class="btn" disabled><span class="btn-icon">${svg("clock")}</span><span>Fully booked</span></button></div>`,
  form: (id) => `<div class="stack wide">${field(`${id}-a`, "Name", "text", "Sam")}${field(`${id}-b`, "Email", "text")}</div>`,
  choice: (id, look) => `<div class="stack wide">${picker(look, id)}</div>`,
  options: (id) => `<div class="opts" role="radiogroup" aria-label="Which walk?">${join(walks.slice(0, 3), ([name, day], i) => `<label for="${id}-${i}"><input id="${id}-${i}" type="radio" name="${id}" ${i === 1 ? "checked" : ""}><span class="opt-name">${name}</span><small>${day}</small></label>`)}</div>`,
  toggle: (id, look) => `<div class="stack">${toggles[look](id)}</div>`,
  nav: (id, look) => bar(look, id),
  sections: (id, look) => `<div class="stack wide">${sections[look]}</div>`,
  collection(id, look) {
    const list = `<ul class="things things-${look}">${join(walks.slice(0, look === "carousel" ? 4 : 3), ([name, day]) => row(name, day))}</ul>`;
    return look === "carousel" ? `<div class="swipe" tabindex="0" role="group" aria-label="Walks, scroll sideways">${list}</div>` : list;
  },
  table: () => table,
  dialog: (id, look) => dialog(look),
  notice: () => notice,
  loading: () => loading,
  layout: () => `<div class="plan">${join(["Heading", "Picture", "Text", "Text", "Text"], (name) => `<span>${name}</span>`)}</div>`,
  screen: () => '<div class="sizes"><span class="is-phone">Phone</span><span class="is-tablet">Tablet</span><span class="is-desktop">Desktop</span><span class="is-wall">Big screen</span></div>',

  amount: () => `<div class="stack">${card("tick", "Hat added", "Size medium")}<div class="pair">${btn("Add to bag", "data-play")}</div></div>`,
  pulse: () => `<button type="button" class="btn" data-play data-press="Saved"><span class="btn-icon">${svg("tick")}</span><span>Save</span></button>`,
  expand: () => `<div class="grow">${join(walks, ([name, day]) => `<button type="button" class="panel" data-grow aria-expanded="false"><b>${name}</b><small>${day}</small></button>`)}</div>`,
  crossfade: () => `<button type="button" class="round" data-play aria-label="Play or pause"><span>${svg("play")}</span><span class="off">${svg("pause")}</span></button>`,
  rubber: () => `<div class="days">${join(["Fri 9", "Sat 10", "Sun 11", "Mon 12"], (day) => `<span class="panel">${day}</span>`)}</div>`,
  mask: () => `<div class="stack wide"><div class="reveal"><b class="h2">Low Sands</b><span>Sunday, 11 places</span></div><div class="pair">${quiet("Reveal", "data-play")}</div></div>`,
  stage: () => `<div class="stack wide spot">${join(walks.slice(0, 3), ([name, day], i) => `<button type="button" class="panel" data-one aria-pressed="${i === 1}"><b>${name}</b><small>${day}</small></button>`)}</div>`,
  page: () => `<div class="pages"><div><b class="h2">Walks</b>${quiet("Cove Head →", 'data-go="1"')}</div><div inert><b class="h2">Cove Head</b>${quiet("← Back", 'data-go="0"')}</div></div>`,
  scroll: () => `<div class="story" tabindex="0" role="group" aria-label="Scroll-led sample"><span class="story-bar"></span><span class="story-sun"></span>${join(["Start at the harbour", "Climb to the cliffs", "Finish at the café"], (text) => `<p class="h2">${text}</p>`)}</div>`,
  stagger: () => `<div class="stack wide"><ul class="things things-rows">${join(walks.slice(0, 3), ([name, day]) => row(name, day))}</ul><div class="pair">${quiet("Again", "data-play")}</div></div>`,
  lift: () => `<button type="button" class="panel stack lifts" data-play>${svg("sun")}<b class="h2">Beacon</b><small>Sunrise walk</small></button>`,
  shake: (id) => `<div class="stack wide">${field(id, "Booking code", "text")}<div class="pair">${btn("Check it", "data-check")}</div><p class="p" data-reply role="status"></p></div>`,
  tilt: () => `<div class="panel stack tilts">${svg("pin")}<b class="h2">Cove Head</b><small>Move over me</small></div>`,

  empty: () => `<div class="stack mid">${svg("bag")}<b class="h2">No walks booked</b><p class="p">Your next one will show here.</p>${btn("Find a walk", 'data-press="Finding"')}</div>`,
  error: (id) => `<div class="stack wide wrong"><div class="field"><label for="${id}">Email</label><input id="${id}" type="text" value="sam@example" data-email aria-describedby="${id}-why" aria-invalid="true" autocomplete="off"></div><small id="${id}-why" role="status">Add the ending, such as .com</small></div>`,
  success: () => `<div class="stack mid"><span class="seal">${svg("tick")}</span><b class="h2">You’re booked</b><p class="p">Cove Head, Saturday at 9:00. We’ve emailed the details.</p></div>`,
  missing: () => `<div class="stack mid"><b class="h code">404</b><b class="h2">That page has moved on</b><p class="p">The link may be old or mistyped.</p>${btn("See all walks", 'data-press="Opening"')}</div>`,
  broken: () => `<div class="stack mid"><b class="h code">500</b><b class="h2">This one’s on us</b><p class="p">Nothing was booked. Please try again in a minute.</p>${btn("Try again", 'data-press="Trying"')}</div>`,
  cookies: () => `<div class="stack"><div class="panel stack pop"><p class="p">Can we count visits, to improve the site?</p><div class="pair">${quiet("Yes, count", "data-close")}${quiet("No, don’t", "data-close")}</div></div><button type="button" class="quiet" data-toggle aria-expanded="true" hidden>Ask again</button></div>`,
  tab: () => '<div class="marks"><span class="mark"></span><span class="mark"></span><span class="mark"></span><span class="tabbed"><span class="mark"></span><b data-name></b></span></div>',
  share: () => `<div class="panel shared">${image}<div><b data-name></b><small data-copy="h"></small></div></div>`,

  summary: (id, look) => `<div class="stack wide">${words}<div class="pair">${main}${mini("heart", "Save", 'data-hold aria-pressed="false"')}</div>${field(id, "Name", "text", "Sam")}${picker(look.choice, `${id}-c`)}${toggles[look.toggle](`${id}-t`)}${card("pin", "Cove Head", "Saturday, 4 places")}</div>`,
  swatch: () => '<span class="aa">Aa</span>',
};

let count = 0;
// `variant` picks between elements that are built differently, such as tabs and an accordion.
export function sample(view, variant) {
  const box = document.createElement("div");
  box.className = "s look";
  box.dataset.view = view;
  box.innerHTML = views[view](`sample-${++count}`, variant);
  wire(box);
  return box;
}

const files = { photo: "photo", duotone: "photo", illustration: "illustration", three: "three-d" };
const attributes = Object.keys(questions).filter((key) => !["style", "technique", "mode"].includes(key));
const units = { hue: "", strength: "", scale: "", measure: "", space: "", weight: "", speed: "" };
const deviceIsDark = matchMedia("(prefers-color-scheme: dark)");

export function dress(box, look, tune, name) {
  for (const key of attributes) box.dataset[key] = look[key];
  box.dataset.lets = look.mode;
  const follow = deviceIsDark.matches ? "dark" : "light";
  box.dataset.mode = look.mode === "auto" ? follow : look.mode === "choose" ? (box.dataset.chosen ?? follow) : look.mode;
  for (const button of box.querySelectorAll("[data-mode-is]")) button.setAttribute("aria-pressed", String(button.dataset.modeIs === box.dataset.mode));
  for (const key of Object.keys(tunes)) box.style.setProperty(`--${key}`, tune[key] + (units[key] ?? "px"));

  if (!box.dataset.view) return; // The page itself only needs the colours.

  const says = copy[look.tone];
  const text = { h: says.h, p: says[look.length === "explain" ? "explain" : "brief"], more: says.explain, b: says.b };
  for (const el of box.querySelectorAll("[data-copy]")) {
    // A button that is busy saying "Booked" gets its words when it has finished.
    if (el.closest("[data-busy]")) el.dataset.next = text[el.dataset.copy];
    else if (el.textContent !== text[el.dataset.copy]) el.textContent = text[el.dataset.copy];
  }
  for (const el of box.querySelectorAll("[data-name]")) el.textContent = name;
  for (const img of box.querySelectorAll("img")) {
    const file = files[look.image];
    img.hidden = !file;
    if (file && img.getAttribute("src") !== `/scenes/${file}.svg`) img.src = `/scenes/${file}.svg`;
  }
}
