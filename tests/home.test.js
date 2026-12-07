import { describe, expect, test } from "vitest";

// Porta fixa para o servidor de produção durante os testes.
// Deve seguir a mesma convenção de tests/global-setup.mjs.
const TEST_PORT = process.env.TEST_PORT ?? "3100";
const BASE_URL = `http://localhost:${TEST_PORT}`;

describe("página inicial (servidor de produção)", () => {
  test('retorna 200 e mostra "Em construção"', async () => {
    const response = await fetch(BASE_URL);

    expect(response.status).toBe(200);

    const html = await response.text();
    expect(html).toContain("Em construção");
  });

  test("endereço inexistente retorna 404", async () => {
    const response = await fetch(`${BASE_URL}/rota-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
