import { paramsAnualSchema, paramsMensalSchema } from "../../schemas/paramsShema.js";
import { apiResponseTopExcedeOrcadoSchema } from "../../schemas/responseSchema.js";

export const analyticsRouteSchemaExcedeOrcadoAnual = {
  schema: {
    params: paramsAnualSchema,
    description:
      "Rota para obter os grupos que mais excederam o orçamento anual",
    tags: ["Analytics"],
    response: {
      200: apiResponseTopExcedeOrcadoSchema,
    },
  },
};

export const analyticsRouteSchemaExcedeOrcadoMensal = {
  schema: {
    params: paramsMensalSchema,
    description:
      "Rota para obter os grupos que mais excederam o orçamento mensal",
    tags: ["Analytics"],
    response: {
      200: apiResponseTopExcedeOrcadoSchema,
    },
  },
};