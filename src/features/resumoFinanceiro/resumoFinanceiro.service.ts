import { responseSicapGrupo, responseSicapRubrica, responseSicapSubgrupo } from "../../clients/sicap/schemas/response.schema.js";
import {
  SicapService,
} from "../../clients/sicap/sicap.service.js";
import {
  ParamsAnual,
  ParamsAnualGrupo,
  ParamsAnualSubGrupo,
  ParamsMensal,
  ParamsMensalGrupo,
  ParamsMensalSubGrupo,
} from "../../schemas/input.schemas.js";
import { AppError } from "../../utils/appError.js";
import { OrcadoService } from "../orcado/orcado.service.js";
import { RealizadoService } from "../realizado/realizado.service.js";
import { ResumoPorGrupo, ResumoPorSubGrupo } from "./resumoFinanceiro.schema.js";

export class FinanceiroService {
  constructor(
    private sicapService: SicapService,
    private realizadoService: RealizadoService,
    private orcadoService: OrcadoService,
  ) {}

  async getResumoAnualPorGrupo(
    params: ParamsAnual,
    token?: string,
  ): Promise<ResumoPorGrupo[]> {
    const today = new Date().toISOString();
    try {
      const realizado =
        await this.realizadoService.getTotalRealizadoAnualPorGrupo(params);
      const orcado =
        await this.orcadoService.getTotalOrcadoAnualPorGrupo(params);

      let sicap: responseSicapGrupo[] = [];
      if (token) {
        sicap = await this.sicapService.relatorioDespesaPorGrupo(
          {
            DataInicio: `${params.ano}-01-01T22:32:13.324Z`,
            DataFim: today,
          },
          token,
        );
      }

      if (!realizado || !orcado) {
        throw new AppError("Erro ao obter dados financeiros");
      }

      return realizado.map((realizadoItem) => {
        const orcadoItem = orcado.find(
          (item) => item.id_grupo === realizadoItem.id_grupo,
        );

        const sicapItem = token
          ? sicap.find((item) => item.id_grupo === realizadoItem.id_grupo)
          : undefined;

        return {
          id_grupo: realizadoItem.id_grupo,
          descricao: realizadoItem?.descricao ?? "Sem descrição",
          orcado: orcadoItem ? orcadoItem.orcado : 0,
          realizadoWebsass: realizadoItem ? realizadoItem.realizado : 0,
          realizadoSicap: sicapItem ? sicapItem.valor : null,
        };
      });
    } catch (error) {
      console.error("Erro em getResumoAnualPorGrupo:", error);

      if (error instanceof Error) {
        console.error("Mensagem:", error.message);
        console.error("Stack:", error.stack);
      }
      throw error;
    }
  }

  async getResumoAnualPorSubGrupo(params: ParamsAnualGrupo, token?: string): Promise<ResumoPorSubGrupo[]> {
    const today = new Date().toISOString();
    try {
      const realizado = await this.realizadoService.getTotalRealizadoAnualPorSubGrupo(params);
      const orcado = await this.orcadoService.getTotalOrcadoAnualPorSubGrupo(params);
      let sicap: responseSicapSubgrupo[] = [];
      if (token) {
        sicap = await this.sicapService.relatorioDespesaPorSubGrupo(
          {
            DataInicio: `${params.ano}-01-01T22:32:13.324Z`,
            DataFim: today,
            id_grupo: params.id_grupo,
          },
          token,
        );
      }

      if (!realizado || !orcado) {
        throw new AppError("Nenhum resumo anual encontrado por subgrupo");
      }

      return realizado.map((realizadoItem) => {
        const orcadoItem = orcado.find(
          (item) => item.id_subgrupo === realizadoItem.id_subgrupo,
        );
        

        const sicapItem = token
          ? sicap.find((item) => item.id_subgrupo === realizadoItem.id_subgrupo)
          : undefined;

        

        return {
          id_grupo: realizadoItem.id_grupo,
          id_subgrupo: realizadoItem.id_subgrupo,
          descricao: realizadoItem?.descricao ?? "Sem descrição",
          orcado: orcadoItem ? orcadoItem.orcado : 0,
          realizadoWebsass: realizadoItem ? realizadoItem.realizado : 0,
          realizadoSicap: sicapItem ? sicapItem.valor : null,
        };
      });
    } catch (error) {
      throw error;
    }
  }

  async getResumoAnualPorRubrica(params: ParamsAnualSubGrupo, token?: string) {
    const today = new Date().toISOString();
    try {
      const realizado = await this.realizadoService.getTotalRealizadoAnualPorRubrica(params);
      const orcado = await this.orcadoService.getTotalOrcadoAnualPorRubrica(params);
      let sicap: responseSicapRubrica[] = [];
      if (token) {
        sicap = await this.sicapService.relatorioDespesaPorRubrica(
          {
            DataInicio: `${params.ano}-01-01T22:32:13.324Z`,
            DataFim: today,
            IdGrupo: params.id_grupo,
            IdSubgrupo: params.id_subgrupo,
          },
          token,
        );
      }

      if (!realizado || !orcado) {
        throw new AppError("Nenhum resumo anual encontrado por subgrupo");
      }

      return realizado.map((realizadoItem) => {
        const orcadoItem = orcado.find(
          (item) => item.id_rubrica === realizadoItem.id_rubrica,
        );

        const sicapItem = token
        ? sicap.find((item) => item.id_rubrica === realizadoItem.id_rubrica):undefined;

        return {
          id_grupo: realizadoItem.id_grupo,
          id_subgrupo: realizadoItem.id_subgrupo,
          id_rubrica: realizadoItem.id_rubrica,
          descricao: realizadoItem?.descricao ?? "Sem descrição",
          orcado: orcadoItem ? orcadoItem.orcado : 0,
          realizadoWebsass: realizadoItem ? realizadoItem.realizado : 0,
          realizadoSicap: sicapItem ? sicapItem.valor : null,
        };
      });
    } catch (error) {
      throw error;
    }
  }

