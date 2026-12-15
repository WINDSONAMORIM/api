import z from "zod";
import { responseApiSchema } from "../../../schemas/response.schema.js";

export const responseSicapLoginSchema = z.object({
  Token: z.string(),
});

export const responseSicapConnectedSchema = z.object({
  connected: z.boolean(),
});

export const apiResponseSicapLogin = responseApiSchema.extend({
  data: responseSicapConnectedSchema,
});

export const responseSicapDespesaSchema = z.object({
  Id: z.number().optional(),
  NFDoc: z.string().optional(),
  Fornecedor: z.string().optional(),
  Valor: z.number(),
  CodigoTipoDespesa: z.string(),
});

export const responseSicapGrupoSchema = z.object({
  id_grupo: z.string(),
  valor: z.number(),
});

export const responseSicapSubGrupoSchema = responseSicapGrupoSchema.extend({
  id_subgrupo: z.string(),
});

export const responseSicapRubricaSchema = responseSicapSubGrupoSchema.extend({
  id_rubrica: z.string(),
});

export const responseSicapNotaSchema = z.object({
 Id: z.number(),
 NFDoc: z.string(), 
 Fornecedor: z.string(),
 Valor: z.number(),
}) 

export const apiResponseSicapGrupo = responseApiSchema.extend({
  data: z.array(responseSicapGrupoSchema),
});

export const apiResponseSicapRubrica = responseApiSchema.extend({
  data: z.array(responseSicapRubricaSchema),
});

export const apiResponseSicapNota = responseApiSchema.extend({
  data: z.array(responseSicapNotaSchema)
})

export type responseSicapLogin = z.infer<typeof responseSicapLoginSchema>;
export type responseSicapDespesa = z.infer<typeof responseSicapDespesaSchema>;
export type responseSicapGrupo = z.infer<typeof responseSicapGrupoSchema>;
export type responseSicapSubgrupo = z.infer<typeof responseSicapSubGrupoSchema>;
export type responseSicapRubrica = z.infer<typeof responseSicapRubricaSchema>;
export type responseSicapNota = z.infer<typeof responseSicapNotaSchema>

export const responseSicapNoAutorizes = z.object({
  cod: z.number().default(401),
  msg: z.string("Não autorizado")  
});

// export const apiResponseNoAutoruzed = responseApiSchema.extend({
//   data: z.object({
//     code: z.number(),
//     text: z.string()
//   }),
// });