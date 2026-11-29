import { Router } from "express";
import { autenticar } from "../../middlewares/autenticar.js";
import { criar, editar, excluir, listar } from "./controller.js";

const router = Router();
const base = "/metas/:metaId/registros";

/**
 * @openapi
 * /metas/{metaId}/registros:
 *   parameters:
 *     - { in: path, name: metaId, required: true, schema: { type: string } }
 *   get:
 *     summary: Histórico de uma meta, do mais recente ao mais antigo (RF-005)
 *     tags: [Registros]
 *     security: [{ token: [] }]
 *     responses:
 *       200: { description: Registros }
 *       404: { description: Meta inexistente ou de outro usuário }
 *   post:
 *     summary: Registra progresso (data padrão = hoje)
 *     tags: [Registros]
 *     security: [{ token: [] }]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [valor]
 *             properties:
 *               valor: { type: number, minimum: 0.01 }
 *               data: { type: string, format: date }
 *               observacao: { type: string, maxLength: 200 }
 *     responses:
 *       201: { description: Registro criado }
 *       400: { description: Valor não positivo ou data futura }
 *       404: { description: Meta inexistente ou de outro usuário }
 */
router.get(base, autenticar, listar);
router.post(base, autenticar, criar);

/**
 * @openapi
 * /metas/{metaId}/registros/{id}:
 *   parameters:
 *     - { in: path, name: metaId, required: true, schema: { type: string } }
 *     - { in: path, name: id, required: true, schema: { type: string } }
 *   put:
 *     summary: Edita um registro (só os campos que mudam)
 *     tags: [Registros]
 *     security: [{ token: [] }]
 *     responses:
 *       200: { description: Registro atualizado }
 *       400: { description: Dados inválidos }
 *       404: { description: Não encontrado }
 *   delete:
 *     summary: Exclui um registro
 *     tags: [Registros]
 *     security: [{ token: [] }]
 *     responses:
 *       204: { description: Excluído }
 *       404: { description: Não encontrado }
 */
router.put(`${base}/:id`, autenticar, editar);
router.delete(`${base}/:id`, autenticar, excluir);

export default router;
