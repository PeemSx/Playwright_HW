import { test, expect } from "@playwright/test";

const BASE_URL = "https://atm-buddy-lite.lovable.app/";

async function openLogin(page) {
  await page.goto(BASE_URL);
}

test.describe("Login", () => {
  test("Valid login", async ({
    page,
  }) => {
    await openLogin(page);
    await page.getByRole("textbox", { name: "ตัวอย่าง:" }).fill("123456");
    await page.getByRole("textbox", { name: "รหัส PIN 4 หลัก" }).fill("1234");
    await page.getByRole("button", { name: "เข้าสู่ระบบ" }).click();

    await expect(
      page.getByRole("heading", { name: "ยอดเงินคงเหลือ" }),
    ).toBeVisible({ timeout: 15000 });
  });

  test("Invalid PIN", async ({ page }) => {
    await openLogin(page);
    await page.getByRole("textbox", { name: "ตัวอย่าง:" }).fill("123456");
    await page.getByRole("textbox", { name: "รหัส PIN 4 หลัก" }).fill("0000");
    await page.getByRole("button", { name: "เข้าสู่ระบบ" }).click();

    await expect(
      page.locator("div.text-sm.font-semibold", { hasText: "ข้อมูลไม่ถูกต้อง" }).first()
    ).toBeVisible();
  });

  test("Invalid account", async ({ page }) => {
    await openLogin(page);
    await page.getByRole("textbox", { name: "ตัวอย่าง:" }).fill("999999");
    await page.getByRole("textbox", { name: "รหัส PIN 4 หลัก" }).fill("1234");
    await page.getByRole("button", { name: "เข้าสู่ระบบ" }).click();

    await expect(
      page.getByRole("button", { name: "เข้าสู่ระบบ" }),
    ).toBeVisible();
    await expect(
      page.locator("div.text-sm.font-semibold", { hasText: "ข้อมูลไม่ถูกต้อง" }).first()
    ).toBeVisible();
  });


});
