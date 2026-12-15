import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { success } from "../../utils/apiResponse.js";
import { SicapController } from "./sicap.controller.js";
import { SicapService } from "./sicap.service.js";
import {
  routeSicapLoginSchema,
  routeSicapRelarorioDespesaPorGrupoSchema,
  routeSicapRelarorioDespesaPorRubrica,
} from "./schemas/index.js";
import z from "zod";

const controller = new SicapController(new SicapService());

export default async function sicapRouter(app: FastifyInstance) {
  app
    .withTypeProvider<ZodTypeProvider>()
    .post("/sicap-login", routeSicapLoginSchema, async (request, reply) => {
      try {
        const result = await controller.login(request.body);
        request.session.sicap = {
          token: result.Token,
          parceriaId: Number(request.body.ParceriaId),
          createdAt: Date.now(),
        };

        return reply.send(success({ connected: true }));
      } catch (error) {
        throw error;
      }
    });

  app.get("/sicap-status", async (request, reply) => {
    return reply.send(
      success({
        connected: Boolean(request.session.sicap?.token),
      }),
    );
  });

  app.post("/sicap-logout", async (request, reply) => {
    request.session.sicap = undefined;
    return reply.send({
      success: true,
      data: {
        connected: false,
      },
    });
  });

  app.withTypeProvider<ZodTypeProvider>().get(
    "/sicap-id-despesa",
    {
      schema: {
        description: "Rota login Sicap",
        tags: ["Sicap"],
        response: {
          200: z.any(),
        },
      },
    },
    async (request, reply) => {
      const result = await controller.getIdDespesasSicap("04.01.02");
      return reply.send(success(result));
    },
  );

  app.withTypeProvider<ZodTypeProvider>().get(
    "/sicap-despesas",
    {
      schema: {
        description: "Rota relatório de despesas Sicap",
        tags: ["Sicap"],
        response: {
          200: z.any(),
        },
      },
    },
    async (request, reply) => {
      const response = await controller.getDespesasSicap();
      return reply.send(success(response));
    },
  );

  app
    .withTypeProvider<ZodTypeProvider>()
    .post(
      "/sicap-documentos-financeiros",
      routeSicapRelarorioDespesaPorGrupoSchema,
      async (request, reply) => {
        const token = request.session.sicap?.token;
        if (!token) {
          return reply.status(401);
        }
        const result = await controller.documentosFinanceiros(
          request.body,
          token,
        );
        return reply.send(success(result));
      },
    );

  app
    .withTypeProvider<ZodTypeProvider>()
    .post(
      "/sicap-documentos-financeiros-rubrica",
      routeSicapRelarorioDespesaPorRubrica,
      async (request, reply) => {
        const token = request.session.sicap?.token;
        if (!token) {
          return reply.status(401);
        }
        const result = await controller.documentosFinanceirosRubrica(
          request.body,
          token,
        );
        return reply.send(success(result));
      },
    );
}
