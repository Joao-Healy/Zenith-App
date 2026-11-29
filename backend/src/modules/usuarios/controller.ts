// Controller: traduz HTTP <-> regra de negócio. A regra em si fica no service.
import type { Request, Response } from "express";
import { confirmarEmail } from "./confirmacaoEmail.js";
import { autenticarUsuario, cadastrarUsuario } from "./service.js";

export async function cadastrar(req: Request, res: Response) {
  res.status(201).json(await cadastrarUsuario(req.body ?? {}));
}

export async function entrar(req: Request, res: Response) {
  res.json(await autenticarUsuario(req.body ?? {}));
}

export async function confirmar(req: Request, res: Response) {
  await confirmarEmail(req.query.token);
  res.json({ mensagem: "E-mail confirmado." });
}
