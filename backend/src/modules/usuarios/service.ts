import bcrypt from "bcrypt";
import { Prisma } from "@prisma/client";
import { SALT_ROUNDS } from "../../config/regras.js";
import { ErroHttp } from "../../errors/ErroHttp.js";
import { prisma } from "../../lib/prisma.js";
import {
  ehEmailValido,
  ehTextoNaoVazio,
  normalizarEmail,
  validarSenha,
} from "../../utils/validacao.js";
import { enviarConfirmacao } from "./confirmacaoEmail.js";

const TAMANHO_MAXIMO_NOME = 100;

function validarCadastro(dados: Record<string, unknown>) {
  const { nome, email, senha } = dados;

  if (!ehTextoNaoVazio(nome) || nome.trim().length > TAMANHO_MAXIMO_NOME) {
    throw new ErroHttp(400, `Informe um nome com até ${TAMANHO_MAXIMO_NOME} caracteres.`);
  }
  if (!ehEmailValido(email)) {
    throw new ErroHttp(400, "Informe um e-mail válido.");
  }
  return { nome: nome.trim(), email: normalizarEmail(email), senha: validarSenha(senha) };
}

async function salvarUsuario(dados: { nome: string; email: string; senhaHash: string }) {
  try {
    return await prisma.usuario.create({
      data: dados,
      select: { id: true, nome: true, email: true, criadoEm: true },
    });
  } catch (erro) {
    // P2002 = violação de unique (e-mail repetido). Cobre também a corrida
    // entre duas requisições simultâneas, que um findUnique prévio não pega.
    if (erro instanceof Prisma.PrismaClientKnownRequestError && erro.code === "P2002") {
      throw new ErroHttp(409, "E-mail já cadastrado.");
    }
    throw erro;
  }
}

export async function cadastrarUsuario(dados: Record<string, unknown>) {
  const { nome, email, senha } = validarCadastro(dados);

  // Hash: a senha vira um código irreversível; o banco nunca guarda a senha em si.
  const senhaHash = await bcrypt.hash(senha, SALT_ROUNDS);
  const usuario = await salvarUsuario({ nome, email, senhaHash });

  // A conta já existe: uma falha no e-mail não pode virar erro de cadastro.
  await enviarConfirmacao(usuario).catch((erro) => {
    console.error("Falha ao enviar o e-mail de confirmação:", erro);
  });

  return usuario;
}
