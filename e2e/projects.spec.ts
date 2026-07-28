import { expect, test } from "@playwright/test";

test("search projects", async ({ page }) => {
  await page.goto("/projects");

  const search = page.getByLabel(/search projects/i);

  await search.fill("Berlin");

  await expect(page).toHaveURL(/\/projects\?q=Berlin$/);

  await expect(
    page.locator('.ag-cell[col-id="name"]', {
      hasText: "Berlin",
    }),
  ).toBeVisible();

  await search.clear();

  await expect(page).toHaveURL("/projects");
});

test("browser history restores URL filters", async ({ page }) => {
  await page.goto("/projects?q=Berlin");

  const search = page.getByLabel(/search projects/i);

  await expect(search).toHaveValue("Berlin");

  await page.goto("/projects?q=Ankara");

  await expect(search).toHaveValue("Ankara");

  await page.goBack();

  await expect(page).toHaveURL(/\/projects\?q=Berlin$/);

  await expect(search).toHaveValue("Berlin");

  await page.goForward();

  await expect(page).toHaveURL(/\/projects\?q=Ankara$/);

  await expect(search).toHaveValue("Ankara");
});
