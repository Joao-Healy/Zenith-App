import express from "express";
import swaggerUi from "swagger-ui-express";
import { env } from "./config/env.js";
import dashboardRouter from "./routes/dashboard.js";
import metasRouter from "./routes/metas.js";
import { documentacao } from "./docs/swagger.js";
import usuariosRouter from "./modules/usuarios/routes.js";
import { rotaNaoEncontrada, tratarErros } from "./middlewares/tratarErros.js";

const app = express();

app.use(express.json());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(documentacao));
app.use(usuariosRouter);
app.use(dashboardRouter);
app.use(metasRouter);

app.use(rotaNaoEncontrada);
app.use(tratarErros);

app.listen(env.port, () => {
  console.log(`Zenith API rodando na porta ${env.port}`);
});
