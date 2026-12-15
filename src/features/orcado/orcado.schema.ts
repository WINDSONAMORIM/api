import z from "zod";
import {
  paramsAnualSchema,
  paramsMensalSchema,
} from "../../schemas/input.schemas.js";
import { apiResposneTotalSchema } from "../../schemas/response.schema.js";

export const orcadoAnualRouteSchema = {
  schema: {
    params: paramsAnualSchema,
    description: "Retorna o valor total orçado anual",
    tags: ["Orcado"],
    response: {
      200: apiResposneTotalSchema,
    },
  },
};

export const orcadoGrupoSchema = z.object({
  id_grupo: z.string(),
  orcado: z.number(),
  descricao: z.string().optional(),
});

export const orcadoSubGrupoSchema = orcadoGrupoSchema.extend({
  id_subgrupo: z.string(),
});

export const orcadoRubricaSchema = orcadoSubGrupoSchema.extend({
  id_rubrica: z.string(),
});

export const orcadoMensalRouteSchema = {
  schema: {
    params: paramsMensalSchema,
    description: "Retorna o valor total orcado mensal",
    tags: ["Orcado"],
    response: {
      200: apiResposneTotalSchema,
    },
  },
};

export type OrcadoPorGrupo = z.infer<typeof orcadoGrupoSchema>;
export type OrcadoPorSubGrupo = z.infer<typeof orcadoSubGrupoSchema>;
export type OrcadoPorRubrica = z.infer<typeof orcadoRubricaSchema>;
