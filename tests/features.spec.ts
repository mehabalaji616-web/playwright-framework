import {test} from "@playwright/test"

test("launch url", async({page})=>{
    await page.goto("https://eventhub.rahulshettyacademy.com/login ")
})