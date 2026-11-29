import type { Request, Response } from "express";
import { buscarResumoDashboard } from "./service.js";

export async function resumo(req: Request, res: Response) {
  res.json(await buscarResumoDashboard(req.usuarioId!));
}
