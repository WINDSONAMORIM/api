import "@fastify/session";

declare module "fastify" {
  interface Session {
    sicap?: {
      token: string;
      parceriaId: number;
      createdAt: number;
    };
    myflux?:{
      token:string;
      createdAt: number;
    }
  }
}
