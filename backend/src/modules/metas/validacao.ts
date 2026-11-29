import { Categoria, StatusMeta } from "@prisma/client";
import { ErroHttp } from "../../errors/ErroHttp.js";
import { paraData, validarDia } from "../../utils/datas.js";
import { ehTextoNaoVazio, validarValor } from "../../utils/validacao.js";

const TAMANHO_MAXIMO_NOME = 100;
const TAMANHO_MAXIMO_UNIDADE = 20;

function validarOpcao<T extends string>(valor: unknown, opcoes: Record<string, T>, campo: string): T {
  const lista = Object.values(opcoes);
  if (!lista.includes(valor as T)) throw new ErroHttp(400, `${campo} deve ser: ${lista.join(", ")}.`);
  return valor as T;
}

const vazio = (valor: unknown) => valor === undefined || valor === null || valor === "";

export function validarMeta(dados: Record<string, unknown>) {
  const { nome, categoria, valorAlvo, unidade, prazo, status } = dados;

  if (!ehTextoNaoVazio(nome) || nome.trim().length > TAMANHO_MAXIMO_NOME) {
    throw new ErroHttp(400, `Informe um nome com até ${TAMANHO_MAXIMO_NOME} caracteres.`);
  }
  if (!vazio(unidade) && (typeof unidade !== "string" || unidade.trim().length > TAMANHO_MAXIMO_UNIDADE)) {
    throw new ErroHttp(400, `A unidade deve ter até ${TAMANHO_MAXIMO_UNIDADE} caracteres.`);
  }

  return {
    nome: nome.trim(),
    categoria: validarOpcao(categoria, Categoria, "A categoria"),
    valorAlvo: validarValor(valorAlvo, "o valor-alvo"),
    unidade: vazio(unidade) ? null : String(unidade).trim() || null,
    prazo: vazio(prazo) ? null : paraData(validarDia(prazo, "o prazo")),
    status: vazio(status) ? StatusMeta.ATIVA : validarOpcao(status, StatusMeta, "O status"),
  };
}

export function validarFiltroStatus(status: unknown) {
  return status === undefined ? undefined : validarOpcao(status, StatusMeta, "O status");
}
