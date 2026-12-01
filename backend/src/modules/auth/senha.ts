import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcrypt";
import { env } from "../../config/env.js";
import { MINUTOS_VALIDADE_REDEFINICAO, SALT_ROUNDS } from "../../config/regras.js";
import { ErroHttp } from "../../errors/ErroHttp.js";
import { emailService } from "../../lib/email.js";
import { prisma } from "../../lib/prisma.js";
import { ehEmailValido, normalizarEmail, validarSenha } from "../../utils/validacao.js";

// O banco guarda só o hash do token: quem ler o banco não consegue usar o link.
const resumir = (token: string) => createHash("sha256").update(token).digest("hex");

async function enviarLink(email: string) {
  const usuario = await prisma.usuario.findUnique({ where: { email } });
  if (!usuario) return;

  const token = randomBytes(32).toString("hex");
  await prisma.$transaction([
    // Pedir um link novo invalida os anteriores.
    prisma.redefinicaoSenha.deleteMany({ where: { usuarioId: usuario.id } }),
    prisma.redefinicaoSenha.create({
      data: {
        usuarioId: usuario.id,
        tokenHash: resumir(token),
        expiraEm: new Date(Date.now() + MINUTOS_VALIDADE_REDEFINICAO * 60_000),
      },
    }),
  ]);
  await emailService.enviar({
    para: usuario.email,
    assunto: "Redefina sua senha no Zenith",
    texto: `O link abaixo vale por ${MINUTOS_VALIDADE_REDEFINICAO} minutos:\n${env.appUrl}/redefinir-senha?token=${token}`,
  });
}

export function pedirRedefinicao(dados: Record<string, unknown>) {
  if (!ehEmailValido(dados.email)) throw new ErroHttp(400, "Informe um e-mail válido.");

  // Sem "await" de propósito: a resposta leva o mesmo tempo exista ou não a conta.
  void enviarLink(normalizarEmail(dados.email)).catch((erro) => {
    console.error("Falha ao enviar o link de redefinição:", (erro as Error).message);
  });
}

export async function redefinirSenha(dados: Record<string, unknown>) {
  const senha = validarSenha(dados.senha);
  const tokenHash = resumir(String(dados.token ?? ""));
  const senhaHash = await bcrypt.hash(senha, SALT_ROUNDS);

  await prisma.$transaction(async (tx) => {
    // Marca como usado e confere a validade num só comando: o token só funciona uma vez.
    const { count } = await tx.redefinicaoSenha.updateMany({
      where: { tokenHash, usadoEm: null, expiraEm: { gt: new Date() } },
      data: { usadoEm: new Date() },
    });
    if (count === 0) throw new ErroHttp(400, "Link inválido ou expirado. Peça um novo.");

    const { usuarioId } = await tx.redefinicaoSenha.findUniqueOrThrow({ where: { tokenHash } });
    await tx.usuario.update({
      where: { id: usuarioId },
      data: { senhaHash, tentativasFalhas: 0, bloqueadoAte: null },
    });
  });
}
