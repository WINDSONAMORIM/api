import { FinanceiroService } from "./resumoFinanceiro.service.js";
import {
  ParamsAnual,
  ParamsAnualGrupo,
  ParamsAnualSubGrupo,
  ParamsMensal,
  ParamsMensalGrupo,
  ParamsMensalSubGrupo,
} from "../../schemas/input.schemas.js";

export class FinanceiroController {
  constructor(private service: FinanceiroService) {}

  async getResumoAnualPorGrupo(params: ParamsAnual, token?: string) {
    try {
      const result = await this.service.getResumoAnualPorGrupo(params, token);
      return result;
    } catch (error) {
      throw error;
    }
  }

  async getResumoAnualPorSubGrupo(params: ParamsAnualGrupo, token?: string) {
    const result = await this.service.getResumoAnualPorSubGrupo(params, token);
    return result;
  }

  async getResumoAnualPorRubrica(params: ParamsAnualSubGrupo, token?: string) {
    const result = await this.service.getResumoAnualPorRubrica(params, token);
    return result;
  }

  async getResumoMensalPorGrupo(params: ParamsMensal, token?: string) {
    try {
      const result = await this.service.getResumoMensalPorGrupo(params, token);
      return result;
    } catch (error) {
      throw error;
    }
  }

  async getResumoMensalPorSubGrupo(params: ParamsMensalGrupo, token?: string) {
    try {
      const result = await this.service.getResumoMensalPorSubGrupo(
        params,
        token,
      );
      return result;
    } catch (error) {
      throw error;
    }
  }

  async getResumoMensalPorRubrica(
    params: ParamsMensalSubGrupo,
    token?: string,
  ) {
    const result = await this.service.getResumoMensalPorRubrica(params, token);
    return result;
  }
}
