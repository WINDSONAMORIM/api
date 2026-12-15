import {
  ParamsAnual,
  ParamsAnualGrupo,
  ParamsAnualSubGrupo,
  ParamsMensal,
  ParamsMensalGrupo,
  ParamsMensalSubGrupo,
} from "../../schemas/input.schemas.js";
import { AnalyticsService } from "./analytics.service.js";

export class AnalyticsController {
  constructor(private service: AnalyticsService) {}

  async getTopAnualExcedeOrcado(params: ParamsAnual) {
    const result = await this.service.getTopAnualExcedeOrcado(params);
    return result;
  }

  async getTopMensalExcedeOrcado(params: ParamsMensal) {
    const result = await this.service.getTopMensalExcedeOrcado(params);
    return result;
  }

  async getTopAnualSubgrupoExcedeOrcado(params: ParamsAnualGrupo) {

    const result = await this.service.getTopAnualSubgrupoExcedeOrcado(params);
    return result;
  }

  async getTopMensalSubgrupoExcedeOrcado(params: ParamsMensalGrupo) {
    try {
      const result =
        await this.service.getTopMensalSubgrupoExcedeOrcado(params);
      return result;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async getTopAnualRubricaExcedeOrcado(params: ParamsAnualSubGrupo) {
    const result = await this.service.getTopAnualRubricaExcedeOrcado(params);
    return result;
  }

  async getTopMensalRubricaExcedeOrcado(params: ParamsMensalSubGrupo) {
    const result = await this.service.getTopMensalRubricaExcedeOrcado(params);
    return result;
  }

  async getVariacaoOrcadoRealizado() {
    const variacao = await this.service.getVariacaoOrcadoRealizado();
    return variacao;
  }

  async getExecucaoOrcadoRealizado() {
    const execucao = await this.service.getExecucaoOrcadoRealizado();
    return execucao;
  }
}
