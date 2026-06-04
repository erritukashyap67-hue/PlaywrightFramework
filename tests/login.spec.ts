import { test, expect } from '@playwright/test';
import { LoginPage } from './Pages/LoginPage';
import { Homepage } from './Pages/HomePage';
import { LeadPage } from './Pages/LeadPage';
import{data} from '../Utility/TestData';


test('verify_Invalid_login_TC01', async ({ page }) => {
    let loginpage = new LoginPage(page);

    await loginpage.navigate("http://localhost:100");

    //await loginpage.login("admin123", "12345");
await loginpage.login(data.verify_Invalid_login_TC01.username,data.verify_Invalid_login_TC01.password)

    await loginpage.validateErrorMessage();

    await page.close();

});
test('verify_login_TC02', async ({ page }) => {
    let loginpage = new LoginPage(page);

    await loginpage.navigate("http://localhost:100");

    //await loginpage.login("admin", "admin");
    await loginpage.login(data.verify_login_TC02.username,data.verify_login_TC02.password)


    let HomePage =new Homepage(page);
     await HomePage.ClickLogout();

    await page.close();

});

test(' create_lead_with_mandatory_fields_TC03', async ({ page }) => {

    let loginpage = new LoginPage(page);

    await loginpage.navigate("http://localhost:100");

    // loginpage.login("admin", "admin");
        await loginpage.login(data.create_lead_with_mandatory_fields_TC03.username,data.create_lead_with_mandatory_fields_TC03.password)


    let homepage = new Homepage(page);

    await homepage.ClickNewLead();

    let leadpage = new LeadPage(page);

   //await leadpage.CreateLead("Modi", "BJP");

await leadpage.CreateLead(data.create_lead_with_mandatory_fields_TC03.lastname,data.create_lead_with_mandatory_fields_TC03.company)

    await homepage.ClickLogout();

    await page.close();

});





