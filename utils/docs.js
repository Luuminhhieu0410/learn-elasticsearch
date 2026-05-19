import {PDFParse} from 'pdf-parse';
import {createUrlFilePath} from "./path.js";

export async function parsePdfData(url) {
   try{
       const URL_DOCS = createUrlFilePath(url)
       const parser = new PDFParse({url: URL_DOCS});
       return await parser.getText()
   }catch (error) {
       console.error('error parsing doc data ', error);
       return null;
   }
}