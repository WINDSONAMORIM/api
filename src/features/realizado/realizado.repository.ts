import { prisma } from "../../lib/prisma.js";
import {
  ParamsAnual,
  ParamsAnualGrupo,
  ParamsAnualSubGrupo,
  ParamsMensal,
  ParamsMensalGrupo,
  ParamsMensalSubGrupo,
} from "../../schemas/input.schemas.js";
import { ResponseTotal } from "../../schemas/response.schema.js";
import {
  HistoryPorGrupo,
  RealizadoPorGrupo,
  RealizadoPorRubrica,
  RealizadoPorSubGrupo,
  realizadoSchemaTable,
} from "./realizado.schema.js";

export class RealizadoRepository {
  async getTotalRealizadoAnual(params: ParamsAnual) {
    const response = await prisma.$queryRaw<ResponseTotal[]>`
              SELECT COALESCE(SUM(valor), 0) as total 
                FROM fato_realizado fr
                JOIN dim_tempo dt ON dt.id_data = fr.id_data
                WHERE dt.ano = ${params.ano}`;
    return { total: response[0].total ?? 0 };
  }

  async getTotalRealizadoAnualPorGrupo(params: ParamsAnual) {
    return prisma.$queryRaw<RealizadoPorGrupo[]>`
    SELECT 
      g.id_grupo,
      g.descricao,
      SUM(r.valor) AS realizado
    FROM fato_realizado r
    JOIN dim_tempo dt ON dt.id_data = r.id_data
    JOIN rubrica rb ON rb.id_rubrica = r.id_rubrica
    JOIN subgrupo sg ON sg.id_subgrupo = rb.id_subgrupo
    JOIN grupo g ON g.id_grupo = sg.id_grupo
    WHERE dt.ano = ${params.ano}
    GROUP BY g.id_grupo, g.descricao
    ORDER BY g.id_grupo
  `;
  }

  async getTotalRealizadoAnualPorSubGrupo(params: ParamsAnualGrupo) {
    return prisma.$queryRaw<RealizadoPorSubGrupo[]>`
    SELECT 
     sg.id_grupo,
    sg.id_subgrupo,
     sg.descricao, 
      SUM(r.valor) AS realizado
    FROM fato_realizado r
    JOIN dim_tempo dt ON dt.id_data = r.id_data
    JOIN rubrica rb ON rb.id_rubrica = r.id_rubrica
    JOIN subgrupo sg ON sg.id_subgrupo = rb.id_subgrupo
    WHERE dt.ano = ${params.ano} AND sg.id_grupo = ${params.id_grupo}::varchar
    GROUP BY sg.id_grupo, sg.id_subgrupo, sg.descricao
    ORDER BY sg.id_grupo, sg.id_subgrupo
  `;
  }

  async getTotalRealizadoAnualPorRubrica(params: ParamsAnualSubGrupo) {
    return prisma.$queryRaw<RealizadoPorRubrica[]>`
       SELECT
        sg.id_grupo,
        sg.id_subgrupo,
        rb.id_rubrica,
        rb.descricao,
        SUM(r.valor) AS realizado
      FROM fato_realizado r
      JOIN dim_tempo dt
        ON dt.id_data = r.id_data
      JOIN rubrica rb
        ON rb.id_rubrica = r.id_rubrica
      JOIN subgrupo sg
        ON sg.id_subgrupo = rb.id_subgrupo
      WHERE dt.ano = ${params.ano}
        AND sg.id_grupo = ${params.id_grupo}::varchar
        AND sg.id_subgrupo = ${params.id_subgrupo}::varchar
      GROUP BY
        sg.id_grupo,
        sg.id_subgrupo,
        rb.id_rubrica,
        rb.descricao
      ORDER BY rb.id_rubrica
      `;
  }

