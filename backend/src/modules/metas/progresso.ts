import { prisma } from "../../lib/prisma.js";

// Único lugar que soma o progresso. A soma é feita pelo banco (não traz os registros).
export async function somarProgresso(usuarioId: string): Promise<Map<string, number>> {
  const somas = await prisma.registro.groupBy({
    by: ["metaId"],
    where: { meta: { usuarioId } },
    _sum: { valor: true },
  });
  // Float acumula erro (0.1 + 0.2 = 0.30000000000000004): arredonda a 2 casas.
  return new Map(somas.map((s) => [s.metaId, Math.round((s._sum.valor ?? 0) * 100) / 100]));
}
