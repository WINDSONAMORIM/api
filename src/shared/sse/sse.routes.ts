import { FastifyInstance } from "fastify";
import { clients } from "./sse.types.js";

export default async function sseRoutes(app: FastifyInstance) {
  app.get("/downloadProcess/events", (request, reply) => {
    const origin = request.headers.origin || "*";

    reply.raw.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Access-Control-Allow-Credentials": "true",
    });

    reply.raw.flushHeaders();
    reply.hijack();

    const clientId = crypto.randomUUID();

    const send = (event: string, data: any) => {
      reply.raw.write(
        `event: ${event}\n` + `data: ${JSON.stringify(data)}\n\n`,
      );
    };

    send("connected", { clientId });

    clients.set(clientId, { id: clientId, write: send, reply });

    request.raw.on("close", () => {
      clients.delete(clientId);
      // console.log("Cliente SSE desconectado:", clientId);
    });
  });
}
