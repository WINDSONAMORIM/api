import { AppError } from "../../utils/appError.js";
import { RealizadoRepository } from "./realizado.repository.js";
import { ParamsAnual, ParamsMensal } from "../../schemas/paramsShema.js";
import { realizadoSchemaTable } from "./realizado.schema.js";
import { RelatorioWebsaassExcelRow } from "../../types/rowTableWebsaass.js";

export class RealizadoService {
  constructor(private repository: RealizadoRepository) {}

  async getTotalRealizado(params: ParamsAnual) {
    const result = await this.repository.getTotalRealizado(params);
    if (!result) {
      throw new AppError("Nenhum valor realizado encontrado", 404);
    }
    return result;
  }

  async getRealizadoMensal(params: ParamsMensal) {
    const result = await this.repository.getRealizadoMensal(params);
    if (!result) {
      throw new AppError("Total mesnal não encontrado", 404);
    }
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

  async importRealizado(data:RelatorioWebsaassExcelRow[]){
    const realizado = this.mapperRealizado(data)
    return await this.repository.insertIntoRealizado(realizado)
  }
}
