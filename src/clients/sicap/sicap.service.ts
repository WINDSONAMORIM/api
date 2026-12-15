import { AppError } from "../../utils/appError.js";
import {
  ParamsLoginSicap,
  ParamsRelatorioDespesaGrupoSicap,
  ParamsRelatorioDespesaRubricaSicap,
  ParamsRelatorioDespesaSicap,
  responseSicapDespesa,
  responseSicapGrupo,
  responseSicapLogin,
  responseSicapNota,
  responseSicapRubrica,
  responseSicapSubgrupo,
} from "./schemas/index.js";
import { ParamsRelatorioDespesaSubGrupo } from "./sicap.schema.js";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type FetchSicapParams<TRequest = unknown> = {
  method: HttpMethod;
  path: string;
  data?: TRequest;
  token?: string;
};
export class SicapService {
  private baseUrl: string;
  private readonly pareceriaId = Number(process.env.SICAP_PARCERIA_ID);
  private readonly natureza = process.env.SICAP_NATUREZA;

  constructor() {
    const baseUrl = process.env.BASE_URL_SICAP;
    if (!baseUrl) {
      throw new Error("BASE_URL environment variable is not set");
    }
    this.baseUrl = baseUrl;
  }

  private getRelatorioParams(
    params: Pick<ParamsRelatorioDespesaSicap, "DataInicio" | "DataFim">,
  ) {
    return {
      ParceriaId: this.pareceriaId,
      Natureza: this.natureza,
      ...params,
    };
  }

  async login(credentials: ParamsLoginSicap): Promise<responseSicapLogin> {
    try {
      const data = await this.fetchSicap<responseSicapLogin, ParamsLoginSicap>({
        method: "POST",
        path: "/v1/Autenticacao/Login",
        data: credentials,
      });
      return data;
    } catch (error) {
      throw error;
    }
  }

  async relatorioDespesaPorGrupo(
    params: ParamsRelatorioDespesaSicap,
    token: string,
  ): Promise<responseSicapGrupo[]> {
    try {
      const result = await this.fetchSicap<responseSicapDespesa[]>({
        method: "POST",
        path: "/v1/Relatorio/RelatorioDespesa",
        data: this.getRelatorioParams(params),
        token,
      });
      const data = Object.values(
        result.reduce<Record<string, responseSicapGrupo>>((acc, item) => {
          const mappingSicapToWebsass = this.mappingSicapToWebsaass(item);
          const id_grupo = mappingSicapToWebsass.CodigoTipoDespesa.slice(0, 2);
          if (!acc[id_grupo]) {
            acc[id_grupo] = {
              id_grupo,
              valor: 0,
            };
          }
          acc[id_grupo].valor += item.Valor ?? 0;
          return acc;
        }, {}),
      );
      return data;
    } catch (error) {
      throw error;
    }
  }

  async relatorioDespesaPorSubGrupo(
    params: ParamsRelatorioDespesaGrupoSicap,
    token: string,
  ): Promise<responseSicapSubgrupo[]> {
    try {
      const result = await this.fetchSicap<responseSicapDespesa[]>({
        method: "POST",
        path: "/v1/Relatorio/RelatorioDespesa",
        data: this.getRelatorioParams(params),
        token,
      });
      const subgrupos = Object.values(
        result.reduce<Record<string, responseSicapSubgrupo>>((acc, item) => {
          const mappingSicapToWebsass = this.mappingSicapToWebsaass(item);
          const id_grupo = mappingSicapToWebsass.CodigoTipoDespesa.slice(0, 2);
          const id_subgrupo = mappingSicapToWebsass.CodigoTipoDespesa.slice(
            0,
            5,
          );
          if (!acc[id_subgrupo]) {
            acc[id_subgrupo] = {
              id_grupo,
              id_subgrupo,
              valor: 0,
            };
          }
          acc[id_subgrupo].valor += item.Valor;
          return acc;
        }, {}),
      );
      const data = subgrupos.filter((g) => g.id_grupo === params.id_grupo);
      return data;
    } catch (error) {
      throw error;
    }
  }

