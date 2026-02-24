import { test, expect } from "@playwright/test";

const BASE_URL = "https://atm-buddy-lite.lovable.app/";

async function login(page) {
  await page.goto(BASE_URL);
  await page.getByRole("textbox", { name: "ตัวอย่าง:" }).fill("123456");
  await page.getByRole("textbox", { name: "รหัส PIN 4 หลัก" }).fill("1234");
  await page.getByRole("button", { name: "เข้าสู่ระบบ" }).click();

}

test.describe("Deposit", () => {
  test("Login then deposit", async ({ page }) => {
    await login(page);


    await page.getByText('ฝากเงินDeposit').click();

    const amountInput = page.getByPlaceholder("0");
    await amountInput.fill("100000");
    await page.getByRole("button", { name: "ฝากเงิน ฿" }).click();
    await expect(page.getByText('฿150,000.00')).toBeVisible();
  });

  test("deposit more than 100,000", async ({ page }) => {
    await login(page);


    await page.getByText('ฝากเงินDeposit').click();

    const amountInput = page.getByPlaceholder("0");
    await amountInput.fill("100001");
    await page.getByRole("button", { name: "ฝากเงิน ฿" }).click();
    await expect(page.getByText('฿150,000.00')).not.toBeVisible();
  });

  test("deposit less than 0", async ({ page }) => {
    await login(page);


    await page.getByText('ฝากเงินDeposit').click();

    const amountInput = page.getByPlaceholder("0");
    await amountInput.fill("100001");
    await page.getByRole("button", { name: "ฝากเงิน ฿" }).click();
    await expect(page.getByRole('paragraph').filter({ hasText: '฿' })).toBeVisible();
  });

});
