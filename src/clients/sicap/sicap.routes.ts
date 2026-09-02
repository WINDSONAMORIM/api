import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { sicapLoginRouteSchema } from "./sicap.schema.js";
import { success } from "../../utils/apiResponse.js";
import { SicapController } from "./sicap.controller.js";
import { SicapService } from "./sicap.service.js";

const controller = new SicapController(new SicapService())

export default async function sicapRouter(app: FastifyInstance) {
    app
      .withTypeProvider<ZodTypeProvider>()
      .post("/sicap-login", sicapLoginRouteSchema, async (request, reply) => {
        const result = await controller.login(request.body);
        return reply.send(success(result));
      });
    
    app.withTypeProvider<ZodTypeProvider>()
      .get("/sicap-documentos-financeiros", async (request, reply) => {
        const token = request.headers.authorization?.split(" ")[1];
        if (!token) {
          return reply.status(401).send({ error: "Token de autenticação não fornecido" });
        }
        const result = await controller.documentosFinanceiros(token);
        // const data = await controller.documentosFinanceiros(token);
        // const result = data.filter((item: any) => item.DataPagamento >= "2026-01-01");
        return reply.send(success(result));
      });  
}
