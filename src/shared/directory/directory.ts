import * as fs from "fs/promises";
import * as path from "path";

export const verifiArchives = async (outputDir: string): Promise<boolean> => {
  const arquivos = await fs.readdir(outputDir, { withFileTypes: true });
  for (const arquivo of arquivos) {
    if (arquivo.isDirectory()) {
      if(await verifiArchives(path.join(outputDir, arquivo.name))) {
      return true;
      }
    }

    if (arquivo.isFile() && arquivo.name.toLowerCase().endsWith(".xml")) {
      return true;
    }
    }
    return false;
}
