import { pool } from "../../lib/db.js";
import {
  ParamsAnual,
  ParamsAnualGrupo,
  ParamsAnualSubGrupo,
  ParamsMensal,
  ParamsMensalGrupo,
  ParamsMensalSubGrupo,
} from "../../schemas/input.schemas.js";
import { topAnualExcedeOrcado } from "./queries/getTopAnualExcedeOrcado.js";
import { topAnualRubricaExecedeOrcado } from "./queries/getTopAnualRubricaExecedeOrcado.js";
import { topAnualSubgrupoExcedeOrcado } from "./queries/getTopAnualSubgrupoExcedeOrcado.js";
import { topMensalExcedeOrcado } from "./queries/getTopMensalExcedeOrcado.js";
import { topMensalRubricaExecedeOrcado } from "./queries/getTopMensalRubricaExcedeOrcado.js";
import { topMensalSubgrupoExcedeOrcado } from "./queries/getTopMensalSubgrupoExcedeOrcado.js";

export class AnalyticsRepository {
  async getTopAnualExcedeOrcado(params: ParamsAnual) {
    return topAnualExcedeOrcado(params);
  }

  async getTopMensalExcedeOrcado(params: ParamsMensal) {
    return topMensalExcedeOrcado(params);
  }

  async getTopAnualSubrupoExcedeOrcado(params: ParamsAnualGrupo) {
    try {
      const response = await topAnualSubgrupoExcedeOrcado(params);
      return response;
    } catch (error) {
      console.log(error);
    }
  }

  async getTopMensalSubgrupoExcedeOrcado(params: ParamsMensalGrupo) {
    return topMensalSubgrupoExcedeOrcado(params);
  }

  async getTopAnualRubricaExcedeOrcado(params: ParamsAnualSubGrupo) {
    try {
      const response = await topAnualRubricaExecedeOrcado(params);
      return response;
    } catch (error) {
      console.log(error);
    }
  }

  async getTopMensalRubricaExcedeOrcado(params: ParamsMensalSubGrupo) {
    return topMensalRubricaExecedeOrcado(params);
  }

  async getVariacaoOrcadoRealizado() {
    const result = await pool.query(`
      select
        coalesce ((select sum(valor) from fato_orcado),0)-
        coalesce ((select sum(valor) from fato_realizado),0)
        as variacao
    `);
    return Number(result.rows[0].variacao) || 0;
  }

  async getExecucaoOrcadoRealizado() {
    const result = await pool.query(`
      select
        (select sum(valor) from fato_realizado) as total_realizado)/
        (select sum(valor) from fato_orcado) as total_orcado)
        as execucao
    `);
    return result.rows[0].execucao;
  }
}