  async relatorioDespesaPorRubrica(
    params: ParamsRelatorioDespesaSubGrupo,
    token: string,
  ): Promise<responseSicapRubrica[]> {
    try {
      const result = await this.fetchSicap<responseSicapDespesa[]>({
        method: "POST",
        path: "/v1/Relatorio/RelatorioDespesa",
        data: this.getRelatorioParams(params),
        token,
      });
      const rubricas = Object.values(
        result.reduce<Record<string, responseSicapRubrica>>((acc, item) => {
          const rubrica = this.mappingSicapToWebsaass(item);
          const id_rubrica = rubrica.CodigoTipoDespesa;
          const id_grupo = id_rubrica.slice(0, 2);
          const id_subgrupo = id_rubrica.slice(0, 5);

          if (!acc[id_rubrica]) {
            acc[id_rubrica] = {
              id_grupo,
              id_subgrupo,
              id_rubrica,
              valor: 0,
            };
          }
          acc[id_rubrica].valor += item.Valor;
          return acc;
        }, {}),
      );
      const data = rubricas.filter(
        (sb) => sb.id_subgrupo === params.IdSubgrupo,
      );

      return data;
    } catch (error) {
      throw error;
    }
  }

  async relatorioDespesasPorNotas(params: ParamsRelatorioDespesaRubricaSicap,token: string): Promise<responseSicapNota[]> {
    console.log("Service");
    console.log(params)
    const hoje = new Date();
    const dateStart = params.mes
    ? new Date(params.ano, params.mes - 1, 1, 0, 0, 0, 0)
    : new Date(params.ano, 0, 1, 0, 0, 0, 0);

    const dateEnd = params.mes
    ? new Date(params.ano, params.mes, 0, 23, 59, 59, 999)
    : hoje;
    try {
      const result = await this.fetchSicap<responseSicapDespesa[]>({
        method: "POST",
        path: "/v1/Relatorio/RelatorioDespesa",
        data: this.getRelatorioParams({
          DataInicio: dateStart.toISOString(),
          // DataInicio: dateStart,
          DataFim: dateEnd.toISOString(),
          // DataFim: dateEnd,
        }),
        token,
      });
      // console.log(result)
      const notas: responseSicapNota[] = result
        .map((rubrica) => this.mappingSicapToWebsaass(rubrica))
        .filter((nota) => nota.CodigoTipoDespesa === params.id_rubrica)
        .map((nota) => ({
          Id: nota.Id ?? 0,
          NFDoc: nota.NFDoc ?? "",
          Fornecedor: nota.Fornecedor ?? "",
          Valor: nota.Valor,
        }));

      // Mensal → retorna cada nota normalmente
      if (params.mes) {
        return notas;
      }

      // Anual → agrupa por fornecedor
      const notasAgrupadas = Object.values(
        notas.reduce<Record<string, responseSicapNota>>((acc, nota) => {
          const fornecedor = nota.Fornecedor;

          if (!acc[fornecedor]) {
            acc[fornecedor] = {
              ...nota,
              NFDoc: "Acc",
              Valor: 0,
            };
          }

          acc[fornecedor].Valor += nota.Valor;

          return acc;
        }, {}),
      );

      return notasAgrupadas;
    } catch (error) {
      throw error;
    }
  }

