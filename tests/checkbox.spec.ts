import {test} from '@playwright/test'

test('checkbox', async({page})=>{ //page-fixture
    await page.goto('https://demoapps.qspiders.com/ui/checkbox?sublist=0')

    await page.locator('#domain_a').check()
    await page.locator('#domain_b').check()
    await page.locator('#domain_a').uncheck()


    await page.goto('https://demoapps.qspiders.com/ui/radio?sublist=0')

    await page.locator('#attended').check()
    await page.locator('#attended_d').check()



})