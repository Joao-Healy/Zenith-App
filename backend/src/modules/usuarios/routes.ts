import { Router } from "express";
import { cadastrar, confirmar, entrar } from "./controller.js";

// Os blocos @openapi geram a documentação em /docs.
const router = Router();

/**
 * @openapi
 * /usuarios:
 *   post:
 *     summary: Cadastra um usuário (RF-001)
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome, email, senha]
 *             properties:
 *               nome: { type: string, maxLength: 100, example: Pedro }
 *               email: { type: string, format: email, example: pedro@exemplo.com }
 *               senha: { type: string, minLength: 8, example: senha-segura-123 }
 *     responses:
 *       201: { description: "Criado: id, nome, email e criadoEm (nunca a senha)" }
 *       400: { description: Dados inválidos }
 *       409: { description: E-mail já cadastrado }
 */
router.post("/usuarios", cadastrar);

/**
 * @openapi
 * /usuarios/login:
 *   post:
 *     summary: Entra e devolve o token JWT (RF-002)
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, senha]
 *             properties:
 *               email: { type: string, format: email }
 *               senha: { type: string }
 *     responses:
 *       200: { description: Token e dados do usuário }
 *       400: { description: Faltam e-mail ou senha }
 *       401: { description: E-mail ou senha inválidos }
 */
router.post("/usuarios/login", entrar);

/**
 * @openapi
 * /usuarios/confirmar-email:
 *   get:
 *     summary: Confirma o e-mail pelo link enviado no cadastro
 *     tags: [Usuários]
 *     parameters:
 *       - { in: query, name: token, required: true, schema: { type: string } }
 *     responses:
 *       200: { description: E-mail confirmado }
 *       400: { description: Link inválido ou expirado }
 */
router.get("/usuarios/confirmar-email", confirmar);

export default router;
