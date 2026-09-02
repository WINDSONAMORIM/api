import { AppError } from "../../utils/appError.js";
import { ParammsLogin } from "./sicap.schema.js";

interface LoginResponse {
  Token: string;
}

export class SicapService {
  private baseUrl: string;

  constructor() {
    const baseUrl = process.env.BASE_URL_SICAP;

    if (!baseUrl) {
      throw new Error("BASE_URL environment variable is not set");
    }

    this.baseUrl = baseUrl;
  }

  async login(credentials: ParammsLogin): Promise<LoginResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/v1/Autenticacao/Login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        throw new AppError("Erro ao realizar login", 401);
      }

      const result = await response.json();

      const Token = result.Token;

      return { Token };
    } catch (error) {
      throw error;
    }
  }

  async documentosFinanceiros(token: string): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/v1/DocumentoFinanceiro`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new AppError("Erro ao buscar documentos financeiros", 404);
      }

      const data = await response.json();
      const result = data.filter((item: any) => item.DataPagamento >= "2026-01-01");
      const unidadeAgregada = result.map((item) => item.UnidadesAgregadas);
      console.log(
        unidadeAgregada.forEach((item) => {
          console.log(item.map((unidade) => unidade.TipoDespesa));
        })
      );
      return result;
    } catch (error) {
      throw error;
    }
  }
}