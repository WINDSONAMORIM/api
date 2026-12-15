import {
  paramsAnualGrupoSchema,
  paramsAnualSchema,
  paramsAnualSubGrupoSchema,
  paramsMensalGrupoSchema,
  paramsMensalSchema,
  paramsMensalSubGrupoSchema,
} from "../../schemas/input.schemas.js";
import { apiResponseTopExcedeOrcadoSchema } from "../../schemas/response.schema.js";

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

export const analyticsRouteSchemaExcedeOrcadoAnualGrupo = {
  schema: {
    params: paramsAnualGrupoSchema,
    description:
      "Rota para obter os grupos que mais excederam o orçamento anual",
    tags: ["Analytics"],
    response: {
      200: apiResponseTopExcedeOrcadoSchema,
    },
  },
};

export const analyticsRouteSchemaExcedeOrcadoAnualSubGrupo = {
  schema: {
    params: paramsAnualSubGrupoSchema,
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

export const analyticsRouteSchemaExcedeOrcadoMensalGrupo = {
  schema: {
    params: paramsMensalGrupoSchema,
    description:
      "Rota para obter os grupos que mais excederam o orçamento mensal",
    tags: ["Analytics"],
    response: {
      200: apiResponseTopExcedeOrcadoSchema,
    },
  },
};

export const analyticsRouteSchemaExcedeOrcadoMensalSubGrupo = {
  schema: {
    params: paramsMensalSubGrupoSchema,
    description:
      "Rota para obter os grupos que mais excederam o orçamento mensal",
    tags: ["Analytics"],
    response: {
      200: apiResponseTopExcedeOrcadoSchema,
    },
  },
};
