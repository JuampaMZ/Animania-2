import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="inner">
        <p className="muted">© {new Date().getFullYear()} Animanía. Todos los derechos reservados.</p>
        <div className="links">
          <Link href="/#tematicas">Temáticas</Link>
          <Link href="/#como-reservar">Cómo reservar</Link>
          <Link href="/#faq">FAQ</Link>
          <Link href="/#contacto">Contacto</Link>
        </div>
      </div>
    </footer>
  );
}
