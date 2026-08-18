import { ImportDataService } from "./importData.service.js";

export class ImportDataController {
  constructor(private importDataService: ImportDataService) {}

  async importData(file: Buffer) {
    const result = await this.importDataService.importDataService(file);
    return result;
  }
}