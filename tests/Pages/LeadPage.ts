import { test, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LeadPage extends BasePage {

    private LastName = "//input[@name='lastname']";

    private Company = "//input[@name='company']";

    private SaveBtn = "//input[@name='button']";

  

    async CreateLead(LName: string, Comp: string) {

        await this.fill(this.LastName, LName);

        await this.fill(this.Company, Comp);

        await this.clicknth(this.SaveBtn, 0);

    }}