import { ErroHttp } from "../../errors/ErroHttp.js";
import { prisma } from "../../lib/prisma.js";
import { ehTextoNaoVazio } from "../../utils/validacao.js";
import { somarProgresso } from "./progresso.js";

const TAMANHO_MAXIMO_TEXTO = 100;
const selecaoMeta = { id: true, nome: true, categoria: true, valorAlvo: true, createdAt: true } as const;

function validarDadosMeta(dados: Record<string, unknown>) {
  const { nome, categoria, valorAlvo } = dados;

  if (
    !ehTextoNaoVazio(nome) ||
    !ehTextoNaoVazio(categoria) ||
    typeof valorAlvo !== "number" ||
    !Number.isFinite(valorAlvo) ||
    valorAlvo <= 0
  ) {
    throw new ErroHttp(400, "Informe nome, categoria e valorAlvo (número maior que zero).");
  }
  if (nome.trim().length > TAMANHO_MAXIMO_TEXTO || categoria.trim().length > TAMANHO_MAXIMO_TEXTO) {
    throw new ErroHttp(400, `Nome e categoria devem ter no máximo ${TAMANHO_MAXIMO_TEXTO} caracteres.`);
  }
  return { nome: nome.trim(), categoria: categoria.trim(), valorAlvo };
}

// Filtra SEMPRE por usuarioId: meta de outra pessoa é tratada como inexistente (404).
export async function obterMeta(id: string, usuarioId: string) {
  const meta = await prisma.meta.findFirst({ where: { id, usuarioId }, select: selecaoMeta });
  if (!meta) throw new ErroHttp(404, "Meta não encontrada.");
  const somas = await somarProgresso(usuarioId);
  return { ...meta, progresso: somas.get(meta.id) ?? 0 };
}

export async function listarMetas(usuarioId: string) {
  const [metas, somas] = await Promise.all([
    prisma.meta.findMany({ where: { usuarioId }, orderBy: { createdAt: "desc" }, select: selecaoMeta }),
    somarProgresso(usuarioId),
  ]);
  return metas.map((meta) => ({ ...meta, progresso: somas.get(meta.id) ?? 0 }));
}

export async function criarMeta(usuarioId: string, dados: Record<string, unknown>) {
  const meta = await prisma.meta.create({
    data: { ...validarDadosMeta(dados), usuarioId },
    select: selecaoMeta,
  });
  return { ...meta, progresso: 0 };
}

export async function atualizarMeta(id: string, usuarioId: string, dados: Record<string, unknown>) {
  const novosDados = validarDadosMeta(dados);
  await obterMeta(id, usuarioId);
  await prisma.meta.update({ where: { id, usuarioId }, data: novosDados });
  return obterMeta(id, usuarioId);
}

export async function excluirMeta(id: string, usuarioId: string) {
  await obterMeta(id, usuarioId);
  await prisma.meta.delete({ where: { id, usuarioId } });
}