  async getDespesasSicap() {
    try {
      const token =
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6IndpbmRzb24ubWFyYW5hIiwibmFtZWlkIjoiNDA2Iiwicm9sZSI6IkFzc2lzdGVudGUgYWRtaW5pc3RyYXRpdm8iLCJVc3VhcmlvSWQiOiI0MDYiLCJOb21lQ29tcGxldG8iOiJXaW5kc29uIEFtb3JpbiBNYXJhbmEiLCJHcnVwb1VzdWFyaW9JZCI6IjI0IiwiQWRtaW5pc3RyYWRvckluZnJhIjoiTiIsIlN1cGVyVXN1YXJpbyI6Ik4iLCJBbmFsaXN0YSI6Ik4iLCJQYXJjZXJpYXNEb1VzdWFyaW8iOiI0MyIsIkV4cGlyZXMiOiIwOS8wNy8yMDI2IDIzOjUwOjMyIiwibmJmIjoxNzg4Nzk2MjMyLCJleHAiOjE3ODg4MjUwMzIsImlhdCI6MTc4ODc5NjIzMn0.WmeerkP7yVf-_Zy8O2W6LxFxGaHhn7rx6ye1V5Uhzbg";
      const response = await fetch(
        `${this.baseUrl}/v1/DocumentoFinanceiro/ObterPaginado/0/10/43/1157/0/0/0/0/0/0/0/0/0/0001-01-01/0001-01-01/0001-01-01/false/0/0/0/0/73/?pesquisa=_nf_`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );
      if (!response.ok) {
        throw new AppError("Erro ao buscar documentos financeiros", 404);
      }

      const data = await response.json();
    } catch (error) {
      throw error;
    }
  }

  async getIdDespesaSicap(despesa: any) {
    const token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6IndpbmRzb24ubWFyYW5hIiwibmFtZWlkIjoiNDA2Iiwicm9sZSI6IkFzc2lzdGVudGUgYWRtaW5pc3RyYXRpdm8iLCJVc3VhcmlvSWQiOiI0MDYiLCJOb21lQ29tcGxldG8iOiJXaW5kc29uIEFtb3JpbiBNYXJhbmEiLCJHcnVwb1VzdWFyaW9JZCI6IjI0IiwiQWRtaW5pc3RyYWRvckluZnJhIjoiTiIsIlN1cGVyVXN1YXJpbyI6Ik4iLCJBbmFsaXN0YSI6Ik4iLCJQYXJjZXJpYXNEb1VzdWFyaW8iOiI0MyIsIkV4cGlyZXMiOiIwOS8wOC8yMDI2IDAxOjIzOjUzIiwibmJmIjoxNzg4ODAxODMzLCJleHAiOjE3ODg4MzA2MzMsImlhdCI6MTc4ODgwMTgzM30.7EueF1yZX0kk7dmyaAJkuOi5RGqAfyKCOXcguOG0dbo";
    try {
      const response = await fetch(
        `${this.baseUrl}/v1/TipoDespesa/ObterPaginado/${despesa}/0/10`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );
      if (!response.ok) {
        throw new AppError("Erro ao buscar documentos financeiros", 404);
      }
      const data = await response.json();
      return data[0].Id;
    } catch (err) {
      throw err;
    }
  }

  private async fetchSicap<TResponse, TRequest = unknown>({
    method,
    path,
    data,
    token,
  }: FetchSicapParams<TRequest>): Promise<TResponse> {
    const url = `${this.baseUrl}${path}`;

    const headers: Record<string, string> = {
      Accept: "application/json",
      "Content-Type": "application/json",
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    const response = await fetch(url, {
      method,
      headers,
      body: data === undefined ? undefined : JSON.stringify(data),
    });

    const responseText = await response.text();

    let responseBody: unknown = responseText;
    responseBody = responseText ? JSON.parse(responseText) : null;

    if (!response.ok) {
      throw new AppError(
        `Erro ao realizar requisição no Sicap: ${response.status}, ${response.statusText}`,
        response.status,
      );
    }
    return responseBody as TResponse;
  }

  private mappingSicapToWebsaass(
    params: responseSicapDespesa,
  ): responseSicapDespesa {
    const mapping: Record<string, string> = {
      "01.04.01": "01.03.01",
      "01.04.02": "01.03.02",
      "01.04.03": "01.03.01",
      "01.04.05": "01.03.04",
      "01.07.01": "01.02.01",
      "01.07.02": "01.02.02",
      "01.07.05": "01.02.06",
      "01.07.99": "01.02.99",
      "01.08.06": "09.02.01",
      "03.01.05": "02.01.02",
      "03.01.06": "02.02.01",
      "04.04.05": "01.03.01",
    };
    return {
      ...params,
      CodigoTipoDespesa:
        mapping[params.CodigoTipoDespesa] ?? params.CodigoTipoDespesa,
    };
  }
}
