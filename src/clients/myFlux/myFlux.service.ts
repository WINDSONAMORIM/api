import { stringParse } from "../../shared/string/string.service.js";
import { AppError } from "../../utils/appError.js";
import { ParammsLogin, ParamsGetTitle } from "./myFlux.schema.js";

interface LoginResponse {
  token: string;
}

interface TitleResposnse{
  titulo: string;
}

interface DownloaderProcessResponse{ 
  processoZipPdf: string;
}

// export class MyFluxRepository {
export class MyFluxService {
  private baseUrl: string;

  constructor() {
    const baseUrl = process.env.BASE_URL_MYFLUX;

    if (!baseUrl) {
      throw new Error("BASE_URL environment variable is not set");
    }

    this.baseUrl = baseUrl;
  }

  async login(credentials: ParammsLogin): Promise<LoginResponse> {
    // console.log(credentials);
    try {
      const response = await fetch(`${this.baseUrl}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        throw new AppError("Erro ao realizar login", 401);
      }

      const token = await response.text();

      return { token };
    } catch (error) {
      // console.error(error);
      throw error;
    }
  }

  async getTitle(processId: ParamsGetTitle, token: string): Promise<TitleResposnse> {
    // console.log(processId.id);
    try {
      const response = await fetch(
        `${this.baseUrl}/processos/${processId.id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Erro ao buscar processo: ${response}`);
      }

      const data: TitleResposnse = await response.json();

      if (!data) {
        throw new Error("Title not found");
      }

      // console.log(`Process: ${processId.id} Data: ${data.titulo}`);

      // const fullTitle = data.titulo.replaceAll("/","");
      // const partes = fullTitle.split("_");
      // const titulo = `${partes[0]}_${partes[1]}`;
      const titulo = stringParse(data.titulo);
      return { titulo };
    } catch (error) {
      // console.error("Erro em getTitle:", error);
      throw error;
    }
  }

  async downloaderProcess(
    data: number,
    token: string,
  ): Promise<DownloaderProcessResponse> {
    try {
      const response = await fetch(
        `${this.baseUrl}/processos/${data}/empacotar`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Erro ao buscar processo: ${response}`);
      }

      const result : DownloaderProcessResponse = await response.json();
      // console.log(`result downloaderProcess: ${typeof result}`);

      return result;
    } catch (error) {
      // console.error("Erro em downloaderProcess:", error);
      throw error;
    }
  }
}  