"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((v) => !v);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a")) setOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <header className="site-header">
      <div className="inner">
        <Link href="/" className="brand" aria-label="Animania - Ir al inicio">
        <div className="margi">
          <Image
            src="/logo.png"
            alt="Animania"
            width={36}
            height={36}
            priority
          />
          </div>
          <div>
          <Image
            src="/logo-only-letters.png"
            alt="Animania"
            width={140}
            height={36}
            priority
          />
          </div>
        </Link>

        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={toggle}
        >
          {open ? "✕" : "☰"} <span className="sr-only">Menú</span>
        </button>

        <nav
          id="primary-nav"
          className={"nav " + (open ? "open" : "")}
          aria-label="Navegación principal"
        >

          <Link href="/#tematicas">Temáticas</Link>
          <Link href="/#como-reservar">Cómo reservar</Link>
          <Link href="/#opiniones">Opiniones</Link>
          <Link href="/#faq">Preguntas frecuentes</Link>
          <Link href="/#contacto">Contacto</Link>

        </nav>
      </div>
    </header>
  );
}
