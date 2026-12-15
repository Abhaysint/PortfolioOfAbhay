import { test, expect } from "@playwright/test";

test.describe("Portfolio Website", () => {
  test("renders hero, sections, and resume content without page errors", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/", { waitUntil: "networkidle" });

    await expect(page).toHaveTitle(/Abhay Valiyaparambil/i);
    await expect(page.getByText(/Abhay Valiyaparambil/i).first()).toBeVisible();
    await expect(page.locator("#about")).toBeVisible();
    await expect(page.locator("#projects")).toBeVisible();
    await expect(page.locator("#experience")).toBeVisible();
    await expect(page.locator("#contact")).toBeVisible();

    await expect(
      page.getByText(/Stock Sense: Inventory Management/i).first()
    ).toBeVisible();
    await expect(
      page.getByText(/SuperStore Assistant \(VSA Corp\)/i).first()
    ).toBeVisible();
    await expect(
      page.getByText(/Production RAG Benchmark/i).first()
    ).toBeVisible();
    await expect(
      page.getByText(/Multimodal Agricultural Sensing \(Springer\)/i).first()
    ).toBeVisible();
    await expect(
      page.getByText(/Software Engineer Intern — SAP Labs/i).first()
    ).toBeVisible();

    const showAllBtn = page.getByRole("button", { name: /Show All Projects/i });
    await showAllBtn.click();
    await expect(
      page.getByText(/Leaf Chart for Papaya Plant/i).first()
    ).toBeVisible();
    await expect(
      page.getByText(/Infant Monitoring App/i).first()
    ).toBeVisible();

    const copyBtn = page.getByRole("button", { name: /Copy my email address/i });
    await copyBtn.click();
    await expect(page.getByText(/Email is Copied!/i)).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test("has no horizontal overflow on mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });

    const hasHorizontalOverflow = await page.evaluate(() => {
      return (
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth
      );
    });

    expect(hasHorizontalOverflow).toBe(false);
  });
});
