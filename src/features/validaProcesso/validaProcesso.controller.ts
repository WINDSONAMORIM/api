import { ValidaProcessoSchema, ValidaProcessoService } from "./validaProcesso.service.js";

export class ValidaProcessoController {
  constructor(private service: ValidaProcessoService) {}

  async validaProcesso(processo: string): Promise<ValidaProcessoSchema> {
    return await this.service.validaProcesso(processo);
  }
}