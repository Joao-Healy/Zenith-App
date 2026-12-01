import { prisma } from "../../lib/prisma.js";

// Único lugar que calcula o progresso. A soma é feita pelo banco (não traz os registros).
export async function somarProgresso(usuarioId: string, metaId?: string): Promise<Map<string, number>> {
  const somas = await prisma.registro.groupBy({
    by: ["metaId"],
    where: { meta: { usuarioId }, ...(metaId && { metaId }) },
    _sum: { valor: true },
  });
  return new Map(somas.map((s) => [s.metaId, Number(s._sum.valor ?? 0)]));
}

// Arredonda para baixo: 99,9% ainda não é 100%.
export const calcularPercentual = (progresso: number, valorAlvo: number) =>
  Math.floor((progresso * 100) / valorAlvo + 1e-9);
