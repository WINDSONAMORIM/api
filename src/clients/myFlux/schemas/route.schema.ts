

import { responseErrorSchema } from "../../../schemas/response.schema.js";
import { inputMyfluxLoginSchema, inputMyfluxProcessIdSchema } from "./input.schema.js";
import { apiResponseMyfluxEmpacotar, apiResponseMyfluxGetTitle, apiResponseMyfluxLogin } from "./response.schema.js";


export const routeMyfluxLoginSchema = {
  schema: {
    body: inputMyfluxLoginSchema,
    description: "Rota Login Myflux",
    tags: ["Myflux"],
    response: {
      200: apiResponseMyfluxLogin,
    },
  },
};

export const routeMyfluxGetTitleSchema = {
  schema: {
    params: inputMyfluxProcessIdSchema,
    description: "Rota para obter o Titulo do processo",
    tags: ["Myflux"],
    response: {
      200: apiResponseMyfluxGetTitle,
      401: responseErrorSchema,
      500: responseErrorSchema,
    },
  },
};

export const routeMyfluxEmpacotarSchema = {
  schema: {
    params: inputMyfluxProcessIdSchema,
    description: "Rota para empacotar o processo",
    tags: ["Myflux"],
    response: {
      200: apiResponseMyfluxEmpacotar,
      401: responseErrorSchema,
      500: responseErrorSchema,
    },
  },
};
