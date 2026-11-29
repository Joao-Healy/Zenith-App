import { prisma } from "../../lib/prisma.js";
import { somarProgresso } from "../metas/progresso.js";

export async function buscarResumoDashboard(usuarioId: string) {
  const [metas, somas, totalRegistros] = await Promise.all([
    prisma.meta.findMany({ where: { usuarioId }, select: { id: true, valorAlvo: true } }),
    somarProgresso(usuarioId),
    prisma.registro.count({ where: { meta: { usuarioId } } }),
  ]);

  const total = metas.length;
  const concluidas = metas.filter((m) => (somas.get(m.id) ?? 0) >= Number(m.valorAlvo)).length;
  const progressoGeral = total > 0 ? Math.round((concluidas / total) * 100) : 0;

  return {
    metas: { total, concluidas, emAndamento: total - concluidas },
    registros: { total: totalRegistros },
    progressoGeral,
  };
}
