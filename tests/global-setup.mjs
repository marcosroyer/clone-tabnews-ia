import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { lerEnv } from "./env.mjs";

// Porta fixa para o servidor de produção durante os testes.
// Deve seguir a mesma convenção de tests/home.test.js.
export const TEST_PORT = process.env.TEST_PORT ?? "3100";
export const BASE_URL = `http://localhost:${TEST_PORT}`;

async function esperarServidor(tentativas = 120) {
  for (let i = 0; i < tentativas; i++) {
    try {
      const response = await fetch(BASE_URL);
      if (response.status < 500) return;
    } catch {
      // servidor ainda não está pronto
    }
    await delay(250);
  }
  throw new Error(`Servidor não respondeu em ${BASE_URL}`);
}

export default async function setup() {
  // O servidor de produção não carrega .env.development (só o next dev
  // o faz): as variáveis são lidas manualmente. O ambiente atual tem
  // prioridade (no CI, as variáveis vêm do workflow).
  const env = { ...lerEnv(), ...process.env };

  const servidor = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "--port", TEST_PORT],
    { stdio: ["ignore", "inherit", "inherit"], env },
  );

  try {
    await esperarServidor();
  } catch (erro) {
    servidor.kill();
    throw erro;
  }

  // Desliga o servidor ao final de todos os testes.
  return async () => {
    servidor.kill();
    await new Promise((resolve) => {
      const timeout = setTimeout(resolve, 5000);
      servidor.once("exit", () => {
        clearTimeout(timeout);
        resolve();
      });
    });
  };
}
