import { test, expect } from "@playwright/test";

const BASE_URL = "https://atm-buddy-lite.lovable.app/";

async function login(page) {
  await page.goto(BASE_URL);
  await page.getByRole("textbox", { name: "ตัวอย่าง:" }).fill("123456");
  await page.getByRole("textbox", { name: "รหัส PIN 4 หลัก" }).fill("1234");
  await page.getByRole("button", { name: "เข้าสู่ระบบ" }).click();
}

test.describe("Withdrawal", () => {
  test("Login then withdraw", async ({ page }) => {
    await login(page);

    await page.getByText("ถอนเงินWithdrawal").click();

    const amountInput = page.getByPlaceholder("0");
    await amountInput.fill("10000");
    await page.getByRole("button", { name: "ถอนเงิน ฿" }).click();

    await expect(page.getByText('฿40,000.00')).toBeVisible();
  });

  test("withdraw more than 50,000", async ({ page }) => {
    await login(page);

    await page.getByText("ถอนเงินWithdrawal").click();

    const amountInput = page.getByPlaceholder("0");
    await amountInput.fill("50001");
    await expect(page.getByRole("button", { name: "ถอนเงิน" })).toBeDisabled();

    
  });

  test("withdraw less than 0", async ({ page }) => {
    await login(page);

    await page.getByText("ถอนเงินWithdrawal").click();

    const amountInput = page.getByPlaceholder("0");
    await amountInput.fill("-1");
    await expect(page.getByRole("button", { name: "ถอนเงิน" })).toBeDisabled();
  });
});

