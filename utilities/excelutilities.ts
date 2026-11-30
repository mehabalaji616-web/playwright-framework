import excel from 'exceljs';

// accepts 2 paths - excelpath and 

export async function readExcel(filepath: string , sheetName: string){

    let book = new excel.workbook();
    await book.xlsx.readfile()
}

