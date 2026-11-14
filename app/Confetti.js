"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Componente puramente decorativo e pesado: carregado só após a hidratação,
// fora do caminho crítico da primeira renderização.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confetti() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const updateDimensions = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight });

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    const timer = setTimeout(() => setVisible(false), 8000);

    return () => {
      window.removeEventListener("resize", updateDimensions);
      clearTimeout(timer);
    };
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <ReactConfetti
      width={dimensions.width}
      height={dimensions.height}
      numberOfPieces={200}
      recycle={false}
    />
  );
}
