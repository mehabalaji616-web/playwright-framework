import { Page, expect, Locator} from "@playwright/test"

export async function verifytitleinput(
    page:Page,
    expectedTitle: string | RegExp,
    expectedURL: string | RegExp
) {
   await expect(page).toHaveTitle(expectedTitle);
   await expect(page).toHaveURL(expectedURL);
//    await expect(expectedText).toContainText(extext) 
}

export async function uploadsinglefile(
    fileinput: Locator,
    filepath:  string[]
){
    await fileinput.setInputFiles(filepath)
}
export async function uploadmultiplefile(
    fileinput: Locator,
    filepath:  string[]
){
    await fileinput.setInputFiles(filepath)
}

export async function dialoghandling(
    page:Page,
    confirmation: "accept" | "dismiss" = "accept",
    promttext?: string
) {
    page.once("dialog", async(dialog)=>{
        console.log(dialog.type(), dialog.message());
        if (dialog.type()==="alert")
        {
            await dialog.accept();
        }
        else if(dialog.type()==="confirm"){
            await(confirmation==="accept"? dialog.accept():dialog.dismiss());
        }
        else{
            await (promttext!==undefined? dialog.accept(promttext):dialog.dismiss() )
        }
    })
}