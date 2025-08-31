export default function Contact() {
  function Item({ href, icon, title, text }:{ href?: string; icon: string; title: string; text: string }){
    const inner = (
      <>
        <div className="icon" aria-hidden="true">
          <img src={icon} alt="" width={18} height={18} style={{display:"block"}} />
        </div>
        <div className="m100">
          <div><strong>{title}</strong></div>
          <div className="df">{text}</div>
        </div>
      </>
    );
    if (href){
      const external = href.startsWith("http");
      return (
        <a className="item" href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
          {inner}
        </a>
      );
    }
    return <div className="item">{inner}</div>;
  }

  return (
    <section id="contacto" className="section">
      <div className="container">
        <h2>Contacto</h2>
        <p className="muted">¡Hablemos! Respondemos rápido.</p>
        <div className="contact" style={{marginTop:"8px"}}>
          <Item icon="/icons/map.svg" title="Ubicación" text="Uruguay" />
          <Item icon="/icons/mail.svg" title="Email" text="animaniafiestasinfantiles@gmail.com" href="mailto:animaniafiestasinfantiles@gmail.com" />
          <Item icon="/icons/whatsapp.svg" title="WhatsApp" text="+598 99 147 600" href="https://wa.me/59899147600" />
          <Item icon="/icons/facebook.svg" title="Facebook" text="@Animaniaanimaciones" href="https://www.facebook.com/Animaniaanimaciones" />
          <Item icon="/icons/instagram.svg" title="Instagram" text="@animaniafiestasinfantiles" href="https://www.instagram.com/animaniafiestasinfantiles" />
        </div>
      </div>
    </section>
  );
}
