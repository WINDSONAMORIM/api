import { prisma } from "../../lib/prisma.js";
import {
  ParamsAnual,
  ParamsAnualGrupo,
  ParamsAnualSubGrupo,
  ParamsGrupo,
  ParamsSubGrupo,
} from "../../schemas/input.schemas.js";
import { ResponseTendenciaMensal } from "../../schemas/response.schema.js";
import { tendenciaMensalPorSubGrupo } from "./queries/getTendenciaMensalPorSubGrupo.js";
import { tendenciaMensalPorGrupo } from "./queries/getTendenciaMensalPorGrupo.js";

export class TendeciaRepository {
  async getBudgetEvolution(params: ParamsAnual) {
    const result = await prisma.$queryRaw<ResponseTendenciaMensal[]>`
       WITH orcado AS (
        SELECT
            mes,
            SUM(valor) AS total_orcado
        FROM fato_orcado
        WHERE ano = ${params.ano}
        GROUP BY mes
    ),
    realizado AS (
        SELECT
            mes,
            SUM(valor) AS total_realizado
        FROM fato_realizado
        WHERE ano = ${params.ano}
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
    return result.map((item) => ({
      mes: item.mes,
      orcado: item.orcado,
      realizado: item.realizado,
    }));
  }

  async getTendenciaMensalPorGrupo(params: ParamsAnualGrupo) {
    const result = await prisma.$queryRaw<ResponseTendenciaMensal[]>`
    WITH orcado AS (
      SELECT
        f.mes,
        SUM(f.valor) AS total_orcado
      FROM fato_orcado f
      JOIN rubrica r  ON r.id_rubrica  = f.id_rubrica
      JOIN subgrupo s ON s.id_subgrupo = r.id_subgrupo
      WHERE f.ano = ${params.ano}
        AND s.id_grupo = ${params.id_grupo}
      GROUP BY f.mes
    ),
    realizado AS (
      SELECT
        f.mes,
        SUM(f.valor) AS total_realizado
      FROM fato_realizado f
      JOIN rubrica r  ON r.id_rubrica  = f.id_rubrica
      JOIN subgrupo s ON s.id_subgrupo = r.id_subgrupo
      WHERE f.ano = ${params.ano}
        AND s.id_grupo = ${params.id_grupo}
      GROUP BY f.mes
    )
    SELECT
      COALESCE(o.mes, r.mes) AS mes,
      COALESCE(o.total_orcado, 0) AS orcado,
      COALESCE(r.total_realizado, 0) AS realizado
    FROM orcado o
    FULL OUTER JOIN realizado r ON r.mes = o.mes
    ORDER BY mes`;

    return result.map((item) => ({
      mes: item.mes,
      orcado: item.orcado,
      realizado: item.realizado,
    }));
  }

  async getTendenciaMensalPorSubGrupo(params: ParamsAnualSubGrupo) {
    const result = await prisma.$queryRaw<ResponseTendenciaMensal[]>`
    WITH orcado AS (
      SELECT
        f.mes,
        SUM(f.valor) AS total_orcado
      FROM fato_orcado f
      JOIN rubrica r  ON r.id_rubrica  = f.id_rubrica
      JOIN subgrupo s ON s.id_subgrupo = r.id_subgrupo
      WHERE f.ano = ${params.ano}
        AND s.id_grupo = ${params.id_grupo}
        AND s.id_subgrupo = ${params.id_subgrupo}
      GROUP BY f.mes
    ),
    realizado AS (
      SELECT
        f.mes,
        SUM(f.valor) AS total_realizado
      FROM fato_realizado f
      JOIN rubrica r  ON r.id_rubrica  = f.id_rubrica
      JOIN subgrupo s ON s.id_subgrupo = r.id_subgrupo
      WHERE f.ano = ${params.ano}
        AND s.id_grupo = ${params.id_grupo}
        AND s.id_subgrupo = ${params.id_subgrupo}
      GROUP BY f.mes
    )
    SELECT
      COALESCE(o.mes, r.mes) AS mes,
      COALESCE(o.total_orcado, 0) AS orcado,
      COALESCE(r.total_realizado, 0) AS realizado
    FROM orcado o
    FULL OUTER JOIN realizado r ON r.mes = o.mes
    ORDER BY mes`;

    return result.map((item) => ({
      mes: item.mes,
      orcado: item.orcado,
      realizado: item.realizado,
    }));
  }
}
