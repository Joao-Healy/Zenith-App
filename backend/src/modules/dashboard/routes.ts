import { Router } from "express";
import { autenticar } from "../../middlewares/autenticar.js";
import { resumo } from "./controller.js";

const router = Router();

/**
 * @openapi
 * /dashboard:
 *   get:
 *     summary: Resumo do usuário logado (RF-003)
 *     tags: [Dashboard]
 *     security: [{ token: [] }]
 *     responses:
 *       200: { description: "metas (ativas, concluidas), registros (7 e 30 dias), diasSeguidos, evolucao por meta ativa e recentes" }
 *       401: { description: Sem token válido }
 */
router.get("/dashboard", autenticar, resumo);

export default router;
