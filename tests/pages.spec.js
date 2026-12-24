import { readdirSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = readdirSync("public", { recursive: true }).filter((file) => file.endsWith(".html"));

for (const page of pages) {
  test(`${page} works for everyone`, async ({ page: tab }) => {
    const errors = [];
    tab.on("console", (message) => message.type() === "error" && errors.push(message.text()));
    tab.on("pageerror", (error) => errors.push(error.message));

    await tab.goto(`/${page}`);
    await expect(tab.getByRole("heading", { level: 1 })).toBeVisible();

    const { violations } = await new AxeBuilder({ page: tab }).analyze();
    expect(violations.map(({ id, help }) => `${id}: ${help}`)).toEqual([]);

    const overflow = await tab.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, "page scrolls sideways").toBe(0);
    expect(errors).toEqual([]);
  });
}
