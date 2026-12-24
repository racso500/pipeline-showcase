// The moving samples. Each one returns the stage to show and a function that plays it.
import { svg } from "./samples.js";

const asksForLess = matchMedia("(prefers-reduced-motion: reduce)");
const amounts = { still: 0, subtle: 0.45, lively: 1, playful: 1.6 };
const easings = { still: "linear", subtle: "ease-out", lively: "cubic-bezier(.2,.8,.2,1)", playful: "cubic-bezier(.3,1.7,.5,1)" };

const stages = {
  amount: `<span class="d-card">${svg("tick")}Added</span>`,
  pulse: `<span class="d-btn">${svg("tick")}Saved</span>`,
  expand: '<span class="d-tile"></span><span class="d-tile"></span><span class="d-tile"></span><span class="d-tile"></span><span class="d-tile d-grow"></span>',
  crossfade: `<span class="d-round"><span>${svg("play")}</span><span class="d-off">${svg("pause")}</span></span>`,
  rubber: '<span class="d-row"><span>Fri</span><span>Sat</span><span>Sun</span><span>Mon</span></span>',
  mask: '<img src="/scenes/illustration.svg" alt="">',
  stage: '<span class="d-bar"></span><span class="d-bar"></span><span class="d-bar"></span>',
  page: '<span class="d-page">Walks</span><span class="d-page d-next">Cove Head</span>',
  scroll: '<span class="d-sun"></span><span class="d-hill d-far"></span><span class="d-hill"></span><span class="d-thumb"></span>',
};

export function demo(kind, settings) {
  const stage = document.createElement("div");
  stage.className = `d d-is-${kind}`;
  stage.setAttribute("aria-hidden", "true");
  stage.innerHTML = stages[kind];
  const all = (selector) => [...stage.querySelectorAll(selector)];

  const now = () => {
    const { motion, speed } = settings();
    const level = asksForLess.matches ? "still" : motion;
    return { calm: level === "still", size: amounts[level], easing: easings[level], ms: speed };
  };
  // Where motion is off, every movement becomes a plain fade.
  const go = (el, frames, options) => {
    const { calm, easing, ms } = now();
    return calm
      ? el.animate({ opacity: [0.25, 1] }, { duration: 250 })
      : el.animate(frames, { duration: ms, easing, ...options });
  };

  const plays = {
    amount() {
      const { size } = now();
      go(stage.firstChild, { transform: [`translateY(${60 * size}%) scale(${1 - 0.12 * size})`, "none"], opacity: [0, 1] }, { duration: now().ms * 1.6 });
    },
    pulse() {
      const { size } = now();
      go(stage.firstChild, [
        { transform: "none", boxShadow: "0 0 0 0 var(--brand)" },
        { transform: `scale(${1 + 0.1 * size})`, offset: 0.35 },
        { transform: "none", boxShadow: `0 0 0 ${22 * size}px transparent` },
      ], { duration: now().ms * 2, easing: "ease-out" });
    },
    expand() {
      const small = { left: "8%", top: "10%", width: "40%", height: "36%" };
      const big = { left: "0%", top: "0%", width: "100%", height: "100%" };
      go(all(".d-grow")[0], [small, { ...big, offset: 0.25 }, { ...big, offset: 0.75 }, small], { duration: now().ms * 7, easing: "cubic-bezier(.3,0,.2,1)" });
    },
    crossfade() {
      const [from, to] = all(".d-round > span").sort((a, b) => a.classList.contains("d-off") - b.classList.contains("d-off"));
      from.classList.add("d-off");
      to.classList.remove("d-off");
      if (now().calm) return go(to);
      const hidden = { opacity: 0, filter: "blur(8px)", transform: "scale(.5)" };
      const shown = { opacity: 1, filter: "blur(0)", transform: "none" };
      go(from, [shown, hidden], { duration: now().ms * 1.3, easing: "ease-in-out" });
      go(to, [hidden, shown], { duration: now().ms * 1.3 });
    },
    rubber() {
      const { size } = now();
      go(stage.firstChild, [
        { transform: "none", easing: "ease-out" },
        { transform: `translateX(${42 * size}px)`, offset: 0.35, easing: "cubic-bezier(.3,1.6,.5,1)" },
        { transform: "none" },
      ], { duration: now().ms * 3 });
    },
    mask() {
      go(stage.firstChild, { clipPath: ["inset(0 100% 0 0)", "inset(0 0 0 0)"] }, { duration: now().ms * 3, easing: "cubic-bezier(.7,0,.2,1)" });
    },
    stage() {
      const { size, ms } = now();
      const bars = all(".d-bar");
      bars.forEach((bar, turn) => {
        const dim = { opacity: 0.22, transform: "none" };
        const lit = { opacity: 1, transform: `scale(${1 + 0.1 * size})` };
        const frames = [{ opacity: 1, transform: "none", offset: 0 }];
        bars.forEach((_, i) => frames.push({ ...(i === turn ? lit : dim), offset: 0.15 + i * 0.27 }, { ...(i === turn ? lit : dim), offset: 0.3 + i * 0.27 }));
        go(bar, [...frames, { opacity: 1, transform: "none", offset: 1 }], { duration: ms * 9, easing: "ease-in-out" });
      });
    },
    page() {
      const [first, next] = all(".d-page");
      const { ms } = now();
      const timing = { duration: ms * 7, easing: "cubic-bezier(.3,0,.2,1)" };
      go(first, [{ transform: "none" }, { transform: "translateX(-30%)", offset: 0.22 }, { transform: "translateX(-30%)", offset: 0.75 }, { transform: "none" }], timing);
      if (!now().calm) go(next, [{ transform: "translateX(100%)" }, { transform: "none", offset: 0.22 }, { transform: "none", offset: 0.75 }, { transform: "translateX(100%)" }], timing);
    },
    scroll() {
      const { ms, size } = now();
      const timing = { duration: ms * 10, easing: "ease-in-out" };
      const drift = (el, y) => go(el, [{ transform: "none" }, { transform: `translateY(${y}%)`, offset: 0.5 }, { transform: "none" }], timing);
      drift(all(".d-sun")[0], 130 * size);
      drift(all(".d-far")[0], -18 * size);
      drift(all(".d-hill")[1], -55 * size);
      drift(all(".d-thumb")[0], 160);
    },
  };

  if (kind === "rubber") dragToStretch(stage, stage.firstChild, now);
  return { stage, play: plays[kind] };
}

function dragToStretch(stage, row, now) {
  let from = null;
  stage.addEventListener("pointerdown", (event) => {
    from = event.clientX;
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener("pointermove", (event) => {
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
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);
}
