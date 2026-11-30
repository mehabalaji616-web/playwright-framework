import {test } from "@playwright/test"

import { dialoghandling } from "../utilities/playwrightutility";

test("handle all types of dialog", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.waitForTimeout(4000);


    dialoghandling(page);
    await page.getByRole("button", {name: "Simple Alert", exact: true}).click();

    dialoghandling(page,"accept");
    await page.getByRole("button", { name: "Confirmation Alert", exact: true}). click();

    dialoghandling(page, "dismiss");
    await page.getByRole("button", {name:"Confirmation Alert", exact: true}).click();

    dialoghandling(page, "accept", "Meha");
    await page.getByRole("button", {name:"Prompt Alert", exact:true}).click();

    await page.waitForTimeout(4000);
    
})