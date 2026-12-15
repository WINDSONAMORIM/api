import { responseErrorSchema } from "../../../schemas/response.schema.js";
import {
  inputSicapLoginSchema,
  inputSicapRelatorioDespesaRubricaSchema,
  inputSicapRelatorioDespesaSchema,
} from "./input.schema.js";
import {
  apiResponseSicapGrupo,
  apiResponseSicapLogin,
  apiResponseSicapNota,
} from "./response.schema.js";

export const routeSicapLoginSchema = {
  schema: {
    body: inputSicapLoginSchema,
    description: "Rota login Sicap",
    tags: ["Sicap"],
    response: {
      200: apiResponseSicapLogin,
    },
  },
};

export const routeSicapRelarorioDespesaPorGrupoSchema = {
  schema: {
    body: inputSicapRelatorioDespesaSchema,
    description: "Rota para captutar o total dos grupos",
    tags: ["Sicap"],
    response: {
      200: apiResponseSicapGrupo,
      401: responseErrorSchema,
    },
  },
};

export const routeSicapRelarorioDespesaPorRubrica = {
  schema: {
    body: inputSicapRelatorioDespesaRubricaSchema,
    description: "Rota para captutar as notas da rubrica",
    tags: ["Sicap"],
    response: {
      200: apiResponseSicapNota,
      401: responseErrorSchema
    },
  },
};