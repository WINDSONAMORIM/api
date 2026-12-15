import { FastifyReply, FastifyRequest } from "fastify";

export async function ensureSicapSession(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  if (!request.session.sicap?.token) {
    return reply.status(401).send({
      success: false,
      message: "Integração Sicap não autenticada",
    });
  }
}
