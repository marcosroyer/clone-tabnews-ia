import { readFileSync } from "node:fs";

// Lê variáveis de um arquivo .env simples (CHAVE=VALOR por linha).
// Retorna {} se o arquivo não existir (ex.: no CI, onde as variáveis
// vêm do ambiente do workflow).
export function lerEnv(caminho = ".env.development") {
  try {
    const conteudo = readFileSync(caminho, "utf8");
    return Object.fromEntries(
      conteudo
        .split("\n")
        .filter((linha) => linha.trim() && !linha.startsWith("#"))
        .map((linha) => {
          const separador = linha.indexOf("=");
          return [
            linha.slice(0, separador).trim(),
            linha.slice(separador + 1).trim(),
          ];
        }),
    );
  } catch {
    return {};
  }
}
