import { ParammsLogin } from "./sicap.schema.js";
import { SicapService } from "./sicap.service.js";

export class SicapController{
    constructor(private service: SicapService){}

    async login(params: ParammsLogin) {
        const result = await this.service.login(params);
        return result;
    }

    async documentosFinanceiros(token: string) {
        const result = await this.service.documentosFinanceiros(token);
        return result;
    }
}