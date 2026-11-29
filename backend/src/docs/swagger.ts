import { fileURLToPath } from "node:url";
import swaggerJsdoc from "swagger-jsdoc";

// Lê os comentários @openapi das rotas de cada módulo (.ts no dev, .js no build).
const modulos = fileURLToPath(new URL("../modules", import.meta.url)).replaceAll("\\", "/");

export const documentacao = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: { title: "Zenith API", version: "1.0.0" },
    components: {
      schemas: {
        Meta: {
          type: "object",
          properties: {
            nome: { type: "string", maxLength: 100 },
            categoria: { type: "string", enum: ["ESTUDOS", "TREINO", "TRABALHO", "SAUDE", "PRODUTIVIDADE", "OUTRA"] },
            valorAlvo: { type: "number", minimum: 0.01 },
            unidade: { type: "string", maxLength: 20, nullable: true },
            prazo: { type: "string", format: "date", nullable: true },
            status: { type: "string", enum: ["ATIVA", "CONCLUIDA", "ARQUIVADA"] },
          },
        },
      },
      securitySchemes: { token: { type: "http", scheme: "bearer", bearerFormat: "JWT" } },
    },
  },
  apis: [`${modulos}/*/routes.{ts,js}`],
});
