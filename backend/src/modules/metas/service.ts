import type { Meta, Prisma } from "@prisma/client";
import { LIMITE_METAS_ATIVAS_GRATUITO } from "../../config/regras.js";
import { ErroHttp } from "../../errors/ErroHttp.js";
import { prisma } from "../../lib/prisma.js";
import { paraDia } from "../../utils/datas.js";
import { calcularPercentual, somarProgresso } from "./progresso.js";
import { validarFiltroStatus, validarMeta } from "./validacao.js";

// Formato que a API devolve: números (não Decimal), prazo como AAAA-MM-DD e o progresso.
export function formatarMeta(meta: Meta, progresso: number) {
  const { id, nome, categoria, unidade, status, criadoEm, prazo } = meta;
  const valorAlvo = Number(meta.valorAlvo);
  return {
    id, nome, categoria, valorAlvo, unidade, status, criadoEm,
    prazo: prazo ? paraDia(prazo) : null,
    progresso,
    percentual: calcularPercentual(progresso, valorAlvo),
  };
}

// Filtra SEMPRE por usuarioId: meta de outra pessoa é tratada como inexistente (404).
export async function buscarMetaDoUsuario(id: string, usuarioId: string): Promise<Meta> {
  const meta = await prisma.meta.findFirst({ where: { id, usuarioId } });
  if (!meta) throw new ErroHttp(404, "Meta não encontrada.");
  return meta;
}

// RN-003. É a única parte de Metas que olha o plano (RF-007 é um requisito separado).
async function exigirVagaDeMetaAtiva(tx: Prisma.TransactionClient, usuarioId: string) {
  // Escrever na linha do usuário a trava até o fim da transação: criações
  // simultâneas esperam a vez e não conseguem furar o limite.
  const { plano } = await tx.usuario.update({
    where: { id: usuarioId },
    data: { atualizadoEm: new Date() },
    select: { plano: true },
  });
  if (plano !== "GRATUITO") return;

  const ativas = await tx.meta.count({ where: { usuarioId, status: "ATIVA" } });
  if (ativas >= LIMITE_METAS_ATIVAS_GRATUITO) {
    throw new ErroHttp(
      403,
      `O plano gratuito permite até ${LIMITE_METAS_ATIVAS_GRATUITO} metas ativas. Conclua ou arquive uma meta, ou faça upgrade para o plano Pro.`,
    );
  }
}

export async function listarMetas(usuarioId: string, status?: unknown) {
  const filtro = validarFiltroStatus(status);
  const [metas, somas] = await Promise.all([
    prisma.meta.findMany({ where: { usuarioId, ...(filtro && { status: filtro }) }, orderBy: { criadoEm: "desc" } }),
    somarProgresso(usuarioId),
  ]);
  return metas.map((meta) => formatarMeta(meta, somas.get(meta.id) ?? 0));
}

export async function obterMeta(id: string, usuarioId: string) {
  const [meta, somas] = await Promise.all([buscarMetaDoUsuario(id, usuarioId), somarProgresso(usuarioId, id)]);
  return formatarMeta(meta, somas.get(id) ?? 0);
}

export async function criarMeta(usuarioId: string, dados: Record<string, unknown>) {
  const novaMeta = validarMeta({ ...dados, status: "ATIVA" });
  const meta = await prisma.$transaction(async (tx) => {
    await exigirVagaDeMetaAtiva(tx, usuarioId);
    return tx.meta.create({ data: { ...novaMeta, usuarioId } });
  });
  return formatarMeta(meta, 0);
}

// Aceita só os campos que mudaram: o restante vem da meta atual.
export async function atualizarMeta(id: string, usuarioId: string, dados: Record<string, unknown>) {
  const atual = await buscarMetaDoUsuario(id, usuarioId);
  const novosDados = validarMeta({
    ...atual,
    valorAlvo: Number(atual.valorAlvo),
    prazo: atual.prazo && paraDia(atual.prazo),
    ...dados,
  });

  await prisma.$transaction(async (tx) => {
    if (atual.status !== "ATIVA" && novosDados.status === "ATIVA") {
      await exigirVagaDeMetaAtiva(tx, usuarioId);
    }
    await tx.meta.update({ where: { id, usuarioId }, data: novosDados });
  });
  return obterMeta(id, usuarioId);
}

export async function excluirMeta(id: string, usuarioId: string) {
  const { count } = await prisma.meta.deleteMany({ where: { id, usuarioId } });
  if (count === 0) throw new ErroHttp(404, "Meta não encontrada.");
}
