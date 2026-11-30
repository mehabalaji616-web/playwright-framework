import {test} from "@playwright/test"

test('frames', async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/ ')

    let frames = await page.frames()

    for(let frame of frames){
        console.log(await frame.title())
    }
    await page.waitForTimeout(6000)
    const frame1 = await page.frameLocator('//frame[@src="frame_1.html"]');

    await frame1.locator('//input[@name="mytext1"]').fill("heloooo");

    const frame4 = await page.frameLocator('//frame[@src="frame_4.html"]');

    await frame4.locator('//input[@name="mytext4"]').fill("hiiii")

    const frame5 = await page.frameLocator('//frame[@src="frame_5.html"]')

    // await frame5.locator('//input{@name="mytext5"]').fill

    
})

test.only('nested_frame', async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/')

    const innerframe = await page.frameLocator('//frame[@src="https://docs.google.com/forms/d/e/1FAIpQLSf5WiH3jEQApYku0Rl_nreU6_YMuLKAH5ffHuASyykQSIBjmg/viewform?embedded=true"]')

    await innerframe.locator('//input[@name="Web Testing"]').check()
})

test("datepicker", async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/datePick?sublist=0')

    // await page.getByPlaceholder('Select A Date'),{exact:true}.fill('7/3/2027');

    await page.locator('//input[@name=')
})