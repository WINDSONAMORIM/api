import { ParamsAnual, ParamsAnualGrupo, ParamsAnualSubGrupo, ParamsGrupo, ParamsSubGrupo } from "../../schemas/input.schemas.js";
import { TendenciaService } from "./tendencia.service.js";

export class TendenciaController {
  constructor(private service: TendenciaService) {}

  async getBudgetEvolution(params: ParamsAnual) {
    console.log("Controller");
    const result = await this.service.getBudgetEvolution(params);
    return result;
  }
  async getTendenciaMensalPorGrupo(params: ParamsAnualGrupo) {
    const result = await this.service.getTendenciaMensalPorGrupo(params);
    return result;
  }

  async getTendenciaMensalPorSubGrupo(params: ParamsAnualSubGrupo) {
    const result = await this.service.getTendenciaMensalPorSubgrupo(params);
    return result;
  }
}
