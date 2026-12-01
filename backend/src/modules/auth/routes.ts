import { Router } from "express";
import { esqueciSenha, login, novaSenha } from "./controller.js";

const router = Router();

/**
 * @openapi
 * /login:
 *   post:
 *     summary: Entra e devolve o token JWT (RF-002)
 *     tags: [Autenticação]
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
 *       401: { description: Credenciais incorretas ou acesso bloqueado (mesma mensagem) }
 */
router.post("/login", login);

/**
 * @openapi
 * /senha/esqueci:
 *   post:
 *     summary: Envia o link de redefinição de senha
 *     tags: [Autenticação]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema: { type: object, properties: { email: { type: string, format: email } } }
 *     responses:
 *       200: { description: Mesma resposta exista ou não a conta }
 *       400: { description: E-mail inválido }
 */
router.post("/senha/esqueci", esqueciSenha);

/**
 * @openapi
 * /senha/redefinir:
 *   post:
 *     summary: Troca a senha usando o token de uso único
 *     tags: [Autenticação]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema: { type: object, properties: { token: { type: string }, senha: { type: string, minLength: 8 } } }
 *     responses:
 *       200: { description: Senha trocada }
 *       400: { description: Senha curta, ou link inválido, usado ou expirado }
 */
router.post("/senha/redefinir", novaSenha);

export default router;
