import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";
import { MAXIMO_TENTATIVAS_LOGIN, MINUTOS_DE_BLOQUEIO, SALT_ROUNDS, VALIDADE_SESSAO } from "../../config/regras.js";
import { ErroHttp } from "../../errors/ErroHttp.js";
import { prisma } from "../../lib/prisma.js";
import { ehEmailValido, normalizarEmail } from "../../utils/validacao.js";

// Hash descartável: usado quando o e-mail não existe, para o login levar o mesmo
// tempo nos dois casos e não revelar quais e-mails estão cadastrados.
const HASH_FALSO = bcrypt.hashSync("senha-descartavel", SALT_ROUNDS);

// A mesma mensagem para tudo (e-mail inexistente, senha errada, conta bloqueada).
const ERRO_LOGIN = `E-mail ou senha incorretos. Após ${MAXIMO_TENTATIVAS_LOGIN} tentativas, o acesso fica bloqueado por ${MINUTOS_DE_BLOQUEIO} minutos.`;

// Conta a tentativa ANTES de conferir a senha. O "increment" é atômico no banco,
// então várias requisições simultâneas não conseguem passar do limite.
async function registrarTentativa(id: string, bloqueadoAte: Date | null): Promise<number | null> {
  if (bloqueadoAte && bloqueadoAte > new Date()) return null;

  if (bloqueadoAte) {
    // Bloqueio vencido: zera uma única vez, mesmo com requisições simultâneas.
    await prisma.usuario.updateMany({
      where: { id, bloqueadoAte },
      data: { tentativasFalhas: 0, bloqueadoAte: null },
    });
  }

  const { tentativasFalhas } = await prisma.usuario.update({
    where: { id },
    data: { tentativasFalhas: { increment: 1 } },
    select: { tentativasFalhas: true },
  });
  return tentativasFalhas;
}

async function bloquear(id: string) {
  await prisma.usuario.updateMany({
    where: { id, bloqueadoAte: null },
    data: { bloqueadoAte: new Date(Date.now() + MINUTOS_DE_BLOQUEIO * 60_000) },
  });
}

export async function entrar(dados: Record<string, unknown>) {
  const { email, senha } = dados;
  if (!ehEmailValido(email) || typeof senha !== "string" || senha.length === 0) {
    throw new ErroHttp(400, "Informe e-mail e senha.");
  }

  const usuario = await prisma.usuario.findUnique({ where: { email: normalizarEmail(email) } });
  const tentativa = usuario ? await registrarTentativa(usuario.id, usuario.bloqueadoAte) : null;
  const senhaCorreta = await bcrypt.compare(senha, usuario?.senhaHash ?? HASH_FALSO);

  if (!usuario || tentativa === null) throw new ErroHttp(401, ERRO_LOGIN);

  if (!senhaCorreta || tentativa > MAXIMO_TENTATIVAS_LOGIN) {
    if (tentativa >= MAXIMO_TENTATIVAS_LOGIN) await bloquear(usuario.id);
    throw new ErroHttp(401, ERRO_LOGIN);
  }

  await prisma.usuario.update({ where: { id: usuario.id }, data: { tentativasFalhas: 0, bloqueadoAte: null } });

  // JWT: um "crachá" assinado pelo servidor. O front o envia a cada requisição.
  const token = jwt.sign({}, env.jwtSecret, { subject: usuario.id, expiresIn: VALIDADE_SESSAO });
  const { id, nome, criadoEm } = usuario;
  return { token, usuario: { id, nome, email: usuario.email, criadoEm } };
}
