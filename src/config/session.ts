import session from "@fastify/session";
import type { FastifyInstance } from "fastify";

export async function registerSession(app: FastifyInstance): Promise<void> {
  await app.register(session, {
    secret: process.env.SESSION_SECRET as string,

    cookieName: "gestao-session",

    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      path: "/",
      maxAge: 1000 * 60 * 60 * 8,
    },
  });
}
