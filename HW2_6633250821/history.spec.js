import { test, expect } from "@playwright/test";

const BASE_URL = "https://atm-buddy-lite.lovable.app/";

async function login(page) {
  await page.goto(BASE_URL);
  await page.getByRole("textbox", { name: "ตัวอย่าง:" }).fill("123456");
  await page.getByRole("textbox", { name: "รหัส PIN 4 หลัก" }).fill("1234");
  await page.getByRole("button", { name: "เข้าสู่ระบบ" }).click();
}

test.describe("History", () => {
  test("Login then open history", async ({ page }) => {
    await login(page);

    await page.getByText(/History/i).click();

    await expect(page.getByText("รายการธุรกรรม")).toBeVisible();
  });
});
