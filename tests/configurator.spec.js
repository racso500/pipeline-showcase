import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { questions } from "../public/configurator/options.js";

const policy = readFileSync("public/_headers", "utf8").match(/Content-Security-Policy: (.+)/)[1];
const preview = (page) => page.locator("#preview .s");
const choose = (page, id) => page.locator(`label[for="${id}"]`).click();

// The local server doesn't send the live site's security policy, so add it here.
test.beforeEach(async ({ page }) => {
  const blocked = [];
  page.on("console", (message) => message.type() === "error" && blocked.push(message.text()));
  page.on("pageerror", (error) => blocked.push(error.message));
  page.blocked = blocked;
  await page.route("**/*", async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), "content-security-policy": policy } });
  });
  await page.goto("/");
});
test.afterEach(({ page }) => expect(page.blocked).toEqual([]));

test("every option has a working element", async ({ page }) => {
  for (const [key, { options }] of Object.entries(questions)) {
    const cards = page.locator(`#${key} .card`);
    await expect(cards).toHaveCount(Object.keys(options).length);
    await expect(cards.locator(".s")).toHaveCount(Object.keys(options).length);
  }
});

test("a style suggests the rest, and a choice overrules it", async ({ page }) => {
  await choose(page, "style-brutal");
  await expect(preview(page)).toHaveAttribute("data-depth", "hard");
  await expect(page.locator("#depth .badge:visible")).toHaveCount(1);

  await choose(page, "depth-outlined");
  await expect(preview(page)).toHaveAttribute("data-depth", "outlined");
  await expect(preview(page)).toHaveAttribute("data-type", "oversized");

  await page.getByRole("button", { name: "Undo choice: Shape and depth" }).click();
  await expect(preview(page)).toHaveAttribute("data-depth", "hard");
});

test("anywhere on an option chooses it, and pressing again clears it", async ({ page }) => {
  const option = page.locator(".card", { has: page.locator("#button-soft") });
  const chosen = page.locator("#button-soft");
  await option.click({ position: { x: 5, y: 5 } });
  await expect(chosen).toBeChecked();
  const shade = (el) => getComputedStyle(el).backgroundColor;
  await expect.poll(() => option.evaluate(shade)).not.toBe("rgba(0, 0, 0, 0)");
  await option.click({ position: { x: 5, y: 5 } });
  await expect(chosen).not.toBeChecked();

  // Using the element chooses it too, and using it again doesn't clear it.
  await option.getByRole("button", { name: "Book a place" }).click();
  await expect(chosen).toBeChecked();
  await option.getByRole("button", { name: "Booked", exact: true }).click();
  await expect(chosen).toBeChecked();
});

test("choices, tuning and the name are remembered, then cleared", async ({ page }) => {
  await choose(page, "tone-friendly");
  await choose(page, "technique-pulse");
  await choose(page, "technique-mask");
  await page.getByLabel("Corner roundness").fill("20");
  await page.getByLabel("Project name").fill("<b>Harbour</b>");
  await page.reload();

  await expect(page.locator("#tone-friendly")).toBeChecked();
  await expect(page.locator("#technique .pick input:checked")).toHaveCount(2);
  await expect(page.getByLabel("Corner roundness")).toHaveValue("20");
  await expect(page.locator("#nav [data-name]").first()).toHaveText("<b>Harbour</b>");
  await expect(preview(page)).toContainText("Save my place");

  const open = page.getByRole("button", { name: "Open your design" });
  if (await open.isVisible()) await open.click();
  await page.getByRole("button", { name: "Clear everything" }).click();
  await expect(page.locator("#choices .pick input:checked")).toHaveCount(0);
  await expect(page.getByLabel("Project name")).toHaveValue("");
});

test("damaged saved choices are ignored", async ({ page }) => {
  await page.evaluate(() => localStorage.setItem("configurator", '{"picks":{"style":"nope","mode":"dark"},"tuned":{"radius":9000},"techniques":7}'));
  await page.reload();
  await expect(page.locator("#mode-dark")).toBeChecked();
  await expect(page.locator("#style .pick input:checked")).toHaveCount(0);
});

test("it works by keyboard", async ({ page }) => {
  await page.locator("#style-minimal").focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#style-layered")).toBeChecked();
  await page.locator("#technique-expand").focus();
  await page.keyboard.press("Space");
  await expect(page.locator("#technique-expand")).toBeChecked();
});

