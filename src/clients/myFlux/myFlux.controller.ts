import { ParamsLoginMyflux, ParamsProcessIdMyflux } from "./schemas/input.schema.js";
import { MyFluxService } from "./myFlux.service.js";

export class MyfluxController {
  constructor(private service: MyFluxService) {}

  async login(params: ParamsLoginMyflux) {
    const result = await this.service.login(params);
    return result;
  }

  async getTitle(processo: ParamsProcessIdMyflux, token: string) {
    console.log("Process ID Controller:", processo.id);
    const result = await this.service.getTitle(processo, token);
    return result;
  }

  async downloaderProcessZip(processo: ParamsProcessIdMyflux, token: string) {
    const result = await this.service.downloaderProcessZip(processo, token);
    return result;
  }
}