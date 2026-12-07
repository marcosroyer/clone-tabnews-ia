import { Suspense } from "react";
import Confetti from "./Confetti";

async function getTotalDeConteudos() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { next: { revalidate: 60 } },
    );
    return Number(response.headers.get("x-pagination-total-rows"));
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  const totalDeConteudos = await getTotalDeConteudos();

  if (totalDeConteudos === null) {
    return (
      <span>
        Total de conteúdos publicados no{" "}
        <a
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noopener noreferrer"
        >
          TabNews
        </a>
        : indisponível no momento
      </span>
    );
  }

  return (
    <span>
      {new Intl.NumberFormat("pt-BR").format(totalDeConteudos)} conteúdos
      publicados no{" "}
      <a
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        TabNews
      </a>
    </span>
  );
}

export default function HomePage() {
  return (
    <>
      <Confetti />
      <main>
        <h1>Site em obras</h1>
        <p>
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto.
        </p>
      </main>
      <footer>
        <Suspense fallback={<span>Carregando total de conteúdos…</span>}>
          <TotalDeConteudos />
        </Suspense>
      </footer>
    </>
  );
}
