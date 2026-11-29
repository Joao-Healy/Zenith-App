import { prisma } from "../../lib/prisma.js";
import { hoje, paraData, paraDia, somarDias } from "../../utils/datas.js";
import { somarProgresso } from "../metas/progresso.js";
import { formatarMeta } from "../metas/service.js";
import { contarDiasSeguidos } from "./sequencia.js";

const QUANTIDADE_DE_RECENTES = 5;

// Poucas consultas, todas de uma vez e agregadas no banco (sem uma consulta por meta, o "N+1").
export async function buscarResumoDashboard(usuarioId: string) {
  const diaDeHoje = hoje();
  const doUsuario = { meta: { usuarioId } };
  const contarDesde = (dias: number) =>
    prisma.registro.count({ where: { ...doUsuario, data: { gte: paraData(somarDias(diaDeHoje, 1 - dias)) } } });

  const [metas, somas, ultimos7Dias, ultimos30Dias, diasComRegistro, recentes] = await Promise.all([
    prisma.meta.findMany({ where: { usuarioId }, orderBy: { criadoEm: "desc" } }),
    somarProgresso(usuarioId),
    contarDesde(7),
    contarDesde(30),
    prisma.registro.groupBy({ by: ["data"], where: doUsuario, orderBy: { data: "desc" } }),
    prisma.registro.findMany({
      where: doUsuario,
      orderBy: [{ data: "desc" }, { criadoEm: "desc" }],
      take: QUANTIDADE_DE_RECENTES,
      select: { id: true, metaId: true, valor: true, data: true, meta: { select: { nome: true, unidade: true } } },
    }),
  ]);

  const ativas = metas.filter((m) => m.status === "ATIVA");

  return {
    metas: {
      ativas: ativas.length,
      concluidas: metas.filter((m) => m.status === "CONCLUIDA").length,
    },
    registros: { ultimos7Dias, ultimos30Dias },
    diasSeguidos: contarDiasSeguidos(diasComRegistro.map((d) => paraDia(d.data)), diaDeHoje),
    evolucao: ativas.map((meta) => formatarMeta(meta, somas.get(meta.id) ?? 0)),
    recentes: recentes.map((r) => ({
      id: r.id,
      metaId: r.metaId,
      metaNome: r.meta.nome,
      unidade: r.meta.unidade,
      valor: Number(r.valor),
      data: paraDia(r.data),
    })),
  };
}
