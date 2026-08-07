import { XMLParser } from "fast-xml-parser";
import fs from "node:fs/promises";
import { NFe, NFeSchema } from "./nfe.schema.js";


export class XmlService {
  async parseXml(outputDir: string): Promise<NFe> {
    const pastaXml = `${outputDir}/Xmls`;
    const arquivosXml = await fs.readdir(pastaXml);
    const conteudo = await fs.readFile(`${pastaXml}/${arquivosXml[0]}`, "utf8");
    const parser = new XMLParser({ ignoreAttributes: false });
    const xmlObj = parser.parse(conteudo);
    const nota = NFeSchema.parse(xmlObj);
    console.dir(nota.nfeProc.NFe.infNFe.infAdic, { depth: null });
    return nota;
  }
}
