import express from "express";
import swaggerUi from "swagger-ui-express";
import { documentacao } from "./docs/swagger.js";
import { rotaNaoEncontrada, tratarErros } from "./middlewares/erros.js";
import authRouter from "./modules/auth/routes.js";
import dashboardRouter from "./modules/dashboard/routes.js";
import metasRouter from "./modules/metas/routes.js";
import registrosRouter from "./modules/registros/routes.js";
import relatoriosRouter from "./modules/relatorios/routes.js";
import usuariosRouter from "./modules/usuarios/routes.js";

export const app = express();
app.disable("x-powered-by"); // não anuncia a tecnologia do servidor

app.use(express.json());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(documentacao));
app.use(usuariosRouter);
app.use(authRouter);
app.use(metasRouter);
app.use(registrosRouter);
app.use(relatoriosRouter);
app.use(dashboardRouter);

app.use(rotaNaoEncontrada);
app.use(tratarErros);
