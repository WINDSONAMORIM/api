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
}