import z from "zod";


// export const processoSchema = z.object({
//     id: z.coerce.number(),
// })

export const processSchema = z.object({
  Seq: z.string(),
  Id: z.string(),
});

// export const processosSchema = z.array(processSchema);
