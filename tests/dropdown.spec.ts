// types of dropdown - interview question

import {test} from '@playwright/test'

// test ('dropdown', async({page})=>{
//     await page.goto('https://demoapps.qspiders.com/ui/dropdown?sublist=0')

//     await page.locator('#select3').selectOption({value:'India'})
//     await page.locator('#select5').selectOption({value:'Tamil Nadu'})
//     await page.locator('select.border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150').nth(2).selectOption({value:'Thanjavur'})
// })

//multiselect dropdown

test('multiselectdropdown', async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1')

    await page.getByTitle('Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',{exact:true}).click()

    await page.keyboard.press('Shift+ArrowDown');
    await page.keyboard.press('Shift+ArrowDown');
    await page.keyboard.press('Shift+ArrowDown');
    await page.keyboard.press('Shift+ArrowDown');

    
})