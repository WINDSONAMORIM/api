import { MyfluxController } from "../../clients/myFlux/myFlux.controller.js";
import { MyFluxService } from "../../clients/myFlux/myFlux.service.js";

import { padronizaProcesso } from "../../processing/padronizaProcesso.js";
import { eventDowloader } from "../../shared/sse/sse.service.js";
import { xlxsParseJson } from "../../shared/xlsx/xlsx.service.js";
import { ZipService } from "../../shared/zip/zip.service.js";
import { ValidaProcessoSchema, ValidaProcessoService } from "../validaProcesso/validaProcesso.service.js";
import { Processo, Table } from "./dowloadProcess.types.js";

const service = new MyFluxService();
const controller = new MyfluxController(service);
interface dowloaderProcessResponse {
  data: Buffer;
  validaProcesso: ValidaProcessoSchema[];
}

const validaProcessoService = new ValidaProcessoService();

export class DownloadProcessService {
  constructor() { }

  async fillOutWorksheet(file: Buffer): Promise<Table> {
    const result = await xlxsParseJson<Processo>(file);
    return result;
  }

  async downloaderProcesses(processo: Processo, token: string,): Promise<string> {
    console.log("Service downloaderProcesses");
    const processos: string[] = [];
    const zipService = new ZipService();
    try {
      console.log("For: ", processo.Id)
      try {
        eventDowloader(processo.Id, "pendente");
        
        const result = await controller.downloaderProcess(
          Number(processo.Id),
          token,
        );
        const title = await controller.getTitle(
          { id: Number(processo.Id) },
          token,
        );

        eventDowloader(processo.Id,"baixando");

        const valida = await validaProcessoService.validaProcesso(
          result.processoZipPdf,
        );
        console.log("valida: ", valida)
        eventDowloader(processo.Id, undefined, valida.validaPedido, valida.validaValor);

        const padrao = await padronizaProcesso(
          processo.Seq,
          title.titulo,
          result.processoZipPdf,
          processo.Id,
        );

        console.log("Dowload Processo padrao", padrao)
        processos.push(padrao);
        eventDowloader(processo.Id,"concluido",valida.validaPedido,valida.validaValor);

      } catch (error) {
        console.error(
          `Erro no processo ${processo.Id}:`,
          error
        );
        eventDowloader(processo.Id, "erro");
      }
      const zipPath = await zipService.zipProcesso(processos);
      console.log("Download Service:",zipPath)
      console.log("Download Service length:",zipPath.length)

      if (!zipPath || zipPath.length < 69) {
        eventDowloader(processo.Id, "erro");
        console.log("ZIP gerado está vazio.");
      }
      eventDowloader(processo.Id, "concluido");
      // eventDowloader(processo.Id, undefined, valida.validaPedido, valida.validaValor);

      return zipPath;
    } catch (error) {
      console.error("Erro ao baixar processos:", error);
      throw error;
    }
  }
}
