import { Pool } from "pg";

export const dynamic = "force-dynamic";

// Pool no escopo do módulo: uma única piscina de conexões por processo,
// reutilizada entre as requisições.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function GET() {
  try {
    const [versao, maximoConexoes, conexoesAbertas] = await Promise.all([
      pool.query("SHOW server_version"),
      pool.query("SHOW max_connections"),
      pool.query(
        "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = current_database()",
      ),
    ]);

    return Response.json({
      updated_at: new Date().toISOString(),
      dependencies: {
        database: {
          // Erro proposital para validar o teste E2E no CI.
          version: "PostgreSQL 42.0.0 (versão errada de propósito)",
          max_connections: Number(maximoConexoes.rows[0].max_connections),
          opened_connections: conexoesAbertas.rows[0].total,
        },
      },
    });
  } catch (erro) {
    return Response.json(
      { error: "Falha ao consultar o banco de dados" },
      { status: 503 },
    );
  }
}