  async getTotalRealizadoMensal(params: ParamsMensal) {
    const response = await prisma.$queryRaw<ResponseTotal[]>`
            SELECT COALESCE(SUM(fr.valor), 0) as total
                FROM fato_realizado fr
                JOIN dim_tempo dt ON dt.id_data = fr.id_data
                WHERE dt.ano = ${params.ano}
                AND dt.mes = ${params.mes}`;

    return { total: response[0]?.total ?? 0 };
  }

  async getTotalRealizadoMensalPorGrupo(params: ParamsMensal) {
    return prisma.$queryRaw<RealizadoPorGrupo[]>`
    SELECT 
      g.id_grupo,
      g.descricao,
      SUM(r.valor) AS realizado
    FROM fato_realizado r
    JOIN dim_tempo dt ON dt.id_data = r.id_data
    JOIN rubrica rb ON rb.id_rubrica = r.id_rubrica
    JOIN subgrupo sg ON sg.id_subgrupo = rb.id_subgrupo
    JOIN grupo g ON g.id_grupo = sg.id_grupo
    WHERE dt.ano = ${params.ano} AND dt.mes = ${params.mes}
    GROUP BY g.id_grupo, g.descricao
    ORDER BY g.id_grupo
  `;
  }

  async getTotalRealizadoMensalPorSubGrupo(params: ParamsMensalGrupo) {
    return prisma.$queryRaw<RealizadoPorSubGrupo[]>`
    SELECT 
     sg.id_grupo,
    sg.id_subgrupo,
     sg.descricao, 
      SUM(r.valor) AS realizado
    FROM fato_realizado r
    JOIN dim_tempo dt ON dt.id_data = r.id_data
    JOIN rubrica rb ON rb.id_rubrica = r.id_rubrica
    JOIN subgrupo sg ON sg.id_subgrupo = rb.id_subgrupo
    WHERE dt.ano = ${params.ano} AND dt.mes = ${params.mes} AND sg.id_grupo = ${params.id_grupo}::varchar
    GROUP BY sg.id_grupo, sg.id_subgrupo, sg.descricao
    ORDER BY sg.id_grupo, sg.id_subgrupo
  `;
  }

  async getTotalRealizadoMensalPorRubrica(params: ParamsMensalSubGrupo) {
    return prisma.$queryRaw<RealizadoPorRubrica[]>`
       SELECT
        sg.id_grupo,
        sg.id_subgrupo,
        rb.id_rubrica,
        rb.descricao,
        SUM(r.valor) AS realizado
      FROM fato_realizado r
      JOIN dim_tempo dt
        ON dt.id_data = r.id_data
      JOIN rubrica rb
        ON rb.id_rubrica = r.id_rubrica
      JOIN subgrupo sg
        ON sg.id_subgrupo = rb.id_subgrupo
      WHERE dt.ano = ${params.ano}
        AND dt.mes = ${params.mes}
        AND sg.id_grupo = ${params.id_grupo}::varchar
        AND sg.id_subgrupo = ${params.id_subgrupo}::varchar
      GROUP BY
        sg.id_grupo,
        sg.id_subgrupo,
        rb.id_rubrica,
        rb.descricao
      ORDER BY rb.id_rubrica
      `;
  }

  async getHistoryGrupo() {
    return prisma.$queryRaw<HistoryPorGrupo[]>`
    SELECT 
      g.descricao AS grupo,
      f.mes,
      SUM(f.valor) AS total
    FROM fato_realizado f
    JOIN rubrica r ON r.id_rubrica = f.id_rubrica
    JOIN subgrupo s ON s.id_subgrupo = r.id_subgrupo
    JOIN grupo g ON g.id_grupo = s.id_grupo
    WHERE f.ano = 2026
    GROUP BY g.descricao, f.mes
    ORDER BY f.mes, g.descricao`;
  }

  async insertIntoRealizado(data: realizadoSchemaTable[]) {
    return await prisma.fato_realizado.createMany({
      data,
    });
  }
}
