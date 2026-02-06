import { test, expect } from "../fixtures/custom_fixtures";

test('Verify valid Login Successfully', async ({ homePage, loginPage, commonDialog }) => {

    //Step 1: Go to https://demo1.cybersoft.edu.vn/
    await homePage.goTo("https://demo1.cybersoft.edu.vn/")
    // await page.goto("https://demo1.cybersoft.edu.vn/");

    //Step 2: Click 'Đăng Ký' link on the top right
    // let lnkLogin = page.getByRole('link', {name: "Đăng Nhập"});
    // let lnkLogin = page.locator("//a[h3[text()='Đăng Nhập']]");
    // await lnkLogin.click();
    await homePage.getTopBarNavigation().navigateLoginPage();

    //Step 3: Enter account
    // let txtAccount = page.getByRole('textbox', {name: "Tài Khoản"});
    // let txtAccount = page.locator("#taiKhoan")
    // await txtAccount.fill("abaac7d0-32d9-47cf-b30e-541d6fcd45cf");
    //Step 4: Enter password
    // let txtPassword = page.getByRole('textbox', {name: "Mật Khẩu"});
    // let txtPassword = page.locator("#matKhau");
    // await txtPassword.fill("123456cba")
    //Step 5. Click 'Dang Nhap' button
    // let btnLogin = page.getByRole('button', {name: "Đăng Nhập"});
    // let btnLogin = page.locator("//button[span[text()='Đăng nhập']]");
    // await btnLogin.click();
    await loginPage.login('abaac7d0-32d9-47cf-b30e-541d6fcd45cf', '123456cba');

    //Step 6: Verify user login successfully
    //VP1: Check 'Dang Nhap Thanh Cong' message display
    // let lblLoginMSgSuccessful = page.getByRole('heading', { name: "Đăng nhập thành công" });
    // await expect(lblLoginMSgSuccessful).toBeVisible();
    let loginMsg = await commonDialog.getTextMessage();
    expect(loginMsg).toEqual("Đăng nhập thành công")

    //VP2: Check 'Dang xuat' link display
    // let lnkLogout = page.getByRole('link', { name: "Đăng xuất" });
    // await expect(lnkLogout).toBeVisible();
    let isDisplay = await loginPage.getTopBarNavigation().isLogoutLinkDisplay();
    expect(isDisplay).toBeTruthy();

    //VP3: Check user profile display on the top right
    // let lblProfileName = page.getByRole('link', { name: "Avatar John Johnson" });
    // await expect(lblProfileName).toBeVisible();
    let name = await homePage.getTopBarNavigation().getProfileName();
    expect(name).toEqual("John Johnson");
})
