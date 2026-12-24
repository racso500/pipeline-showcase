// Makes the sample elements work: pressing, opening, sorting, sending, and the motion techniques.
const asksForLess = matchMedia("(prefers-reduced-motion: reduce)");
const amounts = {
  still: { size: 0, slow: 1, easing: "linear" },
  subtle: { size: 0.45, slow: 1, easing: "ease-out" },
  lively: { size: 1, slow: 1, easing: "cubic-bezier(.2,.8,.2,1)" },
  playful: { size: 1.6, slow: 1.1, easing: "cubic-bezier(.3,1.7,.5,1)" },
  cinematic: { size: 1.3, slow: 2.6, easing: "cubic-bezier(.7,0,.15,1)" },
};

const flag = (el, name, on) => el.setAttribute(name, String(on));

export function wire(box) {
  const one = (selector) => box.querySelector(selector);
  const all = (selector) => [...box.querySelectorAll(selector)];

  const now = () => {
    const level = asksForLess.matches ? "still" : box.dataset.motion;
    const { size, slow, easing } = amounts[level];
    return { calm: level === "still", size, easing, ms: Number(box.style.getPropertyValue("--speed")) * slow };
  };
  // Where motion is off, every movement becomes a plain fade.
  const go = (el, frames, options) => {
    const { calm, easing, ms } = now();
    return calm ? el.animate({ opacity: [0.25, 1] }, { duration: 250 }) : el.animate(frames, { duration: ms, easing, ...options });
  };
  const arrive = (el) => go(el, { transform: [`translateY(${1.5 * now().size}rem) scale(${1 - 0.1 * now().size})`, "none"], opacity: [0, 1] }, { duration: now().ms * 1.3 });

  /* Opening and closing */
  const pop = one(".pop");
  const opener = one("[data-toggle]");
  const show = (open) => {
    pop.hidden = !open;
    box.toggleAttribute("data-closed", !open);
    if (opener) {
      if (!opener.dataset.toggle) flag(opener, "aria-expanded", open);
      if (opener.dataset.words) opener.textContent = opener.dataset.words.split("|")[Number(open)];
      if (box.dataset.view === "cookies") opener.hidden = open;
    }
    for (const note of all(".note, .count")) note.hidden = !open;
  };
  if (opener?.getAttribute("aria-expanded") === "false") show(false);

  /* What the motion techniques do when played */
  const plays = {
    amount: () => arrive(one(".item")),
    pulse() {
      const { size, ms } = now();
      go(one(".btn"), [
        { transform: "none", boxShadow: "0 0 0 0 var(--accent)" },
        { transform: `scale(${1 + 0.1 * size})`, offset: 0.35 },
        { transform: "none", boxShadow: `0 0 0 ${22 * size}px transparent` },
      ], { duration: ms * 2, easing: "ease-out" });
    },
    crossfade() {
      const [from, to] = all(".round > span").sort((a, b) => a.classList.contains("off") - b.classList.contains("off"));
      from.classList.add("off");
      to.classList.remove("off");
      if (now().calm) return go(to);
      const hidden = { opacity: 0, filter: "blur(8px)", transform: "scale(.5)" };
      const shown = { opacity: 1, filter: "blur(0)", transform: "none" };
      go(from, [shown, hidden], { duration: now().ms * 1.3, easing: "ease-in-out" });
      go(to, [hidden, shown], { duration: now().ms * 1.3 });
    },
    rubber() {
      const { size, ms } = now();
      go(one(".days"), [
        { transform: "none", easing: "ease-out" },
        { transform: `translateX(${42 * size}px)`, offset: 0.35, easing: "cubic-bezier(.3,1.6,.5,1)" },
        { transform: "none" },
      ], { duration: ms * 3 });
    },
    mask: () => go(one(".reveal"), { clipPath: ["inset(0 100% 0 0)", "inset(0 0 0 0)"] }, { duration: now().ms * 3, easing: "cubic-bezier(.7,0,.2,1)" }),
    stagger: () => all("li").forEach((item, i) => go(item, { transform: [`translateY(${1.5 * now().size}rem)`, "none"], opacity: [0, 1] }, { duration: now().ms * 1.3, delay: i * now().ms * 0.4, fill: "backwards" })),
    lift: () => go(one(".lifts"), [{ transform: "none" }, { transform: `translateY(${-10 * now().size}px)` }, { transform: "none" }], { duration: now().ms * 2 }),
    shake: () => go(one(".field"), { transform: [0, -1, 1, -0.7, 0.5, 0].map((x) => `translateX(${x * 10 * now().size}px)`) }, { duration: now().ms * 1.5, easing: "ease-out" }),
  };
  box.playOnce = plays[box.dataset.view];

  const grow = (tile) => {
    const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = tile;
    const open = !tile.classList.contains("big");
    tile.classList.toggle("big", open);
    flag(tile, "aria-expanded", open);
    for (const other of all("[data-grow]")) if (other !== tile) other.inert = open;
    const px = (left, top, width, height) => ({ position: "absolute", zIndex: 2, margin: 0, left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` });
    go(tile, [px(offsetLeft, offsetTop, offsetWidth, offsetHeight), px(tile.offsetLeft, tile.offsetTop, tile.offsetWidth, tile.offsetHeight)], { duration: now().ms * 1.6 });
  };

  let step = 0;
  const actions = {
    press(button) {
      const label = button.lastElementChild ?? button;
      if (button.dataset.busy) return;
      const before = label.textContent;
      button.dataset.busy = "yes";
      button.style.minWidth = `${button.offsetWidth}px`;
      label.textContent = button.dataset.press || "Booked";
      setTimeout(() => {
        // The words may have been given a new tone while it waited.
        label.textContent = label.dataset.next ?? before;
        delete label.dataset.next;
        button.style.minWidth = "";
        delete button.dataset.busy;
      }, 1200);
    },
    hold: (button) => flag(button, "aria-pressed", button.getAttribute("aria-pressed") !== "true"),
    one(button) {
      for (const other of button.parentElement.children) {
        if (other.hasAttribute("aria-pressed")) flag(other, "aria-pressed", other === button);
        else if (other === button) other.setAttribute("aria-current", "true");
        else other.removeAttribute("aria-current");
      }
      if (button.dataset.shows) all(".part").forEach((part, i) => (part.hidden = i !== Number(button.dataset.shows)));
    },
    toggle(button) {
      show(button.dataset.toggle === "show" || pop.hidden);
      if (!pop.hidden && ["dialog", "notice"].includes(box.dataset.view)) arrive(one(box.dataset.notice === "badge" && box.dataset.view === "notice" ? ".count" : ".note, .dlg"));
    },
    modal() {
      one("dialog").showModal();
      const { size, ms } = now();
      const from = { panel: "translateX(100%)", sheet: "translateY(100%)" }[box.dataset.dialog] ?? `scale(${1 - 0.1 * size})`;
      go(one("dialog"), { transform: [from, "none"], opacity: [0, 1] }, { duration: ms * 1.3, easing: "cubic-bezier(.2,.8,.2,1)" });
    },
    close() {
      if (one("dialog")) return one("dialog").close();
      show(false);
      opener.focus();
    },
    step(button) {
      const steps = all(".steps li");
      step = Math.min(steps.length - 1, Math.max(0, step + Number(button.dataset.step)));
      steps.forEach((item, i) => (i === step ? item.setAttribute("aria-current", "step") : item.removeAttribute("aria-current")));
      all(".part").forEach((part, i) => (part.hidden = i !== step));
    },
    sort(button) {
      const heading = button.parentElement;
      const column = heading.cellIndex;
      const down = heading.getAttribute("aria-sort") === "ascending";
      for (const other of all("th")) other.removeAttribute("aria-sort");
      heading.setAttribute("aria-sort", down ? "descending" : "ascending");
      const text = (row) => row.cells[column].textContent;
      one("tbody").append(...all("tbody tr").sort((a, b) => text(a).localeCompare(text(b), "en", { numeric: true }) * (down ? -1 : 1)));
    },
    load(button) {
      if (box.hasAttribute("data-busy")) return;
      box.toggleAttribute("data-busy", true);
      setTimeout(() => {
        box.removeAttribute("data-busy");
        arrive(one(".done"));
      }, 2000);
    },
    modeIs(button) {
      box.dataset.chosen = box.dataset.mode = button.dataset.modeIs;
      actions.one(button);
    },
    grow,
    go(button) {
      const next = Number(button.dataset.go);
      const pages = all(".pages > div");
      const { ms } = now();
      pages.forEach((page, i) => (page.inert = i !== next));
      if (now().calm) go(pages[next]);
      else {
        go(pages[next], { transform: [`translateX(${next ? 100 : -40}%)`, "none"], visibility: ["visible", "visible"] }, { duration: ms * 1.4, easing: "cubic-bezier(.3,0,.2,1)" });
        go(pages[1 - next], { transform: ["none", `translateX(${next ? -40 : 100}%)`], visibility: ["visible", "visible"] }, { duration: ms * 1.4, easing: "cubic-bezier(.3,0,.2,1)" });
      }
      pages[next].querySelector("button").focus({ preventScroll: true });
    },
    check() {
      const empty = !one("input").value.trim();
      one("[data-reply]").textContent = empty ? "Enter the code from your email." : "That works. See you there.";
      if (empty) plays.shake();
    },
    play: () => box.playOnce(),
  };
  const kinds = Object.keys(actions);
  box.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) for (const kind of kinds) if (kind in button.dataset) actions[kind](button);
  });

  one("[data-find]")?.addEventListener("input", (event) => find(event.target.value));
  function find(typed) {
    let found = 0;
    for (const item of all(".found li:not([data-none])")) {
      item.hidden = !item.textContent.toLowerCase().includes(typed.trim().toLowerCase());
      found += !item.hidden;
    }
    one("[data-none]").hidden = found > 0;
  }
  if (one("[data-find]")) find(one("[data-find]").value);

  one("[data-email]")?.addEventListener("input", ({ target }) => {
    const right = /^\S+@\S+\.\S{2,}$/.test(target.value);
    flag(target, "aria-invalid", !right);
    one(".wrong").classList.toggle("right", right);
    one("small").textContent = right ? "That looks right" : "Add the ending, such as .com";
  });

  if (one(".days")) stretch(one(".days"), now);
  if (one(".tilts")) tilt(one(".tilts"), now);
  one(".story")?.addEventListener("scroll", ({ target }) => target.style.setProperty("--along", target.scrollTop / (target.scrollHeight - target.clientHeight)));
}

function tilt(card, now) {
  card.addEventListener("pointermove", (event) => {
    const { left, top, width, height } = card.getBoundingClientRect();
    const lean = 14 * now().size;
    const x = (event.clientX - left) / width - 0.5;
    const y = (event.clientY - top) / height - 0.5;
    card.style.transform = `perspective(500px) rotateX(${-y * lean}deg) rotateY(${x * lean}deg)`;
  });
  card.addEventListener("pointerleave", () => (card.style.transform = ""));
}

function stretch(row, now) {
  let from = null;
  row.addEventListener("pointerdown", (event) => {
    from = event.clientX;
    row.setPointerCapture(event.pointerId);
  });
  row.addEventListener("pointermove", (event) => {
    if (from === null) return;
    const pull = event.clientX - from;
    // The further you pull, the more it resists.
    row.style.transform = `translateX(${Math.sign(pull) * 90 * (1 - Math.exp(-Math.abs(pull) / 160))}px)`;
  });
  const release = () => {
    if (from === null) return;
    from = null;
    const start = row.style.transform || "none";
    row.style.transform = "";
    if (!now().calm) row.animate({ transform: [start, "none"] }, { duration: now().ms * 2, easing: "cubic-bezier(.3,1.6,.5,1)" });
  };
  row.addEventListener("pointerup", release);
  row.addEventListener("pointercancel", release);
}
