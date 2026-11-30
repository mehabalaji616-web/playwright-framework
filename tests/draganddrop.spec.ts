import {test} from '@playwright/test'

test("draganddrop", async ({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2')

    await page.getByText('Laptop Charger',{exact:true}).dragTo(
        await page.locator('\\div[text()="Mobile Accessories"]/parent::div')
    )
    //drag and drop

    await page.dragAndDrop("item","#target");


})