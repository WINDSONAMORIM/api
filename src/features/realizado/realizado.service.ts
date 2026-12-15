import { AppError } from "../../utils/appError.js";
import { RealizadoRepository } from "./realizado.repository.js";
import {
  ParamsAnual,
  ParamsAnualGrupo,
  ParamsAnualSubGrupo,
  ParamsMensal,
  ParamsMensalGrupo,
  ParamsMensalSubGrupo,
} from "../../schemas/input.schemas.js";
import { realizadoSchemaTable } from "./realizado.schema.js";
import { RelatorioWebsaassExcelRow } from "../../types/rowTableWebsaass.js";

export class RealizadoService {
  constructor(private repository: RealizadoRepository) {}

  async getTotalRealizadoAnual(params: ParamsAnual) {
    const result = await this.repository.getTotalRealizadoAnual(params);
    if (!result) {
      throw new AppError("Nenhum valor realizado encontrado", 404);
    }
    return result;
  }

  async getTotalRealizadoAnualPorGrupo(params: ParamsAnual) {
    const result = await this.repository.getTotalRealizadoAnualPorGrupo(params);
    if (!result || result.length === 0) {
      throw new AppError("Nenhum valor realizado encontrado por grupo", 404);
    }
    return result;
  }

  async getTotalRealizadoAnualPorSubGrupo(params: ParamsAnualGrupo) {
    const result =
      await this.repository.getTotalRealizadoAnualPorSubGrupo(params);
    if (!result || result.length === 0) {
      throw new AppError("Nenhum valor realizado encontrado por subgrupo", 404);
    }
    return result;
  }

  async getTotalRealizadoAnualPorRubrica(params: ParamsAnualSubGrupo) {
    const result =
      await this.repository.getTotalRealizadoAnualPorRubrica(params);
    if (!result || result.length === 0) {
      throw new AppError("Nenhum valor realizado encontrado por rubrica", 404);
    }
    return result;
  }

  async getTotalRealizadoMensal(params: ParamsMensal) {
    const result = await this.repository.getTotalRealizadoMensal(params);
    if (!result) {
      throw new AppError("Total mensal não encontrado", 404);
    }
    return result;
  }

  async getTotalRealizadoMensalPorGrupo(params: ParamsMensal) {
    const result = await this.repository.getTotalRealizadoMensalPorGrupo(params);
    if (!result || result.length === 0) {
      throw new AppError("Nenhum valor realizado encontrado por grupo", 404);
    }
    return result;
  }

  async getTotalRealizadoMensalPorSubGrupo(params: ParamsMensalGrupo) {
    const result =
      await this.repository.getTotalRealizadoMensalPorSubGrupo(params);
    if (!result || result.length === 0) {
      throw new AppError("Nenhum valor realizado encontrado por subgrupo", 404);
    }
    return result;
  }

  async getTotalRealizadoMensalPorRubrica(params: ParamsMensalSubGrupo) {
    const result =
      await this.repository.getTotalRealizadoMensalPorRubrica(params);
    if (!result || result.length === 0) {
      throw new AppError("Nenhum valor realizado encontrado por rubrica", 404);
    }
    return result;
  }

  async getHistoryGrupo(){
    const result = this.repository.getHistoryGrupo()
    return result;
  }

  mapperRealizado(data: RelatorioWebsaassExcelRow[]): realizadoSchemaTable[] {
    return data.map((d) => {
      const pagamento = new Date(d.PAGAMENTO);
      const ano = pagamento.getFullYear();
      const mes = pagamento.getMonth() + 1;
      const id_data = ano * 100 + mes;
      const valor = Number(d.VALOR_LIQUIDO_PARCELA);
      return {
        cnpj: d["CNPJ DO FORNECEDOR"],
        id_rubrica: d.CODIGO_TIPO_DE_DESPESA,
        valor,
        data_pagamento: pagamento,
        ano,
        mes,
        id_data,
      };
    });
  }

  async importRealizado(data: RelatorioWebsaassExcelRow[]) {
    const realizado = this.mapperRealizado(data);
    return await this.repository.insertIntoRealizado(realizado);
  }
}
