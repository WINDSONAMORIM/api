import { ParamsAnual, ParamsAnualGrupo, ParamsAnualSubGrupo, ParamsGrupo, ParamsSubGrupo } from "../../schemas/input.schemas.js";
import { AppError } from "../../utils/appError.js";
import { TendeciaRepository } from "./tendencia.repository.js";

export class TendenciaService {
  constructor(private repository: TendeciaRepository) {}

  async getBudgetEvolution(params: ParamsAnual) {
    console.log("service: ");
    const result = await this.repository.getBudgetEvolution(params);
    console.log("service: ", result);
    if (!result || result.length === 0) {
      throw new AppError("Nenhuma tendência mensal encontrada");
    }
    return result;
  }

  async getTendenciaMensalPorGrupo(params: ParamsAnualGrupo) {
    const result = await this.repository.getTendenciaMensalPorGrupo(params);
    if (!result || result.length === 0) {
      throw new AppError("Nenhuma tendência mensal encontrada por grupo");
    }
    return result;
  }

  async getTendenciaMensalPorSubgrupo(params: ParamsAnualSubGrupo) {
    const result = await this.repository.getTendenciaMensalPorSubGrupo(params);
    if (!result || result.length === 0) {
      throw new AppError("Nenhuma tendência mensal encontrada por Subgrupo");
    }
    return result;
  }
}
