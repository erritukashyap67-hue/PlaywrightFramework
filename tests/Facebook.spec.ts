import { test, expect } from '@playwright/test';

test('orangehrm valid logins ', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  //await page.getByPlaceholder("username").fill("Admin");
  //await page.getByPlaceholder("password").fill("admin123");
  await page.locator("//input[@name='username']").fill("Admin");
  await page.locator("//input[@type='password']").fill("admin123");
  await page.locator("//*[@type='submit']").click();

});

test('SauceDemo valid logins ', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.locator("//input[@name='username']").fill("student");
  await page.locator("//input[@name='password']").fill("Password123");
  await page.locator("//*[@class='btn']").click();

  });


test('facebook invalid logins', async ({ page }) => {
  await page.goto('https://www.facebook.com/');
  await page.locator("//input[@name='email']").fill("Admin@gmail.com");
  await page.locator("//input[@name='pass']").fill("admin123");
  await page.locator("//*[@aria-label='Log in']").click();


 
});
test('search iphone on amazon', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.locator("//input[@id='twotabsearchtextbox']").fill("iphone");
  await page.locator("//input[@id='nav-search-submit-button']").click();


});
test('first product open', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.locator("//input[@id='twotabsearchtextbox']").fill("iphone");
  await page.locator("//input[@id='nav-search-submit-button']").click();


});


test('vtiger login ', async ({ page }) => {
  await page.goto('http://localhost:100/');
  await page.locator("//input[@name='user_name']").fill("admin");
  await page.waitForTimeout(500);
await page.locator("//input[@type='password']").fill("admin");
  await page.waitForTimeout(500);
  await page.locator("//select[@name='login_theme']").selectOption("orange");
    //await page.locator("//*[@name='login_language']").selectOption("None");
await page.locator("//*[@name='Login']").click();
    await page.waitForTimeout(500);
     await page.getByText("New Lead").click();
      await page.waitForTimeout(500);

  await page.locator("//*[@name='salutationtype']").selectOption("Mr.");
    await page.waitForTimeout(500);

await page.locator("//input[@name='firstname']").fill("Ritu");
    await page.waitForTimeout(500);

await page.locator("//input[@name='lastname']").fill("kashyap");
    await page.waitForTimeout(500);

await page.locator("//input[@name='company']").fill("infosys");
    await page.waitForTimeout(500);

await page.locator("//input[@name='designation']").fill("QA");
    await page.waitForTimeout(500);

await page.locator("//*[@name='leadsource']").selectOption("Employee");
    await page.waitForTimeout(500);

await page.locator("//*[@name='industry']").selectOption("Engineering");
    await page.waitForTimeout(500);

await page.locator("//input[@name='annualrevenue']").fill("100");
    await page.waitForTimeout(500);

await page.locator("//input[@name='yahooid']").fill("ritu@yahoo.com");
    await page.waitForTimeout(500);

await page.locator("//input[@name='noofemployees']").fill("10");
    await page.waitForTimeout(500);

await page.locator("//input[@name='phone']").fill("8709898765");
    await page.waitForTimeout(500);

await page.locator("//input[@name='mobile']").fill("8709898769");
    await page.waitForTimeout(500);

await page.locator("//input[@name='fax']").fill("8709898769");
    await page.waitForTimeout(500);

await page.locator("//input[@name='email']").fill("er.ritukashyap@gmail.com");
    await page.waitForTimeout(500);

await page.locator("//input[@name='website']").fill("vtiger.com");
    await page.waitForTimeout(500);

await page.locator("//*[@name='leadstatus']").selectOption("Contacted");
    await page.waitForTimeout(500);

await page.locator("//*[@name='rating']").selectOption("Active");
    await page.waitForTimeout(500);
//await page.locator("//input[@name='assigntype']").nth(1).click();
    //await page.waitForTimeout(500);
    await page.locator("//input[@name='assigntype' and @value='t']");

await page.locator("//*[@name='lane']").fill("Test abc");
    await page.waitForTimeout(500);

await page.locator("//input[@name='city']").fill("banglore");
    await page.waitForTimeout(500);

await page.locator("//input[@name='state']").fill("banglore");
    await page.waitForTimeout(500);

await page.locator("//input[@name='code']").fill("134102");
    await page.waitForTimeout(500);

await page.locator("//input[@name='country']").fill("india");
    await page.waitForTimeout(500);

await page.locator("//*[@name='description']").fill("description");
    await page.waitForTimeout(500);

    await page.waitForTimeout(500);
await page.getByRole('button', { name: 'Save' }).nth(1).click();
    await page.waitForTimeout(500);

await page.locator("//*[@class='currentTab' and text()='Leads']").click();
await page.locator("(//input[@name='firstname'])[0]").fill("Ritu");
await page.locator("//input[@value='Search']").click();


















  });


