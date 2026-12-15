import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { MyfluxController } from "./myFlux.controller.js";
import { success } from "../../utils/apiResponse.js";
import { MyFluxService } from "./myFlux.service.js";
import {
  routeMyfluxEmpacotarSchema,
  routeMyfluxGetTitleSchema,
  routeMyfluxLoginSchema,
} from "./schemas/route.schema.js";
import { AppError } from "../../utils/appError.js";
import { request } from "node:http";
import z from "zod";

const service = new MyFluxService();
const controller = new MyfluxController(service);

export default async function myFluxRouter(app: FastifyInstance) {
  app
    .withTypeProvider<ZodTypeProvider>()
    .post("/myFlux-login", routeMyfluxLoginSchema, async (request, reply) => {
      const result = await controller.login(request.body);
      request.session.myflux = { token: result.token, createdAt: Date.now() };
      return reply.send(success({ connected: true }));
    });

    app.get("/myFlux-status", async (request, reply) => {
      return reply.send(
        success({
          connected: Boolean(request.session.myflux?.token),
        }),
      );
    }); 

  app
    .withTypeProvider<ZodTypeProvider>()
    .get("/myFlux-getTitle/:id", routeMyfluxGetTitleSchema, async (request, reply) => {
        const token = request.session.myflux?.token;

        if (!token) {
          throw new AppError("Token do MyFlux não encontrado", 401);
        }
    
        const result = await controller.getTitle(request.params, token);

        return reply.send(success({ title: result.title }));
      },
    );

  app
    .withTypeProvider<ZodTypeProvider>()
    .get("/myFlux-empacotar/:id", routeMyfluxEmpacotarSchema, async (request, reply) => {
        try {
          const token = request.session.myflux?.token;

          if (!token) {
            throw new AppError("Token do MyFlux não encontrado", 401);
          }

          const result = await controller.downloaderProcess(request.params,token);
          return reply.send(success({ processZip: result.processoZipPdf }));

        } catch (error: any) {
        
        }
      },
    );
    
    // app.withTypeProvider<ZodTypeProvider>().get(
    // "/myflux-test/:id",
    // {
    //   schema: {
    //     params: z.object({
    //     id: z.coerce.number(),
    //   }),
    //     description: "Rota para empacotar o processo",
    //     tags: ["Myflux"],
    //     response: {
    //       200: z.any(),
    //     },
    //   },
    // },
    //   async(request,reply) => {
    //     try{
    //       const { id } = request.params;

    //       const baseUrl = process.env.BASE_URL_MYFLUX;
    //       const token = request.session.myflux?.token;

    //       const result = await fetch(
    //         `${baseUrl}/processos/${id}/download/itens`,
    //         // `${baseUrl}/arquivos/processos/${id}/download/itens`,
    //         // https://myfluxspringapps-imed-back.azuremicroservices.io/processos/83999/download/itens
    //         {
    //           method: "GET",
    //           headers: {
    //             Authorization: `Bearer ${token}`,
    //             Accept: "application/json",
    //           },
    //         },
    //       );
    //       const data = await result.json()

    //       return reply.status(200).send(data)
    //     }catch(e){
    //       console.log(e)
    //     }
    //   }
    // );

    app.withTypeProvider<ZodTypeProvider>().post(
      "/myflux-test/:id",
      {
        schema: {
          params: z.object({
            id: z.coerce.number(),
          }),
          body: z.object({
            arquivoIds: z.array(z.number()),
            documentoIds: z.array(z.number()),
          }),
          tags: ["Myflux"],
          response: {
            200: z.any(),
          },
        },
      },
      async (request, reply) => {
        const { id } = request.params;
        const { arquivoIds, documentoIds } = request.body;

        const baseUrl = process.env.BASE_URL_MYFLUX;
        const token = request.session.myflux?.token;

        try {
          const response = await fetch(
            `${baseUrl}/processos/${id}/download/selecionado`,
            {
              method: "POST",
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
                Accept: "application/pdf",
              },
              body: JSON.stringify({
                arquivoIds,
                documentoIds,
              }),
            },
          );

          if (!response.ok) {
            const error = await response.text();

          }

          console.log("Content-Type:", response.headers.get("content-type"));

          console.log(
            "Content-Disposition:",
            response.headers.get("content-disposition"),
          );

          const contentType = response.headers.get("content-type") ?? "";

         

          const buffer = Buffer.from(await response.arrayBuffer());

          console.log("Tamanho:", buffer.length, "bytes");

          return reply
            .header("Content-Type", "application/pdf")
            .header(
              "Content-Disposition",
              `attachment; filename="Processo_${id}.pdf"`,
            )
            .send(buffer);
        } catch (error) {
          request.log.error(error);

          
        }
      },
    );
    
  }


  
  // const zipService = new ZipService();
  // await zipService.padronizaProcesso(result);