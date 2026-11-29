import { Router } from "express";
import { autenticar } from "../../middlewares/autenticar.js";
import { gerarRelatorio } from "./service.js";

const router = Router();

/**
 * @openapi
 * /relatorios:
 *   get:
 *     summary: Evolução no período, comparada ao período anterior (RF-006)
 *     tags: [Relatórios]
 *     security: [{ token: [] }]
 *     parameters:
 *       - { in: query, name: dias, schema: { type: integer, enum: [7, 30, 90], default: 30 } }
 *     responses:
 *       200: { description: "Totais, séries por dia (7 e 30) ou semana (90) e comparação" }
 *       400: { description: Período inválido }
 *       401: { description: Sem token válido }
 */
router.get("/relatorios", autenticar, async (req, res) => {
  res.json(await gerarRelatorio(req.usuarioId!, req.query.dias));
});

export default router;
