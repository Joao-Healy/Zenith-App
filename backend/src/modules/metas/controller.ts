import type { Request, Response } from "express";
import { atualizarMeta, criarMeta, excluirMeta, listarMetas, obterMeta } from "./service.js";

export async function criar(req: Request, res: Response) {
  res.status(201).json(await criarMeta(req.usuarioId!, req.body ?? {}));
}

export async function listar(req: Request, res: Response) {
  res.json(await listarMetas(req.usuarioId!, req.query.status));
}

export async function obter(req: Request, res: Response) {
  res.json(await obterMeta(String(req.params.id), req.usuarioId!));
}

export async function editar(req: Request, res: Response) {
  res.json(await atualizarMeta(String(req.params.id), req.usuarioId!, req.body ?? {}));
}

export async function excluir(req: Request, res: Response) {
  await excluirMeta(String(req.params.id), req.usuarioId!);
  res.status(204).send();
}
