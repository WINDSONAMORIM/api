import { prisma } from "../../../lib/prisma.js";
import { ParamsMensalSubGrupo } from "../../../schemas/input.schemas.js";
import { ResponseTopExcedeOrcado } from "../../../schemas/response.schema.js";

export const topMensalRubricaExecedeOrcado = async (
  params: ParamsMensalSubGrupo,
): Promise<ResponseTopExcedeOrcado[]> => {
  const response = await prisma.$queryRaw<ResponseTopExcedeOrcado[]>`
    WITH orcado AS (
    SELECT
        rb.id_rubrica,
        SUM(o.valor) AS total_orcado
    FROM fato_orcado o
    JOIN dim_tempo dt
        ON dt.id_data = o.id_data
    JOIN rubrica rb
        ON rb.id_rubrica = o.id_rubrica
    JOIN subgrupo sg
        ON sg.id_subgrupo = rb.id_subgrupo
    WHERE dt.ano = ${params.ano}
      AND dt.mes = ${params.mes}
      AND sg.id_grupo = ${params.id_grupo}
      AND sg.id_subgrupo = ${params.id_subgrupo}
    GROUP BY rb.id_rubrica
),
realizado AS (
    SELECT
        rb.id_rubrica,
        SUM(r.valor) AS total_realizado
    FROM fato_realizado r
    JOIN dim_tempo dt
        ON dt.id_data = r.id_data
    JOIN rubrica rb
        ON rb.id_rubrica = r.id_rubrica
    JOIN subgrupo sg
        ON sg.id_subgrupo = rb.id_subgrupo
    WHERE dt.ano = ${params.ano}
      AND dt.mes = ${params.mes}
      AND sg.id_grupo = ${params.id_grupo}
      AND sg.id_subgrupo = ${params.id_subgrupo}
    GROUP BY rb.id_rubrica
)
SELECT
    r.id_rubrica,
    rb.id_subgrupo,
    sg.id_grupo,
    rb.descricao,
    COALESCE(o.total_orcado, 0) AS orcado,
    r.total_realizado AS realizado,
    (r.total_realizado - COALESCE(o.total_orcado, 0)) AS diferenca,
    CASE
        WHEN COALESCE(o.total_orcado, 0) = 0
             AND r.total_realizado > 0
            THEN 100
        WHEN COALESCE(o.total_orcado, 0) = 0
            THEN 0
        ELSE ROUND(
            ((r.total_realizado / o.total_orcado) * 100)::numeric,
            2
        )::float
    END AS perc
FROM realizado r
LEFT JOIN orcado o
    ON o.id_rubrica = r.id_rubrica
JOIN rubrica rb
    ON rb.id_rubrica = r.id_rubrica
JOIN subgrupo sg
    ON sg.id_subgrupo = rb.id_subgrupo
ORDER BY diferenca DESC
LIMIT 5`;
  return response.map((item) => ({
    id_grupo: item.id_grupo,
    id_subgrupo: item.id_subgrupo,
    id_rubrica: item.id_rubrica,
    descricao: item.descricao,
    orcado: item.orcado,
    realizado: item.realizado,
    diferenca: item.diferenca,
    perc: item.perc,
  }));
};
