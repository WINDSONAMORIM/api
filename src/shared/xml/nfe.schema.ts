import { z } from "zod";

export const NFeSchema = z.object({
  nfeProc: z.object({
    NFe: z.object({
      infNFe: z.object({
        total: z.object({
          ICMSTot: z.object({
            vNF: z.coerce.number(),
          }),
          vNFTot: z.coerce.number().optional(),
        }),
        infAdic: z.object({
          infCpl: z.string().optional(),
        }).optional(),
      }),
    }),
  }),
});

export type NFe = z.infer<typeof NFeSchema>;