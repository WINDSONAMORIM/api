import { AppError } from "../../utils/appError.js";
import { OrcadoRepository } from "./orcado.repository.js";
import {
  ParamsAnual,
  ParamsAnualGrupo,
  ParamsAnualSubGrupo,
  ParamsMensal,
  ParamsMensalGrupo,
  ParamsMensalSubGrupo,
} from "../../schemas/input.schemas.js";

export class OrcadoService {
  constructor(private repository: OrcadoRepository) {}

  async getTotalOrcadoAnual(params: ParamsAnual) {
    const result = await this.repository.getTotalOrcadoAnual(params);
    if (!result) {
      throw new AppError("Nenhum orçamento encontrado", 404);
    }
    return result;
  }

  async getTotalOrcadoAnualPorGrupo(params: ParamsAnual) {
    const result = await this.repository.getTotalOrcadoAnualPorGrupo(params);
    if (!result || result.length === 0) {
      throw new AppError("Nenhum orçamento encontrado por grupo", 404);
    }
    return result;
  }

  async getTotalOrcadoAnualPorSubGrupo(params: ParamsAnualGrupo) {
    const result = await this.repository.getTotalOrcadoAnualPorSubGrupo(params);
    if (!result || result.length === 0) {
      throw new AppError("Nenhum orçamento encontrado por subgrupo", 404);
    }
    return result;
  }

  async getTotalOrcadoAnualPorRubrica(params: ParamsAnualSubGrupo) {
    const result = await this.repository.getTotalOrcadoAnualPorRubrica(params);
    // if (!result || result.length === 0) {
    //   throw new AppError("Nenhum orçamento encontrado por subgrupo", 404);
    // }
    return result;
  }

  async getTotalOrcadoMensal(params: ParamsMensal) {
    const result = await this.repository.getTotalOrcadoMensal(params);
    if (!result) {
      throw new AppError("Total mensal não encontrado", 404);
    }
    return result;
  }

  async getTotalOrcadoMensalPorGrupo(params: ParamsMensal) {
    const result = await this.repository.getTotalOrcadoMensalPorGrupo(params);
    if (!result || result.length === 0) {
      throw new AppError("Nenhum orçamento encontrado por grupo", 404);
    }
    return result;
  }

  async getTotalOrcadoMensalPorSubGrupo(params: ParamsMensalGrupo) {
    const result =
      await this.repository.getTotalOrcadoMensalPorSubGrupo(params);
    if (!result || result.length === 0) {
      throw new AppError("Nenhum orçamento encontrado por subgrupo", 404);
    }
    return result;
  }

  async getTotalOrcadoMensalPorRubrica(params: ParamsMensalSubGrupo) {
    const result = await this.repository.getTotalOrcadoMensalPorRubrica(params);
    if (!result || result.length === 0) {
      throw new AppError("Nenhum orçamento encontrado por subgrupo", 404);
    }
    return result;
  }
}
