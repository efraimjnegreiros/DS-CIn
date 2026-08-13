export default function Portfolio() {
  return (
    <section id="portfolio" className="portfolio">
      <div className="portfolio-content">
        <span className="portfolio-tag">Portfólio</span>
        <h2 className="portfolio-title">Projetos desenvolvidos</h2>
        <div className="portfolio-grid">
          <a
            href="https://www.inoutsistema.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <h3 className="project-title">Sistema de Gestão Empresarial</h3>
            <p className="project-description">
              Desenvolvimento de um sistema completo de gestão empresarial.
            </p>
            <span className="project-link">Acessar projeto →</span>
          </a>

          <a
            href="https://medicamentosreactproducao-2.onrender.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <h3 className="project-title">Sistema de Gestão — Abrigo Cristo Redentor</h3>
            <p className="project-description">
              Desenvolvimento de um sistema de gestão de medicamentos para o abrigo Cristo Redentorm, durante um projeto de extensão no IFPE.
            </p>
            <span className="project-link">Acessar projeto →</span>
          </a>

          <a
            href="https://v0-recife-company-data.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <h3 className="project-title">Spot - Sistema de Tendência de Mercado</h3>
            <p className="project-description">
              Desenvolvimento de um sistema de sistema de inteligência de mercado na disciplina de CAD, no CIn-UFPE.
            </p>
            <span className="project-link">Acessar projeto →</span>
          </a>

<a
            href="https://github.com/ericsalmeida/projetoIP"
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <h3 className="project-title">PacIp - Releitura do PacMan no Mundo do Hora de Aventura.</h3>
            <p className="project-description">
              Desenvolvimento de um jogo na disciplina de Introdução a Programação, utilizando python, no CIn-UFPE.
            </p>
            <span className="project-link">Acessar projeto →</span>
          </a>

          
        </div>
      </div>
    </section>
  );
}