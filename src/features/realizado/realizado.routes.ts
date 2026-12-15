import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";

import { success } from "../../utils/apiResponse.js";

import { apiResponseHistoryGrupo, historyGrupoRouteSchema, realizadoAnualRouteSchema, realizadoMensalRouteSchema } from "./realizado.schema.js";
import { realizadoController } from "./realizado.container.js";
import z from "zod";

export default async function realizadoRoutes(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().get(
        "/total-realizado-anual/:ano",
        realizadoAnualRouteSchema,
        async (request, reply) => {
            const result = await realizadoController.getTotalRealizadoAnual(request.params)
            return reply.send(success(result));
        }
    );

    app.withTypeProvider<ZodTypeProvider>().get(
        "/total-realizado-mensal/:ano/:mes",
        realizadoMensalRouteSchema,
        async (request, reply) => {
            const result = await realizadoController.getTotalRealizadoMensal(request.params);
            return reply.send(success(result))
        }
    )

    app.withTypeProvider<ZodTypeProvider>().get("/get-history-grupo",
       historyGrupoRouteSchema,
        async(request, reply) => {
            const result = await realizadoController.getHistoryGrupo()
            return reply.send(success(result))
        }
    )
}