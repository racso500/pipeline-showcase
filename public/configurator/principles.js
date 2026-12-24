// Small pictures of the laws and principles. Fitts and Doherty can be tried out.
const picture = (body) => `<svg viewBox="0 0 240 120" aria-hidden="true">${body}</svg>`;
const bars = (x, y, count, gap, extra = "") => Array.from({ length: count }, (_, i) => `<rect class="q" x="${x}" y="${y + i * gap}" width="84" height="7" rx="2"/>`).join("") + extra;
const digits = (text, y) => `<text x="120" y="${y}" text-anchor="middle">${text}</text>`;

const pictures = {
  hick: picture(`${bars(18, 10, 9, 12)}<path class="l" d="M120 12v96"/><rect class="q" x="138" y="22" width="84" height="18" rx="3"/><rect class="q" x="138" y="51" width="84" height="18" rx="3"/><rect class="a" x="138" y="80" width="84" height="18" rx="3"/>`),
  jakob: picture('<rect class="q" x="14" y="16" width="94" height="88" rx="4"/><rect class="w" x="22" y="24" width="20" height="8" rx="2"/><circle class="a" cx="97" cy="28" r="5"/><rect class="q" x="132" y="16" width="94" height="88" rx="4"/><rect class="w" x="140" y="24" width="20" height="8" rx="2"/><circle class="a" cx="215" cy="28" r="5"/><path class="l" d="M22 48h78M22 62h78M22 76h50"/><rect class="w" x="140" y="44" width="34" height="50" rx="2"/><rect class="w" x="184" y="44" width="34" height="50" rx="2"/>'),
  miller: picture(`${digits("441720938856", 46)}<g class="strong">${digits("4417 2093 8856", 86)}</g>`),
  tesler: picture('<circle class="a" cx="76" cy="42" r="26"/><circle class="q" cx="176" cy="54" r="9"/><path class="l" d="M36 82 204 58M120 70v38M96 108h48"/><text class="s" x="66" y="104" text-anchor="middle">Product</text><text class="s" x="182" y="90" text-anchor="middle">Person</text>'),
  peak: picture('<path class="l" d="M14 84c28-8 38 10 62-4s28-56 46-56 22 62 48 60 34-34 54-40"/><circle class="a" cx="122" cy="24" r="7"/><circle class="a" cx="224" cy="44" r="7"/><path class="q2" d="M14 106h212"/>'),
  restorff: picture('<circle class="q" cx="30" cy="60" r="13"/><circle class="q" cx="75" cy="60" r="13"/><circle class="q" cx="120" cy="60" r="13"/><rect class="a" x="146" y="41" width="38" height="38" rx="3" transform="rotate(45 165 60)"/><circle class="q" cx="210" cy="60" r="13"/>'),
};

const element = (tag, className, text = "") => Object.assign(document.createElement(tag), { className, textContent: text });

function fitts() {
  const box = element("div", "try");
  for (const [size, label] of [["far", "Small and far"], ["near", "Large and close"]]) {
    const row = element("div", `reach reach-${size}`);
    const start = element("button", "reach-start", "Start");
    const target = element("button", "reach-target");
    const result = element("output", "reach-time", label);
    start.type = target.type = "button";
    target.setAttribute("aria-label", `Target: ${label.toLowerCase()}`);
    let began = 0;
    start.addEventListener("click", () => {
      began = performance.now();
      result.textContent = "Now hit the target";
    });
    target.addEventListener("click", () => {
      if (!began) return void (result.textContent = "Press Start first");
      result.textContent = `${label}: ${(Math.round(performance.now() - began) / 1000).toFixed(2)} s`;
      began = 0;
    });
    row.append(start, target, result);
    box.append(row);
  }
  return box;
}

function doherty() {
  const box = element("div", "try");
  for (const [label, wait, progress] of [["0.1 seconds", 100, false], ["2 seconds, silent", 2000, false], ["2 seconds, with progress", 2000, true]]) {
    const row = element("div", "wait");
    const button = element("button", "", label);
    const result = element("output", "wait-result");
    button.type = "button";
    button.addEventListener("click", () => {
      if (row.dataset.busy) return;
      row.dataset.busy = progress ? "progress" : "silent";
      result.textContent = progress ? "Finding walks…" : "";
      setTimeout(() => {
        delete row.dataset.busy;
        result.textContent = "4 walks found";
      }, wait);
    });
    row.append(button, result);
    box.append(row);
  }
  return box;
}

export function principle(key) {
  if (key === "fitts") return fitts();
  if (key === "doherty") return doherty();
  const box = element("div", "picture");
  box.innerHTML = pictures[key];
  return box;
}
