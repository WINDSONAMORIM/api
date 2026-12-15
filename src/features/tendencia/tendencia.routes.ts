import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";

import { success } from "../../utils/apiResponse.js";

import {
  tendenciaGrupoRouteSchema,
  tendenciaRouteSchema,
  tendenciaSubGrupoRouteSchema,
} from "./tendencia.schema.js";
import { tendenciaController } from "./tendencia.container.js";
import { paramsAnualGrupoSchema } from "../../schemas/input.schemas.js";

export default async function tendenciaRoutes(app: FastifyInstance) {
  app
    .withTypeProvider<ZodTypeProvider>()
    .get("/tendencia/:ano", tendenciaRouteSchema, async (request, reply) => {
      console.log("Rota")
      const result = await tendenciaController.getBudgetEvolution(request.params);
      return reply.send(success(result));
    });

  app
    .withTypeProvider<ZodTypeProvider>()
    .get("/tendencia/:ano/:id_grupo", tendenciaGrupoRouteSchema, async (request, reply) => {
        const result = await tendenciaController.getTendenciaMensalPorGrupo(request.params);
        return reply.send(success(result));
      },
    );

  app
    .withTypeProvider<ZodTypeProvider>()
    .get("/tendencia/:ano/:id_grupo/:id_subgrupo",tendenciaSubGrupoRouteSchema, async (request, reply) => {
        const result = await tendenciaController.getTendenciaMensalPorSubGrupo(request.params);
        return reply.send(success(result));
      },
    );
}
