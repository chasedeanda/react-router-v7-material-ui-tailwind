import { test, expect } from "@playwright/test";

test.describe("Dashboard E2E", () => {
  // Update this URL to wherever your dev server is running
  const baseUrl = "http://localhost:5173";

  test.beforeEach(async ({ page }) => {
    await page.context().addCookies([
      {
        name: "user-auth",
        value: JSON.stringify({
          id: 1,
          name: "Chase",
          authToken: "fake-token",
        }),
        domain: "localhost", // must match your dev server domain
        path: "/", // cookie path
        httpOnly: false, // adjust if your cookie is httpOnly
        secure: false, // adjust if your site uses HTTPS
        sameSite: "Lax",
      },
    ]);
    await page.goto(baseUrl);
  });

  test("renders dashboard title and statistics", async ({ page }) => {
    // Check that the main title renders
    await expect(page.locator("h1")).toHaveText(/Seismic Activity/);

    // Check that statistics sections are visible
    await expect(page.locator('[data-testid="total-events"]')).toBeVisible();
    await expect(page.locator('[data-testid="avg-magnitude"]')).toBeVisible();
    await expect(page.locator('[data-testid="active-region"]')).toBeVisible();
    await expect(
      page.locator('[data-testid="real-time-events"]')
    ).toBeVisible();

    await expect(page.locator('[data-testid="events-table"]')).toBeVisible();
    await expect(page.locator('[data-testid="regions-table"]')).toBeVisible();
    await expect(page.locator('[data-testid="events-by-time"]')).toBeVisible();
    await expect(
      page.locator('[data-testid="events-by-region"]')
    ).toBeVisible();

    // Click "Near Me" button
    await page.locator('[data-testid="location-near"]').click();
    await expect(page.locator("h1")).toContainText("Local Seismic Activity");

    // Click "Global" button
    await page.locator('[data-testid="location-global"]').click();
    await expect(page.locator("h1")).toContainText("Global Seismic Activity");

    // Open the Select
    await page.locator('[data-testid="period-select"]').click();

    // Choose "Past 7 Days"
    await page.locator("text=Past 7 Days").click();

    // Check that the dashboard title updates
    await expect(page.locator("h1")).toContainText("Past 7 Days");

    // Choose "Past 30 Days"
    await page.locator('[data-testid="period-select"]').click();
    await page.locator("text=Past 30 Days").click();
    await expect(page.locator("h1")).toContainText("Past 30 Days");
  });
});
