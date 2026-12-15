import { SicapService } from "../../clients/sicap/sicap.service.js";
import { OrcadoRepository } from "../orcado/orcado.repository.js";
import { OrcadoService } from "../orcado/orcado.service.js";
import { RealizadoRepository } from "../realizado/realizado.repository.js";
import { RealizadoService } from "../realizado/realizado.service.js";
import { FinanceiroController } from "./resumoFinanceiro.controller.js";
// import { FinanceiroRepository } from "./resumoFinanceiro.repository.js";
import { FinanceiroService } from "./resumoFinanceiro.service.js";

const sicapService = new SicapService();
const realizadoService = new RealizadoService(new RealizadoRepository());
const orcadoService = new OrcadoService(new OrcadoRepository());


// const financeiroRepository = new FinanceiroRepository()
const financeiroService = new FinanceiroService(sicapService, realizadoService, orcadoService);
const financeiroController = new FinanceiroController(financeiroService);

export {financeiroController}