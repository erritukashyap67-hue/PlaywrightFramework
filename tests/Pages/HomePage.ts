import { test, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class Homepage extends BasePage {

    private LinkNewLead = "//a[text()='New Lead']";

    private LinkLead = "//a[text()]='Lead']";

    private LinkLogout = "//a[text()='Logout']";

    async ClickNewLead() {

        return await this.click(this.LinkNewLead);
    }

    
    async ClickLead() {

        return await this.click(this.LinkLead);
    }
    
    async ClickLogout() {

        return await this.click(this.LinkLogout);
    }
}