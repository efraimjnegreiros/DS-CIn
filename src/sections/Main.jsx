export default function Main() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <span className="hero-tag">Olá, eu sou</span>
        <h1 className="hero-name">Efraim José Negreiros dos Santos</h1>

        <div className="hero-education">
          <div className="education-item">
            <span className="dot" />
            <div>
              <strong>Técnico em Desenvolvimento de Sistemas</strong>
              <p>IFPE • 2023 – 2025</p>
            </div>
          </div>

          <div className="education-item">
            <span className="dot" />
            <div>
              <strong>Sistemas de Informação</strong>
              <p>CIn/UFPE • 2026 – atual</p>
            </div>
          </div>
        </div>

        <div className="hero-interests">
          <p className="interests-label">Áreas de Interesse:</p>
          <div className="tags">
            <span className="tag">Engenharia de Software</span> <br></br>
            <span className="tag">Ciência de Dados</span> <br />
            <span className="tag">Inteligência Artificial</span> <br />
            <br />
          </div>
        </div>

        <a href="mailto:efraimjnegreiross@gmail.com" 
        className="hero-email" 
        style={{color:"#fff", textDecoration: "none"}}>
          Email: efraimjnegreiross@gmail.com
        </a>
      </div>
    </section>
  );
}