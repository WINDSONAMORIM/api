import { prisma } from "../../../lib/prisma.js";
import { ParamsGrupo } from "../../../schemas/input.schemas.js";
import { ResponseTendenciaMensal } from "../../../schemas/response.schema.js";

export const tendenciaMensalPorGrupo = async (
  params: ParamsGrupo,
): Promise<ResponseTendenciaMensal[]> => {
  const response = await prisma.$queryRaw<ResponseTendenciaMensal[]>`
   WITH orcado AS (
    SELECT
        mes,
        SUM(valor) AS total_orcado
    FROM fato_orcado
    WHERE ano = 2026
    GROUP BY mes
),
realizado AS (
    SELECT
        mes,
        SUM(valor) AS total_realizado
    FROM fato_realizado
    WHERE ano = 2026
    GROUP BY mes
)
SELECT
    COALESCE(o.mes, r.mes) AS mes,
    COALESCE(o.total_orcado, 0) AS orcado,
    COALESCE(r.total_realizado, 0) AS realizado
FROM orcado o
FULL OUTER JOIN realizado r
    ON r.mes = o.mes
ORDER BY mes`;

  return response.map((item) => ({
    mes: item.mes,
    orcado: item.orcado,
    realizado: item.realizado,
  }));
};
