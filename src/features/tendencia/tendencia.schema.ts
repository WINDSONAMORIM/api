import {
  paramsAnualGrupoSchema,
  paramsAnualSchema,
  paramsAnualSubGrupoSchema,
  paramsGrupoSchema,
  paramsSubGrupoSchema,
} from "../../schemas/input.schemas.js";
import { financeiroTendenciaMensalSchema } from "../resumoFinanceiro/resumoFinanceiro.schema.js";

export const tendenciaRouteSchema = {
  schema: {
    params: paramsAnualSchema,
    description: "Rota para obter a tendência mensal",
    tags: ["Tendencia"],
    response: {
      200: financeiroTendenciaMensalSchema,
    },
  },
};

export const tendenciaGrupoRouteSchema = {
  schema: {
    params: paramsAnualGrupoSchema,
    description: "Rota para obter a tendência mensal por grupo financeiro",
    tags: ["Tendencia"],
    response: {
      200: financeiroTendenciaMensalSchema,
    },
  },
};

export const tendenciaSubGrupoRouteSchema = {
  schema: {
    params: paramsAnualSubGrupoSchema,
    description: "Rota para obter a tendência mensal por grupo financeiro",
    tags: ["Tendencia"],
    response: {
      200: financeiroTendenciaMensalSchema,
    },
  },
};
