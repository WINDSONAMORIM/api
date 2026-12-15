import z from "zod";
import {
  paramsAnualSchema,
  paramsMensalSchema,
} from "../../schemas/input.schemas.js";
import {
  apiResposneTotalSchema,
  responseApiSchema,
} from "../../schemas/response.schema.js";

export const realizadoAnualRouteSchema = {
  schema: {
    params: paramsAnualSchema,
    description: "Retorna o valor total realizado anual",
    tags: ["realizado"],
    response: {
      200: apiResposneTotalSchema,
    },
  },
};

export const realizadoMensalRouteSchema = {
  schema: {
    params: paramsMensalSchema,
    description: "Retorna o valor total realizado mensal",
    tags: ["realizado"],
    response: {
      200: apiResposneTotalSchema,
    },
  },
};

export const responseHistoryGrupoSchema = z.object({
  grupo: z.string(),
  mes: z.number(),
  total: z.number(),
});

export const apiResponseHistoryGrupo = responseApiSchema.extend({
  data: z.array(responseHistoryGrupoSchema),
});

export const historyGrupoRouteSchema = {
  schema: {
    description: "Retorna o valor historico dos grupos",
    tags: ["realizado"],
    response: {
      200: apiResponseHistoryGrupo,
    },
  },
};

export const realizadoSchema = z.object({
  cnpj: z.string(),
  id_rubrica: z.string(),
  valor: z.number(),
  data_pagamento: z.coerce.date(),
  ano: z.number(),
  mes: z.number(),
  id_data: z.number(),
});

export const realizadoGrupoSchema = z.object({
  id_grupo: z.string(),
  realizado: z.number(),
  descricao: z.string(),
});

export const realizadoSubGrupoSchema = realizadoGrupoSchema.extend({
  id_subgrupo: z.string(),
});

export const realizadoRubricaSchema = realizadoSubGrupoSchema.extend({
  id_rubrica: z.string(),
});


export type RealizadoPorGrupo = z.infer<typeof realizadoGrupoSchema>;
export type RealizadoPorSubGrupo = z.infer<typeof realizadoSubGrupoSchema>;
export type RealizadoPorRubrica = z.infer<typeof realizadoRubricaSchema>;

export type realizadoSchemaTable = z.infer<typeof realizadoSchema>;

export type HistoryPorGrupo = z.infer<typeof responseHistoryGrupoSchema>;
