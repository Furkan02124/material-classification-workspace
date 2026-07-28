import { expect, test } from "@playwright/test";

test("workspace loads project materials and actions", async ({ page }) => {
  await page.goto("/projects/PRJ-001/classify");

  await expect(page).toHaveURL(/\/projects\/PRJ-001\/classify$/);

  await expect(page.getByRole("heading").first()).toBeVisible();

  const materialRows = page.locator(".ag-center-cols-container .ag-row");

  await expect(materialRows.first()).toBeVisible();

  expect(await materialRows.count()).toBeGreaterThan(0);

  await expect(
    page.locator('.ag-cell[col-id="materialNumber"]').first(),
  ).toBeVisible();

  await expect(
    page.locator('.ag-cell[col-id="description"]').first(),
  ).toBeVisible();

  await expect(
    page.locator('.ag-cell[col-id="category"]').first(),
  ).toBeVisible();

  await expect(page.locator('.ag-cell[col-id="status"]').first()).toBeVisible();

  const reviewButton = page.getByRole("button", {
    name: /review changes/i,
  });

  await expect(reviewButton).toBeVisible();

  const backButton = page.getByRole("button", {
    name: /back to projects/i,
  });

  await expect(backButton).toBeVisible();

  await backButton.click();

  await expect(page).toHaveURL("/projects");
});
