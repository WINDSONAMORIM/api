import os from "node:os";
import path from "node:path";
import fs from "node:fs/promises";
import { ZipService } from "../shared/zip/zip.service.js";
import { PdfService } from "../shared/pdf/pdf.service.js";

export const padronizaProcesso = async (
  sequencia: string,
  titulo: string,
  processoZipPdf: string,
  id: string
): Promise<string> => {
  const pasta = `${sequencia}_${titulo}`;

  const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "temp-"));
  const temp = path.join(tempRoot, pasta);

  await fs.mkdir(temp, {
    recursive: true,
  });

  await fs.writeFile(path.join(temp, `${id}.txt`), id, "utf-8");

  const zipService = new ZipService();
  const pdfService = new PdfService();
  const outputDir = await zipService.extractZip({ processoZipPdf });

  const itens = await fs.readdir(outputDir, { withFileTypes: true });

  for (const item of itens) {
    if (item.name.includes("Certidões")) {
      const certPath = path.join(outputDir, item.name);
      const file = await fs.readdir(certPath, { withFileTypes: true });

      if (file.length === 1) {
        const fileName = file[0].name;
        await fs.rename(
          path.join(certPath, fileName),
          path.join(temp, "CNDs.pdf"),
        );
      }

      if (file.length > 1) {
        const merged = await pdfService.mergePdfs(certPath);
        await fs.writeFile(path.join(temp, "CNDs.pdf"),merged);
        // const merged = await PDFDocument.create();

        // for (const pdfPath of file) {
        //   const bytes = await fs.readFile(path.join(certPath, pdfPath.name));
        //   const pdf = await PDFDocument.load(bytes);
        //   const pages = await merged.copyPages(pdf, pdf.getPageIndices());
        //   pages.forEach((p) => merged.addPage(p));
        // }
      }
    }

    if (item.name.includes("Xmls")) {
      const xmlPath = path.join(outputDir, item.name);
      const file = await fs.readdir(xmlPath, { withFileTypes: true });

      if (file.length === 1) {
        const fileName = file[0].name;
        await fs.rename(
          path.join(xmlPath, fileName),
          path.join(temp, fileName),
        );
      }
    }

    if (item.name.includes("Processo")) {
      const procPath = path.join(outputDir, item.name);
      await fs.rename(procPath, path.join(temp, "Processo.pdf"));
    }
  }
  console.log("Padroniza processo:", temp)
  return temp;
};
