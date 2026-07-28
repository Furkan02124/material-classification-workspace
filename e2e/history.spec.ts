import { expect, test } from "@playwright/test";

test("history filters", async ({ page }) => {
  await page.goto("/history");

  const firstProjectIdCell = page
    .locator('.ag-cell[col-id="projectId"]')
    .first();

  await expect(firstProjectIdCell).toBeVisible();

  const projectId = (await firstProjectIdCell.textContent())?.trim();

  expect(projectId).toBeTruthy();

  const projectInput = page.getByLabel(/project id/i);

  await projectInput.fill(projectId!);

  await expect(page).toHaveURL(
    new RegExp(`projectId=${encodeURIComponent(projectId!)}`),
  );

  await expect(
    page
      .locator('.ag-cell[col-id="projectId"]')
      .filter({
        hasText: projectId!,
      })
      .first(),
  ).toBeVisible();

  await projectInput.clear();

  await expect(page).toHaveURL("/history");
});
