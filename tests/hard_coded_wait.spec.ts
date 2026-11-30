import {test} from "@playwright/test";

test("hard_coded_test", async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login ");

    // await page.getByLabel('Email').fill('mehatest@gmail.com')
    await page.getByRole('textbox', {name:'email@example.com'}).fill('mehatest@gmail.com')
    await page.getByRole('textbox', {name:'enter your passsword'}).fill('Mehamega@7')
    await page.getByRole('button', {name:'Login'}).click()
    
    await page.waitForTimeout(3000)

    await page.getByRole('button', {name:'Add To Cart'}).first().click()
    await page.waitForTimeout(6000)
   
    // await page.getByRole('button',{name:'Cart'}).click()
    await page.locator('[routerlink*="cart"]').click()
    // await page.getByRole('button', {name:'/dashboard/cart'}).click()
        await page.waitForTimeout(3000)
        await page. getByRole('button',{name:'Buy Now'}).click()
        await page.getByRole('textbox',{name:'CVV Code'}). fill('234')

})