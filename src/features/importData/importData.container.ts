import { RealizadoQuery } from "../realizado/realizado.query.js";
import { RealizadoRepository } from "../realizado/realizado.repository.js";
import { RealizadoService } from "../realizado/realizado.service.js";
import { ImportDataController } from "./importData.controller.js";
import { ImportDataService } from "./importData.service.js";

const realizadoQuery = new RealizadoQuery();
const realizadoRepository = new RealizadoRepository(realizadoQuery);
const realizadoService = new RealizadoService(realizadoRepository);
const importDataService = new ImportDataService(realizadoService);
const importDataController = new ImportDataController(importDataService);

export {importDataController};