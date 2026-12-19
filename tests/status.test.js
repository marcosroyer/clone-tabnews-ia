import { describe, expect, test } from "vitest";
import { Pool } from "pg";

// Porta fixa para o servidor de produção durante os testes.
// Deve seguir a mesma convenção de tests/global-setup.mjs.
const TEST_PORT = process.env.TEST_PORT ?? "3100";
const BASE_URL = `http://localhost:${TEST_PORT}`;

describe("GET /api/v1/status", () => {
  test("retorna 200 com data/hora e dados do banco de verdade", async () => {
    const response = await fetch(`${BASE_URL}/api/v1/status`);

    expect(response.status).toBe(200);

    const corpo = await response.json();

    // data e hora atual
    expect(corpo.updated_at).toBeDefined();
    const atualizadoEm = new Date(corpo.updated_at);
    expect(Number.isNaN(atualizadoEm.getTime())).toBe(false);

    // dados do banco, conferidos direto no Postgres
    const database = corpo.dependencies?.database;
    expect(database).toBeDefined();

    // conexão direta ao banco para conferir que a rota usa o banco real
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    try {
      const { rows } = await pool.query("SHOW server_version");
      const esperado = rows[0].server_version;
      expect(database.version).toBe(esperado);

      expect(database.max_connections).toBeGreaterThan(0);
      expect(database.opened_connections).toBeGreaterThanOrEqual(1);
    } finally {
      await pool.end();
    }
  });
});
