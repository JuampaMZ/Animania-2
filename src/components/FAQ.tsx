export default function FAQ(){
  const items = [
    { q: "¿Cuánto dura la animación?", a: "Generalmente entre 1:30 y 2 horas, ajustable según la edad y cantidad de niños." },
    { q: "¿Llevan materiales?", a: "Sí, nos encargamos de todo el set de juegos y materiales temáticos." },
    { q: "¿Viajan al interior?", a: "Sí, coordinamos según fecha y distancia." },
    { q: "¿Qué pasa si llueve?", a: "Tenemos alternativas indoor y juegos que se adaptan a espacios reducidos. Si el clima complica, reprogramamos según disponibilidad." },
    { q: "¿La animación se adapta a la edad y cantidad de niños?", a: "Sí. Ajustamos juegos, duración y dinámicas según edades y cantidad de invitados. También podemos dividir en subgrupos para que todos participen." }
  ];
  return (
    <section id="faq" className="section">
      <div className="container">
        <h2>Preguntas frecuentes</h2>
        <p className="section-sub">Todo lo que te ayuda a decidir.</p>
        <div className="faq-list">
          {items.map((it, i) => (
            <details className="faq-item" key={i}>
              <summary className="faq-btn">
                <span>{it.q}</span>
                <span className="chevron faq-item2">▼</span>
              </summary>
              <div className="faq-content faq-item2">{it.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
