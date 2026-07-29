import z from "zod";

export const sicapLoginSchema = z.object({
  Login: z.string().trim().min(1, { message: "Usuario é obrigatório" }),
  Senha: z.string().trim().min(1, { message: "Senha é obrigatória" }),
  ParceriaId: z.number(),
});

export const responseSicapLoginSchema = z.object({
    Token: z.string()
})

export const apiResponseSicapLogin = z.object({
  statusCode: z.number(),
  success: z.boolean(),
  message: z.string(),
  data: responseSicapLoginSchema
});

export const sicapLoginRouteSchema = {
  schema: {
    body: sicapLoginSchema,
    description: "Rota login Sicap",
    tags: ["Sicap"],
    response: {
      200: apiResponseSicapLogin,
    },
  },
};

export type ParammsLogin = z.infer<typeof sicapLoginSchema>;
