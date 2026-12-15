import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  financeiroAnualGrupoRouteSchema,
  financeiroAnualRubricaRouteSchema,
  financeiroAnualSubgrupoRoutechema,
  financeiroMensalGrupoRouteSchema,
  financeiroMensalRubricaRouteSchema,
  financeiroMensalSubgrupoRouteSchema,
} from "./resumoFinanceiro.schema.js";

import { financeiroController } from "./resumoFinanceiro.container.js";
import { success } from "../../utils/apiResponse.js";

export default async function financeiroRoutes(app: FastifyInstance) {
  app
    .withTypeProvider<ZodTypeProvider>()
    .get(
      "/financeiro/resumo-anual-grupo/:ano",
      financeiroAnualGrupoRouteSchema,
      async (request, reply) => {
        const token = request.session.sicap?.token
        const result = await financeiroController.getResumoAnualPorGrupo(
          {ano:request.params.ano},token
        );
        return reply.send(success(result));
      },
    );

  app
    .withTypeProvider<ZodTypeProvider>()
    .get(
      "/financeiro/resumo-anual-subgrupo/:ano/:id_grupo",
      financeiroAnualSubgrupoRoutechema,
      async (request, reply) => {
        const token = request.session.sicap?.token
        const result = await financeiroController.getResumoAnualPorSubGrupo(
          {ano:request.params.ano,id_grupo:request.params.id_grupo},token
        );
        return reply.send(success(result));
      },
    );

  app.withTypeProvider<ZodTypeProvider>().get(
    "/financeiro/resumo-anual-rubrica/:ano/:id_grupo/:id_subgrupo",
    financeiroAnualRubricaRouteSchema,
    async (request, reply) => {
      const token = request.session.sicap?.token;
      const result = await financeiroController.getResumoAnualPorRubrica({
        ano:request.params.ano, 
        id_grupo:request.params.id_grupo,
        id_subgrupo: request.params.id_subgrupo
      },token)
      return reply.send(success(result))
    }
  )

  app
    .withTypeProvider<ZodTypeProvider>()
    .get(
      "/financeiro/resumo-mensal-grupo/:ano/:mes",
      financeiroMensalGrupoRouteSchema,
      async (request, reply) => {
        const token = request.session.sicap?.token;
        const result = await financeiroController.getResumoMensalPorGrupo(
          {ano:request.params.ano,mes:request.params.mes},token
        );
        return reply.send(success(result));
      },
    );

  app
    .withTypeProvider<ZodTypeProvider>()
    .get(
      "/financeiro/resumo-mensal-subgrupo/:ano/:mes/:id_grupo",
      financeiroMensalSubgrupoRouteSchema,
      async (request, reply) => {
        const token = request.session.sicap?.token;
        const result = await financeiroController.getResumoMensalPorSubGrupo(
          {ano:request.params.ano,
            id_grupo: request.params.id_grupo,
            mes: request.params.mes
           },token
        );
        return reply.send(success(result));
      },
    );

  app.withTypeProvider<ZodTypeProvider>().get(
    "/financeiro/resumo-mensal-rubrica/:ano/:mes/:id_grupo/:id_subgrupo",
    financeiroMensalRubricaRouteSchema,
    async (request, reply) => {
      const token = request.session.sicap?.token;
      const result = await financeiroController.getResumoMensalPorRubrica(
        {
          ano: request.params.ano,
          id_grupo: request.params.id_grupo,
          id_subgrupo: request.params.id_subgrupo,
          mes: request.params.mes,
        },
        token,
      );
      return reply.send(success(result))
    }
  )
}
