// A real Postgres 17 for local development, run from node_modules: no install or account needed.
// Data lives in .postgres/ (git-ignored). Matches DATABASE_URL in .env.example.
import EmbeddedPostgres from "embedded-postgres";
import { existsSync } from "node:fs";

const dataDir = new URL("../.postgres", import.meta.url).pathname;
const pg = new EmbeddedPostgres({ databaseDir: dataDir, user: "postgres", password: "postgres", port: 5433, persistent: true });

if (!existsSync(dataDir)) await pg.initialise();
await pg.start();
console.log("Local Postgres ready on 127.0.0.1:5433. Stop with Ctrl+C.");

const stop = async () => {
  await pg.stop();
  process.exit(0);
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
