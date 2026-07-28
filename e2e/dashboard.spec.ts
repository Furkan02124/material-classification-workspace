import { test, expect } from "@playwright/test";

test("dashboard loads", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: /overview/i,
    }),
  ).toBeVisible();

  await expect(page.getByText(/overall classification/i)).toBeVisible();

  await expect(page.getByText(/recent confirmations/i)).toBeVisible();

  await expect(page.getByText(/projects requiring attention/i)).toBeVisible();
});
