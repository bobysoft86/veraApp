import { startProdServer } from "vinext/server/prod-server";

const port = Number.parseInt(process.env.PORT ?? "3000", 10);
const host = process.env.HOSTNAME ?? "0.0.0.0";

await startProdServer({
  port,
  host,
  outDir: new URL("./dist", import.meta.url).pathname,
});
