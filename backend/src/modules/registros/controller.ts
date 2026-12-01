import type { Request, Response } from "express";
import { atualizarRegistro, criarRegistro, excluirRegistro, listarRegistros } from "./service.js";

const meta = (req: Request) => String(req.params.metaId);
const registro = (req: Request) => String(req.params.id);

export async function listar(req: Request, res: Response) {
  res.json(await listarRegistros(meta(req), req.usuarioId!));
}

export async function criar(req: Request, res: Response) {
  res.status(201).json(await criarRegistro(meta(req), req.usuarioId!, req.body ?? {}));
}

export async function editar(req: Request, res: Response) {
  res.json(await atualizarRegistro(registro(req), meta(req), req.usuarioId!, req.body ?? {}));
}

export async function excluir(req: Request, res: Response) {
  await excluirRegistro(registro(req), meta(req), req.usuarioId!);
  res.status(204).send();
}
