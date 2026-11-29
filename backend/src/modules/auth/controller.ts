import type { Request, Response } from "express";
import { entrar } from "./login.js";
import { pedirRedefinicao, redefinirSenha } from "./senha.js";

export async function login(req: Request, res: Response) {
  res.json(await entrar(req.body ?? {}));
}

export function esqueciSenha(req: Request, res: Response) {
  pedirRedefinicao(req.body ?? {});
  res.json({ mensagem: "Se o e-mail estiver cadastrado, você receberá um link para redefinir a senha." });
}

export async function novaSenha(req: Request, res: Response) {
  await redefinirSenha(req.body ?? {});
  res.json({ mensagem: "Senha redefinida. Entre com a nova senha." });
}