  async getResumoMensalPorGrupo(
    params: ParamsMensal,
    token?: string,
  ): Promise<ResumoPorGrupo[]> {
    const dateStart = new Date(params.ano, params.mes - 1, 1, 0, 0, 0, 0);
    const dateEnd = new Date(params.ano, params.mes, 0, 23, 59, 59, 999);
    let sicap: any[] = [{ id_grupo: "", realizadoSicap: 0 }];
    try {
      if (token) {
        sicap = await this.sicapService.relatorioDespesaPorGrupo(
          {
            DataInicio: dateStart.toISOString(),
            DataFim: dateEnd.toISOString(),
          },
          token,
        );
      }
      const realizado =
        await this.realizadoService.getTotalRealizadoMensalPorGrupo(params);
      const orcado =
        await this.orcadoService.getTotalOrcadoMensalPorGrupo(params);
      if (!realizado || !orcado) {
        throw new AppError("Nenhum resumo mensal encontrado por grupo");
      }
      return orcado.map((orcadoItem) => {
        const realizadoItem = realizado.find(
          (item) => item.id_grupo === orcadoItem.id_grupo,
        );

        const sicapItem = sicap.find(
          (item) => item.id_grupo === orcadoItem.id_grupo,
        );

        return {
          id_grupo: orcadoItem.id_grupo,
          descricao: orcadoItem?.descricao ?? "Sem descrição",
          orcado: orcadoItem.orcado,
          realizadoWebsass: realizadoItem ? realizadoItem.realizado : 0,
          realizadoSicap: sicapItem ? sicapItem.realizadoSicap : 0,
        };
      });
    } catch (error) {
      console.error("Erro em getResumoMensalPorGrupo:", error);
      if (error instanceof Error) {
        console.error("Mensagem:", error.message);
        console.error("Stack:", error.stack);
      }

      throw error;
    }
  }

  async getResumoMensalPorSubGrupo(params: ParamsMensalGrupo, token?: string) {
    const datestart = new Date(params.ano, params.mes - 1, 1, 0, 0, 0, 0);
    const dateEnd = new Date(params.ano, params.mes, 0, 23, 59, 59, 999);
    try {
      const realizado =
        await this.realizadoService.getTotalRealizadoMensalPorSubGrupo(params);
      const orcado =
        await this.orcadoService.getTotalOrcadoMensalPorSubGrupo(params);
      let sicap: any[] = [{ id_grupo: "", realizadoSicap: 0 }];
      if (token) {
        let sicap = await this.sicapService.relatorioDespesaPorSubGrupo(
          {
            DataInicio: datestart.toISOString(),
            DataFim: dateEnd.toISOString(),
            id_grupo: params.id_grupo,
          },
          token,
        );
      }

      if (!realizado || !orcado) {
        throw new AppError("Nenhum resumo mensal encontrado por subgrupo");
      }
      return orcado.map((orcadoItem) => {
        const realizadoItem = realizado.find(
          (item) => item.id_subgrupo === orcadoItem.id_subgrupo,
        );
        const sicapItem = sicap.find(
          (item) => item.id_grupo === orcadoItem.id_subgrupo,
        );

        return {
          id_grupo: orcadoItem.id_grupo,
          id_subgrupo: orcadoItem.id_subgrupo,
          descricao: orcadoItem?.descricao ?? "Sem descrição",
          orcado: orcadoItem.orcado,
          realizadoWebsass: realizadoItem ? realizadoItem.realizado : 0,
          realizadoSicap: sicapItem ? sicapItem.realizadoSicap : 0,
        };
      });
    } catch (error) {
      throw error;
    }
  }

  async getResumoMensalPorRubrica(
    params: ParamsMensalSubGrupo,
    token?: string,
  ) {
    const datestart = new Date(params.ano, params.mes - 1, 1, 0, 0, 0, 0);
    const dateEnd = new Date(params.ano, params.mes, 0, 23, 59, 59, 999);
    try {
      const realizado =
        await this.realizadoService.getTotalRealizadoMensalPorRubrica(params);
      const orcado =
        await this.orcadoService.getTotalOrcadoMensalPorRubrica(params);
      let sicap: any[] = [{ id_grupo: "", realizadoSicap: 0 }];
      if (token) {
        sicap = await this.sicapService.relatorioDespesaPorRubrica(
          {
            DataInicio: datestart.toISOString(),
            DataFim: dateEnd.toISOString(),
            IdGrupo: params.id_grupo,
            IdSubgrupo: params.id_subgrupo,
          },
          token,
        );
      }

      if (!realizado || !orcado) {
        throw new AppError("Nenhum resumo anual encontrado por subgrupo");
      }

      return orcado.map((orcadoItem) => {
        const realizadoItem = realizado.find(
          (item) => item.id_rubrica === orcadoItem.id_rubrica,
        );
        const sicapItem = sicap.find(
          (item) => item.id_grupo === orcadoItem.id_rubrica,
        );

        return {
          id_grupo: orcadoItem.id_grupo,
          id_subgrupo: orcadoItem.id_subgrupo,
          id_rubrica: orcadoItem.id_rubrica,
          descricao: orcadoItem.descricao ?? "Sem descrição",
          orcado: orcadoItem.orcado,
          realizadoWebsass: realizadoItem ? realizadoItem.realizado : 0,
          realizadoSicap: sicapItem ? sicapItem.realizadoSicap : 0,
        };
      });
    } catch (error) {
      throw error;
    }
  }
}
