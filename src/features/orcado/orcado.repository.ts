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
  OrcadoPorGrupo,
  OrcadoPorRubrica,
  OrcadoPorSubGrupo,
} from "./orcado.schema.js";

export class OrcadoRepository {
  async getTotalOrcadoAnual(params: ParamsAnual) {
    const response = await prisma.$queryRaw<ResponseTotal[]>`
             SELECT COALESCE(SUM(valor), 0) as total 
               FROM fato_orcado fo
               JOIN dim_tempo dt ON dt.id_data = fo.id_data
               WHERE dt.ano = ${params.ano}`;

    return { total: response[0].total ?? 0 };
  }

  async getTotalOrcadoAnualPorGrupo(params: ParamsAnual) {
    return prisma.$queryRaw<OrcadoPorGrupo[]>`
    SELECT 
      g.id_grupo,
      g.descricao,
      SUM(o.valor) AS orcado
    FROM fato_orcado o
    JOIN dim_tempo dt ON dt.id_data = o.id_data
    JOIN rubrica rb ON rb.id_rubrica = o.id_rubrica
    JOIN subgrupo sg ON sg.id_subgrupo = rb.id_subgrupo
    JOIN grupo g ON g.id_grupo = sg.id_grupo
    WHERE dt.ano = ${params.ano}
    GROUP BY g.id_grupo, g.descricao
    ORDER BY g.id_grupo
  `;
  }

  async getTotalOrcadoAnualPorSubGrupo(params: ParamsAnualGrupo) {
    return prisma.$queryRaw<OrcadoPorSubGrupo[]>`
    SELECT
      sg.id_grupo,
      sg.id_subgrupo,
      sg.descricao,
      SUM(o.valor) AS orcado
    FROM fato_orcado o
    JOIN dim_tempo dt ON dt.id_data = o.id_data
    JOIN rubrica rb ON rb.id_rubrica = o.id_rubrica
    JOIN subgrupo sg ON sg.id_subgrupo = rb.id_subgrupo
    WHERE dt.ano = ${params.ano} AND sg.id_grupo = ${params.id_grupo}::varchar
    GROUP BY sg.id_grupo, sg.id_subgrupo, sg.descricao
    ORDER BY sg.id_subgrupo
  `;
  }

  async getTotalOrcadoAnualPorRubrica(params: ParamsAnualSubGrupo) {
    return prisma.$queryRaw<OrcadoPorRubrica[]>`
     SELECT
      sg.id_grupo,
      sg.id_subgrupo,
      rb.id_rubrica,
      rb.descricao,
      SUM(o.valor) AS orcado
    FROM fato_orcado o
    JOIN dim_tempo dt
      ON dt.id_data = o.id_data
    JOIN rubrica rb
      ON rb.id_rubrica = o.id_rubrica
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

  async getTotalOrcadoMensal(params: ParamsMensal) {
    const response = await prisma.$queryRaw<ResponseTotal[]>`
          SELECT COALESCE(SUM(fo.valor), 0) as total
            FROM fato_orcado fo
            JOIN dim_tempo dt ON dt.id_data = fo.id_data
            WHERE dt.ano = ${params.ano}
            AND dt.mes = ${params.mes}`;

    return { total: response[0]?.total ?? 0 };
  }

  async getTotalOrcadoMensalPorGrupo(params: ParamsMensal) {
    return prisma.$queryRaw<OrcadoPorGrupo[]>`
    SELECT 
      g.id_grupo,
      g.descricao,
      SUM(o.valor) AS orcado
    FROM fato_orcado o
    JOIN dim_tempo dt ON dt.id_data = o.id_data
    JOIN rubrica rb ON rb.id_rubrica = o.id_rubrica
    JOIN subgrupo sg ON sg.id_subgrupo = rb.id_subgrupo
    JOIN grupo g ON g.id_grupo = sg.id_grupo
    WHERE dt.ano = ${params.ano} AND dt.mes = ${params.mes}
    GROUP BY g.id_grupo, g.descricao
    ORDER BY g.id_grupo
  `;
  }

  async getTotalOrcadoMensalPorSubGrupo(params: ParamsMensalGrupo) {
    return prisma.$queryRaw<OrcadoPorSubGrupo[]>`
    SELECT
      sg.id_grupo,
      sg.id_subgrupo,
      sg.descricao,
      SUM(o.valor) AS orcado
    FROM fato_orcado o
    JOIN dim_tempo dt ON dt.id_data = o.id_data
    JOIN rubrica rb ON rb.id_rubrica = o.id_rubrica
    JOIN subgrupo sg ON sg.id_subgrupo = rb.id_subgrupo
    WHERE dt.ano = ${params.ano} AND dt.mes = ${params.mes} AND sg.id_grupo = ${params.id_grupo}::varchar
    GROUP BY sg.id_grupo, sg.id_subgrupo, sg.descricao
    ORDER BY sg.id_subgrupo
  `;
  }

  async getTotalOrcadoMensalPorRubrica(params: ParamsMensalSubGrupo) {
    return prisma.$queryRaw<OrcadoPorRubrica[]>`
     SELECT
      sg.id_grupo,
      sg.id_subgrupo,
      rb.id_rubrica,
      rb.descricao,
      SUM(o.valor) AS orcado
    FROM fato_orcado o
    JOIN dim_tempo dt
      ON dt.id_data = o.id_data
    JOIN rubrica rb
      ON rb.id_rubrica = o.id_rubrica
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
}