test("sliders change every element at once", async ({ page }) => {
  const size = (id, name) => page.locator(".card", { has: page.locator(`#${id}`) }).locator(name).evaluate((el) => getComputedStyle(el));
  await page.getByLabel("Button and field height").fill("60");
  await page.getByLabel("Reading size").fill("20");
  await page.getByLabel("Icon size").fill("40");
  await page.getByLabel("Line thickness").fill("4");
  await page.getByLabel("Corner roundness").fill("20");
  await expect.poll(async () => (await size("button-filled", ".btn[data-press]")).minHeight).toBe("60px");
  expect((await size("form-boxed", "input[type=text] >> nth=0")).minHeight).toBe("60px");
  expect((await size("form-boxed", "input[type=text] >> nth=0")).borderTopWidth).toBe("4px");
  expect((await size("depth-flat", ".panel")).borderTopLeftRadius).toBe("20px");
  expect(await page.locator(".card", { has: page.locator("#depth-flat") }).evaluate((el) => getComputedStyle(el).borderTopLeftRadius)).toBe("20px");
  expect((await size("depth-flat", ".p")).fontSize).toBe("20px");
  expect((await size("icons-outlined", ".i >> nth=0")).width).toBe("40px");
});

test("the elements really work", async ({ page }) => {
  const card = (id) => page.locator(".card", { has: page.locator(`#${id}`) });
  await card("button-filled").getByRole("button", { name: "Book a place" }).click();
  await expect(card("button-filled").getByRole("button", { name: "Booked", exact: true })).toBeVisible();
  await card("form-boxed").getByLabel("Email").fill("sam@example.com");
  await card("choice-chips").getByText("Hard").click();
  await expect(card("choice-chips").getByLabel("Hard")).toBeChecked();
  await card("toggle-switch").getByRole("switch").press("Space");
  await expect(card("toggle-switch").getByRole("switch")).not.toBeChecked();
  await card("nav-search").getByRole("searchbox").fill("mill");
  await expect(card("nav-search").locator("li:visible")).toHaveText("Mill Lane");
  await card("sections-tabs").getByRole("button", { name: "Kit" }).click();
  await expect(card("sections-tabs").locator(".part:visible")).toContainText("Boots");
  await card("table-ruled").getByRole("button", { name: "Places" }).click();
  await expect(card("table-ruled").locator("tbody td:last-child")).toHaveText(["2", "4", "8", "11"]);
  await card("dialog-sheet").getByRole("button", { name: "Open it" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Keep it" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await card("dialog-popover").getByRole("button", { name: "Keep it" }).click();
  await expect(card("dialog-popover").locator(".dlg")).toBeHidden();
  await card("technique-page").getByRole("button", { name: "Cove Head" }).click();
  await expect(card("technique-page").getByRole("button", { name: "Back" })).toBeFocused();

  const email = page.locator("[data-email]");
  await email.fill("sam@example.com");
  await expect(email).toHaveAttribute("aria-invalid", "false");
});

test("people who ask for less motion get a fade", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator("#technique").getByRole("button", { name: "Cove Head →" }).click();
  const moved = await page.locator("#technique .pages").evaluate((stage) =>
    stage.getAnimations({ subtree: true }).flatMap((a) => a.effect.getKeyframes()).some((frame) => "transform" in frame));
  expect(moved).toBe(false);
});

test("a filled-in page is still accessible and fits the screen", async ({ page }) => {
  for (const id of ["style-immersive", "motion-still", "technique-pulse", "image-none"]) await choose(page, id);
  const open = page.getByRole("button", { name: "Open your design" });
  if (await open.isVisible()) await open.click();
  await expect(page.locator("#clashes p")).toHaveCount(2);
  await page.waitForFunction(() => document.getAnimations().every((animation) => animation.playState === "finished"));
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id, help, nodes }) => `${id}: ${help} ${nodes[0].html}`)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
});

test("each style is readable", async ({ page }) => {
  test.slow();
  for (const style of Object.keys(questions.style.options)) {
    await choose(page, `style-${style}`);
    await page.waitForFunction(() => document.getAnimations().every((animation) => animation.playState === "finished"));
    const { violations } = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
    expect(violations.flatMap(({ nodes }) => nodes.map(({ target, any }) => `${style}: ${target} ${any[0]?.message}`))).toEqual([]);
  }
});
