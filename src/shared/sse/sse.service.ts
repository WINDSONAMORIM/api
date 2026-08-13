import { clients } from "./sse.types.js";

export function eventDowloader(
  processoId: string,
  status?: string,
  validaPedido?: boolean,
  validaValor?: boolean,
) {
  for (const client of clients.values()) {
    if (status !== undefined) {
      client.write("progress", {
        processoId,
        status,
      });
    }

    if (validaPedido !== undefined || validaValor !== undefined) {
      client.write("validation", {
        processoId,
        validaPedido,
        validaValor,
      });
    }
  }
}
