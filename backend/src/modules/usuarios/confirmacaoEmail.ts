import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";
import { ErroHttp } from "../../errors/ErroHttp.js";
import { emailService } from "../../lib/email.js";
import { prisma } from "../../lib/prisma.js";

// Chave diferente da usada no login: assim o link do e-mail não vale como sessão.
const SEGREDO_CONFIRMACAO = `${env.jwtSecret}:confirmar-email`;
const VALIDADE_LINK = "24h";
const ERRO_LINK = "Link de confirmação inválido ou expirado.";

export async function enviarConfirmacao(usuario: { id: string; nome: string; email: string }) {
  const token = jwt.sign({}, SEGREDO_CONFIRMACAO, {
    subject: usuario.id,
    expiresIn: VALIDADE_LINK,
  });
  const link = `${env.appUrl}/api/usuarios/confirmar-email?token=${token}`;

  await emailService.enviar({
    para: usuario.email,
    assunto: "Confirme seu e-mail no Zenith",
    texto: `Olá, ${usuario.nome}! Confirme seu e-mail em até 24 horas:\n${link}`,
  });
}

function lerUsuarioDoToken(token: unknown): string {
  try {
    const payload = jwt.verify(String(token), SEGREDO_CONFIRMACAO);
    if (typeof payload !== "string" && payload.sub) return payload.sub;
  } catch {
    // Token adulterado ou expirado: cai no erro abaixo.
  }
  throw new ErroHttp(400, ERRO_LINK);
}

export async function confirmarEmail(token: unknown) {
  const { count } = await prisma.usuario.updateMany({
    where: { id: lerUsuarioDoToken(token) },
    data: { emailConfirmado: true },
  });

  if (count === 0) {
    throw new ErroHttp(400, ERRO_LINK);
  }
}
