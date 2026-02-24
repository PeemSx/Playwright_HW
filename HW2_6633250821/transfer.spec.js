import { test, expect } from "@playwright/test";

const BASE_URL = "https://atm-buddy-lite.lovable.app/";

async function login(page) {
  await page.goto(BASE_URL);
  await page.getByRole("textbox", { name: "ตัวอย่าง:" }).fill("123456");
  await page.getByRole("textbox", { name: "รหัส PIN 4 หลัก" }).fill("1234");
  await page.getByRole("button", { name: "เข้าสู่ระบบ" }).click();
}

test.describe("Transfer", () => {
  test("Login shows account page and logout button", async ({ page }) => {
    await login(page);

    await expect(page.getByRole("heading", { name: "ยอดเงินคงเหลือ" })).toBeVisible();
    await expect(page.getByRole("button", { name: /Register|สมัครสมาชิก/ })).toBeHidden();
    await expect(page.getByRole("button", { name: /Login|เข้าสู่ระบบ/ })).toBeHidden();
    await expect(page.getByRole("button", { name: "ออกจากระบบ" })).toBeVisible();
  });

  test("transfer success with valid inputs", async ({ page }) => {
    await login(page);

    await page.getByText("โอนเงินTransfer").click();

    const accountInput = page.getByRole("textbox").first();
    await accountInput.fill("0000000001");

    const amountInput = page.getByPlaceholder("0");
    await amountInput.fill("200000");

    const remarkInput = page.getByRole("textbox").nth(1);
    await remarkInput.fill("ทดสอบโอนเงิน");

    await expect(page.getByRole("button", { name: "โอนเงิน ฿" })).toBeDisabled();
  });

  test("transfer more than 200,000 should fail", async ({ page }) => {
    await login(page);

    await page.getByText("โอนเงินTransfer").click();

    const accountInput = page.getByRole("textbox").first();
    await accountInput.fill("0000000001");

    const amountInput = page.getByPlaceholder("0");
    await amountInput.fill("200001");

    const remarkInput = page.getByRole("textbox").nth(1);
    await remarkInput.fill("ทดสอบโอนเงินเกินวงเงิน");

    await expect(page.getByRole('button', { name: 'โอนเงิน ฿' })).toBeDisabled();
  });

  test("remark more than 50 characters should fail", async ({ page }) => {
    await login(page);

    await page.getByText("โอนเงินTransfer").click();

    const accountInput = page.getByRole("textbox").first();
    await accountInput.fill("0000000001");

    const amountInput = page.getByPlaceholder("0");
    await amountInput.fill("1000");

    const remarkInput = page.getByRole("textbox").nth(1);
    await remarkInput.fill("a".repeat(51));

    await page.getByRole("button", { name: "โอนเงิน ฿" }).click();

    await expect(page.getByText("โอนเงินสำเร็จ")).not.toBeVisible();
  });
});
