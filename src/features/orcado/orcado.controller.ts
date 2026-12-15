import { ParamsAnual, ParamsMensal } from "../../schemas/input.schemas.js";
import { OrcadoService } from "./orcado.service.js";

export class OrcadoController {
  constructor(private service: OrcadoService) {}

  async getTotalOrcado(params: ParamsAnual) {
    const result = await this.service.getTotalOrcadoAnual(params);
    return result;
  }

  async getOrcadoMensal(params: ParamsMensal) {
    const result = await this.service.getTotalOrcadoMensal(params);
    return result;
  }
}
