import Fastify from "fastify";
import swagger from "@fastify/swagger";
import fastifyApiReference from "@scalar/fastify-api-reference";
import dotenv from "dotenv";
import cors from "@fastify/cors";
import {serializerCompiler,validatorCompiler,jsonSchemaTransform} from "fastify-type-provider-zod";
import { errorHandler } from "./utils/erroHandler.js";
import  cookie  from "@fastify/cookie";
import { registerSession } from "./config/session.js";

dotenv.config();

const app = Fastify({
  bodyLimit: 50 * 1024 * 1024,
  trustProxy: true,
});

app.register(cors, {
  origin: [
    "http://localhost:3000",
    "https://gestao-prestacao-front.vercel.app"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true
});

await app.register(cookie)
await registerSession(app)

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

await app.register(swagger, {
  openapi: {
    info: {
      title: "API de Gestão de Prestação de Contas",
      version: "1.0.0",
      description:
        "API para gerenciamento de prestação de contas, incluindo orçamentos, despesas e receitas.",
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  transform: jsonSchemaTransform,
});

await app.register(fastifyApiReference, {
  routePrefix: "/docs",
});

app.register(import("./clients/myFlux/myflux.routes.js"));
app.register(import("./clients/sicap/sicap.routes.js"));
app.register(import("./features/orcado/orcado.routes.js"));
app.register(import("./features/tendencia/tendencia.routes.js"));
app.register(import("./features/realizado/realizado.routes.js"));
app.register(import("./features/analytics/analytics.routes.js"));
app.register(import("./features/downloadProcess/dowloadProcess.routes.js"));
app.register(import("./features/resumoFinanceiro/resumoFinanceiro.routes.js"));
app.register(import("./features/validaProcesso/validaProcesso.router.js"));
app.register(import("./features/importData/importData.routes.js"))
app.register(import("./shared/sse/sse.routes.js"))

await errorHandler(app);

const start = async () => {
  try {
    const port = process.env.PORT ? Number(process.env.PORT) : 3000;
    await app.listen({
      port,
      host: '0.0.0.0'
    });
    console.log(`Server listening on http://0.0.0.0:${port}`);
  } catch (err) {
    console.error("ERRO AO INICIAR:", err);
    app.log.error(err);
    process.exit(1);
  }
};

start();
