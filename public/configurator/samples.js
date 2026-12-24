// Draws the small sample screens. Every view reads its look from the data attributes and
// variables that `dress` sets, so one stylesheet covers the thumbnails and the big preview.
import { copy, tunes } from "./options.js";

const icon = {
  pin: '<path class="t" d="M12 2.5a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7Z"/><circle class="k" cx="12" cy="9.5" r="2.4"/>',
  clock: '<circle class="t" cx="12" cy="12" r="9"/><path class="k" d="M12 7v5.3l3.4 2"/>',
  sun: '<circle class="t" cx="12" cy="12" r="4.6"/><path class="r" d="M12 1.8v2.6M12 19.6v2.6M1.8 12h2.6M19.6 12h2.6M4.8 4.8l1.8 1.8M17.4 17.4l1.8 1.8M4.8 19.2l1.8-1.8M17.4 6.6l1.8-1.8"/>',
  bag: '<path class="t" d="M5 9.5A4.5 4.5 0 0 1 9.500 5h5A4.500 4.500 0 0 1 19 9.500V21H5Z"/><path class="r" d="M9.500 5V3h5v2"/><path class="k" d="M8.500 13.500h7M12 13.500v3"/>',
  tick: '<path class="r" d="m5 12.500 4.700 4.700L19 7.500"/>',
  play: '<path class="t" d="M7 4.500v15l12.500-7.500Z"/>',
  pause: '<path class="t" d="M6 4.500h4v15H6zM14 4.500h4v15h-4z"/>',
};
export const svg = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${icon[name]}</svg>`;

const logo = '<span class="s-logo"><span class="s-mark"></span><b data-name></b></span>';
const nav = `<div class="s-nav">${logo}<span class="s-links"><span>${svg("pin")}Walks</span><span>${svg("clock")}Dates</span><span>${svg("bag")}Kit</span></span></div>`;
const button = '<span class="s-btn" data-copy="b"></span>';
const card = (name, title, text) => `<div class="s-card s-panel">${svg(name)}<b>${title}</b><small>${text}</small></div>`;
const row = (a, b, c) => `<div class="s-row"><b>${a}</b><span>${b}</span><span class="s-num">${c}</span></div>`;
const home = `${nav}<div class="s-body"><div class="s-copy"><div class="s-h" data-copy="h"></div><div class="s-p" data-copy="p"></div>${button}</div>
  <div class="s-img"><img alt=""></div>
  ${card("pin", "The Cove", "6 miles")}${card("clock", "Sands", "2 hours")}${card("sun", "Beacon", "Sunrise")}
  <div class="s-more">${row("Mill Lane", "Monday", 8)}${row("Old Quay", "Tuesday", 5)}${row("Lighthouse", "Friday", 12)}${row("Saltmarsh", "Friday", 3)}</div></div>`;
const note = (mark, title, text, action) =>
  `${nav}<div class="s-mid"><div class="s-note s-panel">${mark}<div class="s-h2">${title}</div><div class="s-p">${text}</div>${action ? `<span class="s-btn">${action}</span>` : ""}</div></div>`;

const views = {
  home,
  icons: `<div class="s-mid"><div class="s-icons">${["pin", "clock", "sun", "bag"].map((n) => `<span class="s-panel">${svg(n)}</span>`).join("")}</div></div>`,
  buttons: `<div class="s-mid"><div class="s-stack">${button}<span class="s-btn s-focus" data-copy="b"></span><span class="s-btn s-off" data-copy="b"></span></div>
    <div class="s-stack s-labels"><small>Ready</small><small>Keyboard focus</small><small>Not available</small></div></div>`,
  form: `<div class="s-mid"><div class="s-form s-panel"><div class="s-h2">Your place</div>
    <div class="s-field"><b>Name</b><span>Sam Example</span></div><div class="s-field"><b>Walk</b><span>Cove Head, Saturday</span></div>${button}</div></div>`,
  table: `<div class="s-mid"><div class="s-table"><div class="s-row s-head"><span>Walk</span><span>Day</span><span class="s-num">Places</span></div>
    ${row("Cove Head", "Saturday", 4)}${row("Low Sands", "Sunday", 11)}${row("Beacon", "Sunday", 2)}${row("Mill Lane", "Monday", 8)}</div></div>`,
  dialog: `${home}<div class="s-veil"></div><div class="s-dialog"><div class="s-h2">Cancel your place?</div><div class="s-p">Someone else will be offered it.</div><div class="s-pairs"><span class="s-btn">Keep it</span><span class="s-quiet">Cancel place</span></div></div>`,
  words: `<div class="s-mid"><div class="s-words"><div class="s-h" data-copy="h"></div><div class="s-p" data-copy="p"></div>${button}</div></div>`,
  loading: `${nav}<div class="s-body s-bones"><div class="s-copy"><i></i><i></i><i></i></div><div class="s-img"></div><div class="s-card s-panel"><i></i><i></i></div><div class="s-card s-panel"><i></i><i></i></div><div class="s-card s-panel"><i></i><i></i></div></div>`,
  empty: note(svg("bag"), "No walks booked", "Your next one will show here.", "Find a walk"),
  error: `<div class="s-mid"><div class="s-form s-panel"><div class="s-h2">Your place</div><div class="s-field s-wrong"><b>Email</b><span>sam@example</span><small>! Add the ending, such as .com</small></div>${button}</div></div>`,
  success: note(`<span class="s-seal">${svg("tick")}</span>`, "You’re booked", "Cove Head, Saturday at 9:00. We’ve emailed the details."),
  missing: note('<span class="s-code">404</span>', "That page has moved on", "The walk may be over, or the link mistyped.", "See all walks"),
  broken: note('<span class="s-code">500</span>', "This one’s on us", "Nothing was booked. Please try again in a minute.", "Try again"),
  cookies: `${home}<div class="s-dialog s-cookies"><div class="s-p">Can we count visits, to improve the site?</div><div class="s-pairs"><span class="s-quiet">Yes, count</span><span class="s-quiet">No, don’t</span></div></div>`,
  tab: `<div class="s-browser"><div class="s-tabs"><span class="s-tab"><span class="s-mark"></span><b data-name></b></span><span class="s-tab s-other">Another tab</span></div><div class="s-sizes"><span class="s-mark"></span><span class="s-mark"></span><span class="s-mark"></span></div></div>`,
  share: `<div class="s-mid"><div class="s-share s-panel"><div class="s-img"><img alt=""></div><div><b data-name></b><small data-copy="h"></small></div></div></div>`,
};

export function sample(view) {
  const box = document.createElement("div");
  box.className = "s";
  box.dataset.view = view;
  box.setAttribute("aria-hidden", "true");
  if (view === "screen") {
    box.innerHTML = `<div class="s-devices"><div class="s-desk"><div class="s-in">${views.home}</div></div><div class="s-phone"><div class="s-in">${views.home}</div></div></div>`;
  } else {
    box.innerHTML = `<div class="s-in">${views[view]}</div>`;
  }
  return box;
}

const files = { photo: "photo", illustration: "illustration", three: "three-d" };
const attributes = ["scheme", "type", "depth", "image", "icons", "layout", "screen", "nav", "button", "form", "table", "dialog"];
const deviceIsDark = matchMedia("(prefers-color-scheme: dark)");

export function dress(box, look, tune, name) {
  for (const key of attributes) box.dataset[key] = look[key];
  box.dataset.mode = look.mode === "auto" ? (deviceIsDark.matches ? "dark" : "light") : look.mode;
  // With no picture and little space, there is room to show more of the list.
  box.toggleAttribute("data-roomy", look.image === "none" && tune.space < 80);
  for (const key of Object.keys(tunes)) box.style.setProperty(`--${key}`, tune[key]);

  const words = copy[look.tone];
  const text = { h: words.h, p: words[look.length], b: words.b };
  for (const el of box.querySelectorAll("[data-copy]")) el.textContent = text[el.dataset.copy];
  for (const el of box.querySelectorAll("[data-name]")) el.textContent = name;
  for (const img of box.querySelectorAll("img")) {
    const file = files[look.image];
    const src = file ? `/scenes/${file}.svg` : "";
    if (!src) img.removeAttribute("src");
    else if (img.getAttribute("src") !== src) img.src = src;
  }
}
