import type { NextFunction, Request, Response } from "express";
import { ErroHttp } from "../errors/ErroHttp.js";

export function rotaNaoEncontrada(_req: Request, res: Response) {
  res.status(404).json({ erro: "Rota não encontrada." });
}

// Único lugar que transforma erro em resposta. O Express 5 entrega aqui tudo o que
// uma rota async lançar, por isso os controllers não precisam de try/catch.
// Middleware de erro é reconhecido pelos 4 parâmetros.
export function tratarErros(erro: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (erro instanceof ErroHttp) {
    res.status(erro.status).json({ erro: erro.message });
    return;
  }
  // Erros do próprio Express (JSON quebrado, corpo grande demais) já trazem um status 4xx.
  const status = (erro as { status?: number } | null)?.status;
  if (status && status >= 400 && status < 500) {
    res.status(status).json({ erro: "Requisição inválida. Confira os dados enviados." });
    return;
  }
  console.error("Erro não tratado:", erro);
  res.status(500).json({ erro: "Erro interno do servidor." });
}
