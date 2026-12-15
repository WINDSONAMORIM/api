import os from "node:os";
import path from "node:path";
import fs from "node:fs/promises";

import AdmZip from "adm-zip";
export class ZipService {
  constructor() {}

  async extractZip(file: Buffer): Promise<string> {
    const outputDir = await fs.mkdtemp(path.join(os.tmpdir(), "temp-"));

    const zip = new AdmZip(file);
    zip.extractAllTo(outputDir, true);

    return outputDir;
  }

  async zipProcesso(processos: string[]): Promise<string> {
    const zip = new AdmZip();

    for (const processo of processos) {
      const nomepasta = path.basename(processo);
      zip.addLocalFolder(processo, nomepasta);
    }

    const zipPath = path.join(os.tmpdir(), `processos-${Date.now()}.zip`);
    zip.writeZip(zipPath);

    for (const processo of processos) {
      await fs.rm(processo, { recursive: true, force: true });
    }
    return zipPath;
  }
}
