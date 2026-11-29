import type { Registro } from "@prisma/client";
import { ErroHttp } from "../../errors/ErroHttp.js";
import { prisma } from "../../lib/prisma.js";
import { hoje, paraData, paraDia, validarDia } from "../../utils/datas.js";
import { validarValor } from "../../utils/validacao.js";
import { buscarMetaDoUsuario } from "../metas/service.js";

const TAMANHO_MAXIMO_OBSERVACAO = 200;
// shortcut: o histórico traz só os mais recentes; paginar quando alguém passar disso.
const MAXIMO_NO_HISTORICO = 200;

export function formatarRegistro({ id, metaId, valor, data, observacao, criadoEm }: Registro) {
  return { id, metaId, valor: Number(valor), data: paraDia(data), observacao, criadoEm };
}

function validarRegistro(dados: Record<string, unknown>) {
  const { observacao } = dados;
  const dia = dados.data === undefined ? hoje() : validarDia(dados.data, "a data");

  if (dia > hoje()) throw new ErroHttp(400, "A data não pode ser futura.");
  if (observacao !== undefined && observacao !== null && typeof observacao !== "string") {
    throw new ErroHttp(400, "A observação deve ser um texto.");
  }
  const texto = observacao?.trim() ?? "";
  if (texto.length > TAMANHO_MAXIMO_OBSERVACAO) {
    throw new ErroHttp(400, `A observação deve ter até ${TAMANHO_MAXIMO_OBSERVACAO} caracteres.`);
  }

  return { valor: validarValor(dados.valor, "o valor"), data: paraData(dia), observacao: texto || null };
}

// Toda operação começa conferindo que a meta é do usuário do token.
export async function listarRegistros(metaId: string, usuarioId: string) {
  await buscarMetaDoUsuario(metaId, usuarioId);
  const registros = await prisma.registro.findMany({
    where: { metaId },
    orderBy: [{ data: "desc" }, { criadoEm: "desc" }],
    take: MAXIMO_NO_HISTORICO,
  });
  return registros.map(formatarRegistro);
}

export async function criarRegistro(metaId: string, usuarioId: string, dados: Record<string, unknown>) {
  await buscarMetaDoUsuario(metaId, usuarioId);
  const registro = await prisma.registro.create({ data: { ...validarRegistro(dados), metaId } });
  return formatarRegistro(registro);
}

async function buscarRegistro(id: string, metaId: string, usuarioId: string) {
  const registro = await prisma.registro.findFirst({ where: { id, metaId, meta: { usuarioId } } });
  if (!registro) throw new ErroHttp(404, "Registro não encontrado.");
  return registro;
}

// Aceita só os campos que mudaram: o restante vem do registro atual.
export async function atualizarRegistro(id: string, metaId: string, usuarioId: string, dados: Record<string, unknown>) {
  const atual = await buscarRegistro(id, metaId, usuarioId);
  const novos = validarRegistro({ ...formatarRegistro(atual), ...dados });
  return formatarRegistro(await prisma.registro.update({ where: { id }, data: novos }));
}

export async function excluirRegistro(id: string, metaId: string, usuarioId: string) {
  const { count } = await prisma.registro.deleteMany({ where: { id, metaId, meta: { usuarioId } } });
  if (count === 0) throw new ErroHttp(404, "Registro não encontrado.");
}
