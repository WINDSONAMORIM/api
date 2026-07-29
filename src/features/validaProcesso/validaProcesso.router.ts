import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { ValidaProcessoController } from "./validaProcesso.controller.js";
import { ValidaProcessoService } from "./validaProcesso.service.js";

const validaProcessoController = new ValidaProcessoController(new ValidaProcessoService());

export default async function validaProcessoRoutes(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().post(
        "/valida-processo", async (request, reply) => {
        const { processoZipPdf } = request.body as { processoZipPdf: string };
        const result = await validaProcessoController.validaProcesso(processoZipPdf);
        return reply.send(result);
    });
}
