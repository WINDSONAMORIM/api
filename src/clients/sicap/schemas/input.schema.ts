import z from "zod";

export const inputSicapLoginSchema = z.object({
  Login: z.string().trim().min(1, { message: "Usuario é obrigatório" }),
  Senha: z.string().trim().min(1, { message: "Senha é obrigatória" }),
  ParceriaId: z.number(),
});

export const inputSicapRelatorioDespesaSchema = z.object({
  DataInicio: z
    .string()
    .trim()
    .min(1, { message: "Data de início é obrigatória" }),
  DataFim: z.string().trim().min(1, { message: "Data de fim é obrigatória" }),
});

export const inputSicapRelatorioDespesaGrupoSchema =
  inputSicapRelatorioDespesaSchema.extend({
    id_grupo: z.string(),
  });

export const inputSicapRelatorioDespesaRubricaSchema =z.object({
  // inputSicapRelatorioDespesaSchema.extend({
    ano:z.number(),
    mes:z.number().nullish(),
    id_rubrica: z.string(),
  });

export type ParamsLoginSicap = z.infer<typeof inputSicapLoginSchema>;
export type ParamsRelatorioDespesaSicap = z.infer<
  typeof inputSicapRelatorioDespesaSchema
>;
export type ParamsRelatorioDespesaGrupoSicap = z.infer<
  typeof inputSicapRelatorioDespesaGrupoSchema
>;
export type ParamsRelatorioDespesaRubricaSicap = z.infer<
  typeof inputSicapRelatorioDespesaRubricaSchema
>;