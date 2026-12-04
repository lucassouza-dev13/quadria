import { app } from "./app.js";
import { env } from "./config/env.js";

app.listen(env.PORT, () => {
  console.log(
    `Quadria API rodando em http://localhost:${env.PORT}`
  );

  console.log(`Ambiente: ${env.NODE_ENV}`);
});