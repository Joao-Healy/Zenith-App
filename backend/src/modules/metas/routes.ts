import { Router } from "express";
import { autenticar } from "../../middlewares/autenticar.js";
import { criar, editar, excluir, listar, obter } from "./controller.js";

const router = Router();

// Todas as rotas /metas exigem login.
router.use("/metas", autenticar);

/**
 * @openapi
 * /metas:
 *   get:
 *     summary: Lista as metas do usuário logado (RF-004)
 *     tags: [Metas]
 *     security: [{ token: [] }]
 *     parameters:
 *       - { in: query, name: status, schema: { type: string, enum: [ATIVA, CONCLUIDA, ARQUIVADA] } }
 *     responses:
 *       200: { description: Lista de metas com progresso e percentual }
 *       400: { description: Status inválido }
 *       401: { description: Sem token válido }
 *   post:
 *     summary: Cria uma meta
 *     tags: [Metas]
 *     security: [{ token: [] }]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/Meta" }
 *     responses:
 *       403: { description: Limite de metas ativas do plano gratuito (RN-003) }
 *       201: { description: Meta criada }
 *       400: { description: Dados inválidos }
 */
router.get("/metas", listar);
router.post("/metas", criar);

/**
 * @openapi
 * /metas/{id}:
 *   parameters:
 *     - { in: path, name: id, required: true, schema: { type: string } }
 *   get:
 *     summary: Busca uma meta
 *     tags: [Metas]
 *     security: [{ token: [] }]
 *     responses:
 *       200: { description: Meta }
 *       404: { description: Não existe ou é de outro usuário }
 *   put:
 *     summary: Edita uma meta
 *     tags: [Metas]
 *     security: [{ token: [] }]
 *     requestBody:
 *       description: Só os campos que mudam
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/Meta" }
 *     responses:
 *       200: { description: Meta atualizada }
 *       400: { description: Dados inválidos }
 *       403: { description: Reativar passaria do limite do plano }
 *       404: { description: Não existe ou é de outro usuário }
 *   delete:
 *     summary: Exclui a meta e os registros dela
 *     tags: [Metas]
 *     security: [{ token: [] }]
 *     responses:
 *       204: { description: Excluída }
 *       404: { description: Não existe ou é de outro usuário }
 */
router.get("/metas/:id", obter);
router.put("/metas/:id", editar);
router.delete("/metas/:id", excluir);

export default router;
