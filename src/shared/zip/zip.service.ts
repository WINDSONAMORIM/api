import os from "node:os";
import path from "node:path";
import fs from "node:fs/promises";

import AdmZip from 'adm-zip';

interface IZipService {
  processoZipPdf : string;
}

export class ZipService {
  constructor() {}

  async extractZip(processo: IZipService): Promise<string> {
    const outputDir = await fs.mkdtemp(path.join(os.tmpdir(), "temp-"));
    const base64Zip = processo.processoZipPdf;
    const zipBuffer = Buffer.from(base64Zip, "base64");
    const zip = new AdmZip(zipBuffer);
    zip.extractAllTo(outputDir, true);
    
    return outputDir;
  }

  async zipProcesso(processos:string[]): Promise<string>{
    const zip = new AdmZip();
    
    for(const processo of processos){
      const nomepasta = path.basename(processo)
      zip.addLocalFolder(processo, nomepasta);    
    }
    
    // const buffer = zip.toBuffer() 

    const zipPath = path.join(os.tmpdir(),`processos-${Date.now()}.zip`)
    zip.writeZip(zipPath)

    for (const processo of processos) {
    await fs.rm(processo, {recursive: true,force: true,});
  }
    // return buffer 
    return zipPath
  }
}
