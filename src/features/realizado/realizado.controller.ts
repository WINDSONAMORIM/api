import { ParamsAnual, ParamsMensal } from "../../schemas/input.schemas.js";
import { RealizadoService } from "./realizado.service.js";

export class RealizadoController {
  constructor(private service: RealizadoService) {}

  async getTotalRealizadoAnual(params: ParamsAnual) {
    const result = await this.service.getTotalRealizadoAnual(params);
    return result;
  }

  async getTotalRealizadoMensal(params: ParamsMensal) {
    const result = await this.service.getTotalRealizadoMensal(params);
    return result;
  }

  async getHistoryGrupo(){
    const result = await this.service.getHistoryGrupo();
    return result;
  }
}
