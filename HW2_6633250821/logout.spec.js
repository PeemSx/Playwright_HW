import { test, expect } from "@playwright/test";

const BASE_URL = "https://atm-buddy-lite.lovable.app/";

async function openLogin(page) {
  await page.goto(BASE_URL);
}

test.describe("Logout", () => {
  test("Login then logout", async ({ page }) => {
    await openLogin(page);
    await page.getByRole("textbox", { name: "ตัวอย่าง:" }).fill("123456");
    await page.getByRole("textbox", { name: "รหัส PIN 4 หลัก" }).fill("1234");
    await page.getByRole("button", { name: "เข้าสู่ระบบ" }).click();

    await expect(
      page.getByRole("heading", { name: "ยอดเงินคงเหลือ" }),
    ).toBeVisible({ timeout: 15000 });

    await page.getByRole('button', { name: 'ออกจากระบบ' }).click();
    await expect(page.getByRole('heading', { name: 'เข้าสู่ระบบ' })).toBeVisible();
  });
});
