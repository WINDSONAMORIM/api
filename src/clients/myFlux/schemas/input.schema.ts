import z from "zod";

export const inputMyfluxLoginSchema = z.object({
    username: z.string().trim().min(1, {message: "Email é obrigatório"}).pipe(z.email({message: "Email inválido"})),
    password: z.string().trim().min(1, {message: "Senha é obrigatória"}),
})

export const inputMyfluxProcessIdSchema = z.object({
    id: z.string(),
})

export type ParamsLoginMyflux = z.infer<typeof inputMyfluxLoginSchema>;
export type ParamsProcessIdMyflux = z.infer<typeof inputMyfluxProcessIdSchema>;