import { test } from "vitest";

// Teste propositalmente sem assertion: o runner do Vitest deixa passar
// (nada falha), mas a regra vitest/expect-expect do ESLint deve rejeitá-lo.
test("responde rapidinho", async () => {
  const response = await fetch(
    `http://localhost:${process.env.TEST_PORT ?? "3100"}/api/v1/status`,
  );
  console.log("status:", response.status);
});
