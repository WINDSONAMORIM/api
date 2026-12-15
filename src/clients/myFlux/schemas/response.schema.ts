import z from "zod";
import { responseApiSchema } from "../../../schemas/response.schema.js";

export const responseMyfluxLoginSchema = z.object({
  token: z.string(),
});

export const responseMyfluxConnectedSchema = z.object({
  connected: z.boolean(),
});

export const reponseMyfluxGetTitleSchema = z.object({
  title: z.string()
});

export const responseMyfluxEmpacotarSchema = z.object({
  processZip: z.instanceof(Buffer),
});

export const apiResponseMyfluxLogin = responseApiSchema.extend({
  data: responseMyfluxConnectedSchema,
});

export const apiResponseMyfluxGetTitle = responseApiSchema.extend({
  data: reponseMyfluxGetTitleSchema,
});

export const apiResponseMyfluxEmpacotar = responseApiSchema.extend({
  data: responseMyfluxEmpacotarSchema,
});

export type responseMyfluxLogin = z.infer<typeof responseMyfluxLoginSchema>;
export type responseMyfluxGetTitle = z.infer<typeof reponseMyfluxGetTitleSchema>;
export type responseMyfluxEmpacotar = z.infer<typeof responseMyfluxEmpacotarSchema>;

export const externalMyfluxGetTitle = z.object({
  titulo: z.string(),
  // processoZipPdf: z.string(),
});

export type ExternalMyfluxGetTitle = z.infer<typeof externalMyfluxGetTitle>;
