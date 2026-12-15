import { FastifyInstance } from "fastify";
import { ZodError } from "zod";
import { AppError } from "../utils/appError.js";
import {
  isResponseSerializationError,
  isValidationError,
} from "../types/responseAPI.js";
import { error, validationError } from "../utils/apiResponse.js";

export async function errorHandler(app: FastifyInstance) {
  app.setErrorHandler((err, request, reply) => {
    
    if (err instanceof AppError) {
      return reply
        .status(err.statusCode)
        .send(error(err.message, err.statusCode));
    }
    
    if (err instanceof ZodError) {
      const issues = err.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
        code: issue.code,
      }));
      return reply.status(400).send(issues);
    }

    if (isValidationError(err)) {
      const issues =
        err.validation.map((issue) => ({
          path: String(issue.instancePath ?? issue.params?.missingProperty ?? "").replace(/^\//, ""),
          message: issue.message ?? "Valor inválido",
          code: issue.keyword ?? "validation_error",
        }))

      return reply.status(400).send(validationError(issues));
    }

    if (isResponseSerializationError(err)) {
      request.log.error({err}, "Erro de serialização");
      return reply.status(500).send(error("Erro interno na resposta da API"));
    }

    request.log.error({ err }, "Erro não tratado");
    return reply.status(500).send(error("Erro interno do servidor"));
  });
}
