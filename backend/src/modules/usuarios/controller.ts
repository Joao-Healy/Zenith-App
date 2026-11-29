// Controller: traduz HTTP <-> regra de negócio. A regra em si fica no service.
import type { Request, Response } from "express";
import { responderErro } from "../../utils/responderErro.js";
import { confirmarEmail } from "./confirmacaoEmail.js";
import { autenticarUsuario, cadastrarUsuario } from "./service.js";

export async function cadastrar(req: Request, res: Response) {
  try {
    return res.status(201).json(await cadastrarUsuario(req.body ?? {}));
  } catch (erro) {
    return responderErro(res, erro, "cadastro");
  }
}

export async function entrar(req: Request, res: Response) {
  try {
    return res.status(200).json(await autenticarUsuario(req.body ?? {}));
  } catch (erro) {
    return responderErro(res, erro, "login");
  }
}

export async function confirmar(req: Request, res: Response) {
  try {
    await confirmarEmail(req.query.token);
    return res.status(200).json({ mensagem: "E-mail confirmado." });
  } catch (erro) {
    return responderErro(res, erro, "confirmação de e-mail");
  }
}
