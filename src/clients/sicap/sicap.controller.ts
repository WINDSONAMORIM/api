import { SicapService } from "./sicap.service.js";
import { ParamsLoginSicap, ParamsRelatorioDespesaRubricaSicap } from "./schemas/index.js";
import { ParamsRelatorioDespesa } from "./sicap.schema.js";

export class SicapController {
  constructor(private service: SicapService) {}

  async login(params: ParamsLoginSicap) {
    const result = await this.service.login(params);
    return result;
  }

  async documentosFinanceiros(params: ParamsRelatorioDespesa, token: string) {
    try {
      const result = await this.service.relatorioDespesaPorGrupo(params, token);
      return result;
    } catch (error) {
      throw error;
    }
  }

  async documentosFinanceirosRubrica(
    params: ParamsRelatorioDespesaRubricaSicap,
    token: string,
  ) {
    try {
      const result = await this.service.relatorioDespesasPorNotas(
        params,
        token,
      );
      return result;
    } catch (error) {
      throw error;
    }
  }

  async getDespesasSicap() {
    try {
      const result = await this.service.getDespesasSicap();
      return result;
    } catch (error) {
      throw error;
    }
  }

  async getIdDespesasSicap(params: any) {
    try {
      const result = await this.service.getIdDespesaSicap(params);
      return result;
    } catch (error) {
      throw error;
    }
  }
}