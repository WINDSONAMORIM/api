import { FastifyInstance } from "fastify";
import fastifyMultipart from "@fastify/multipart";
import { ZodTypeProvider } from "fastify-type-provider-zod";

import { success } from "../../utils/apiResponse.js";
import { importDataController } from "./importData.container.js";

export default async function importDataRoutes(app: FastifyInstance) {
  await app.register(fastifyMultipart)
    app.withTypeProvider<ZodTypeProvider>().post("/import-data", async (request, reply) => {
        try {
            const file = await request.file()
            if(!file){
                return null
            }
            const buffer = await file.toBuffer();
            const result = await importDataController.importData(buffer);
            return reply.send(success(result));
        } catch (error) {
            console.log(error)
        }
    });
}
