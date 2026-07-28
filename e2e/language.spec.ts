import { expect, test } from "@playwright/test";

test("switch language", async ({ page }) => {
  await page.goto("/");

  await page
    .getByRole("menuitem", {
      name: "Türkçe",
    })
    .click();

  await expect(
    page.getByRole("heading", {
      name: /genel bakış/i,
    }),
  ).toBeVisible();

  await page.reload();

  await expect(
    page.getByRole("heading", {
      name: /genel bakış/i,
    }),
  ).toBeVisible();

  await page
    .getByRole("menuitem", {
      name: "English",
    })
    .click();

  await expect(
    page.getByRole("heading", {
      name: /overview/i,
    }),
  ).toBeVisible();
});
