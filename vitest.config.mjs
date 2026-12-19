import { defineConfig } from "vitest/config";
import { lerEnv } from "./tests/env.mjs";

// Disponibiliza DATABASE_URL (e cia.) aos arquivos de teste, lendo do
// .env.development local. O ambiente atual tem prioridade (no CI, as
// variáveis vêm do workflow).
const env = { ...lerEnv(), ...process.env };

export default defineConfig({
  test: {
    environment: "node",
    globalSetup: ["./tests/global-setup.mjs"],
    env,
  },
});
