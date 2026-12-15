import z from "zod";
import { responseSicapDespesaSchema } from "./schemas/response.schema.js";

export const sicapRelatorioDespesaSchema = z.object({
  // ParceriaId: z.number().default,
  DataInicio: z
    .string()
    .trim()
    .min(1, { message: "Data de início é obrigatória" }),
  DataFim: z.string().trim().min(1, { message: "Data de fim é obrigatória" }),
  // Natureza: z.string().trim().min(1, { message: "Natureza é obrigatória" }),
});

export const sicapRelatorioDespesaGrupoSchema =
  sicapRelatorioDespesaSchema.extend({
    IdGrupo: z.string().trim().min(1, { message: "Id do grupo é obrigatório" }),
  });

export const sicapRelatorioDespesaSubGrupoSchema =
  sicapRelatorioDespesaGrupoSchema.extend({
    IdSubgrupo: z
      .string()
      .trim()
      .min(1, { message: "Id do Subgrupo é obrigatório" }),
  });


export const responseSicapRelatorioDespesaSchema = z.object({
  id_grupo: z.string(),
  realizadoSicap: z.number(),
});

export const apiResponseSicapRelatorioDespesa = z.object({
  statusCode: z.number(),
  success: z.boolean(),
  message: z.string(),
  data: z.array(responseSicapDespesaSchema),
});

export const sicapRelatorioDespesaRouteSchema = {
  schema: {
    body: sicapRelatorioDespesaSchema,
    description: "Rota relatório de despesas Sicap",
    tags: ["Sicap"],
    response: {
      200: apiResponseSicapRelatorioDespesa,
      401: apiResponseSicapRelatorioDespesa,
    },
  },
};

export type ParamsRelatorioDespesa = z.infer<
  typeof sicapRelatorioDespesaSchema
>;
export type ParamsRelatorioDespesaGrupo = z.infer<
  typeof sicapRelatorioDespesaGrupoSchema
>;
export type ParamsRelatorioDespesaSubGrupo = z.infer<
  typeof sicapRelatorioDespesaSubGrupoSchema
>;