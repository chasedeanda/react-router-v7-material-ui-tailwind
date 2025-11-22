import { test, expect } from "@playwright/test";

test.describe("Auth Redirects", () => {
  test("redirects to login when no auth cookie is present", async ({
    page,
  }) => {
    // Clear all cookies to simulate logged-out state
    await page.context().clearCookies();

    // Go to the root page — your React Router should redirect automatically
    await page.goto("http://localhost:5173/");

    // Expect redirect → /login
    await expect(page).toHaveURL("http://localhost:5173/login");

    // Ensure login page renders
    await expect(page.locator("h1")).toHaveText(/Log In/i);

    // Try navigating directly to a protected route
    await page.goto("http://localhost:5173/user-settings");
    await expect(page).toHaveURL("http://localhost:5173/login");

    await page.goto("http://localhost:5173/admin-settings");
    await expect(page).toHaveURL("http://localhost:5173/login");
  });
});
