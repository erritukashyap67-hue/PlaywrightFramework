import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

test('verify_Invalid_login_TC01', async ({ page }) => {

    let loginpage = new LoginPage(page);

    await loginpage.navigate("http://localhost:100");

    await loginpage.login("admin123", "12345");

    await loginpage.validateErrorMessage();

    await page.close();

});