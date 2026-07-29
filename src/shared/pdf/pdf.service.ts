import { PDFDocument } from "pdf-lib";
import fs from "node:fs/promises";
import path from "node:path";

export class PdfService {
  async mergePdfs(dirPath: string): Promise<Uint8Array> {
    
    const files = (await fs.readdir(dirPath, { withFileTypes: true }))
      .filter((f) => f.isFile() && f.name.endsWith(".pdf"))
      .sort((a, b) => a.name.localeCompare(b.name));

      const merged = await PDFDocument.create();

    for (const file of files) {
      const bytes = await fs.readFile(path.join(dirPath, file.name));
      const pdf = await PDFDocument.load(bytes);
      const pages = await merged.copyPages(pdf, pdf.getPageIndices());
      pages.forEach((p) => merged.addPage(p));
    }

    return await merged.save();
  }

  async OCRPdf(outputDir: string): Promise<Buffer> {
    const files = await fs.readdir(outputDir);
    const pdfFiles = files.find((file) => file.endsWith(".pdf") && file.includes("Processo"));
    if (!pdfFiles) {
      throw new Error("Arquivo PDF não encontrado no diretório de saída.");
    }
    const pdfPath = path.join(outputDir,pdfFiles)
    // console.log("Arquivos PDF encontrados:", pdfFiles);
    return await fs.readFile(pdfPath);
  }
}