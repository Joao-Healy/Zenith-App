import type { Request, Response } from "express";
import { gerarRelatorio } from "./service.js";

export async function relatorio(req: Request, res: Response) {
  res.json(await gerarRelatorio(req.usuarioId!, req.query.dias));
}
