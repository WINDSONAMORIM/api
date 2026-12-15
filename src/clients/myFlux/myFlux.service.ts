import { stringParse } from "../../shared/string/string.service.js";
import { AppError } from "../../utils/appError.js";
import {externalMyfluxGetTitle, ParamsLoginMyflux,ParamsProcessIdMyflux, responseMyfluxGetTitle, responseMyfluxLogin} from "./schemas/index.js";
export class MyFluxService {
  private baseUrl: string;

  constructor() {
    const baseUrl = process.env.BASE_URL_MYFLUX;
    if (!baseUrl) {
      throw new Error("BASE_URL environment variable is not set");
    }
    this.baseUrl = baseUrl;
  }

  async login(credentials: ParamsLoginMyflux): Promise<responseMyfluxLogin> {
    try {
      const response = await fetch(`${this.baseUrl}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        throw new AppError("Erro ao realizar login", response.status);
      }

      const token = await response.text();

      return { token };
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async getTitle( processId: ParamsProcessIdMyflux, token: string): Promise<responseMyfluxGetTitle> {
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
      
      const data = externalMyfluxGetTitle.parse(await response.json());

      if (!data) {
        throw new Error("Title not found");
      }

      return  {title: stringParse(data.titulo)} ;
    } catch (error) {
      throw error;
    }
  }

  async downloaderProcessZip( data: ParamsProcessIdMyflux, token: string ): Promise<Buffer> {
      const response = await fetch(
        `${this.baseUrl}/processos/${data.id}/empacotar`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        },
      );
      console.log("Response:", response);
      if (!response.ok) {
        throw new AppError(`Erro ao baixar processo: ${data.id}`, response.status);
      }

      const file = Buffer.from(await response.arrayBuffer());
      if (!file || file.length === 0) {
        throw new AppError(`Erro ao baixar processo: ${data.id}. Arquivo vazio.`, 502);
      }

      return file;
  }
}
