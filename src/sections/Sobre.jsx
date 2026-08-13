export default function Sobre() {
  return (
    <section id="sobre" className="sobre">
      <div className="sobre-content">
        <span className="sobre-tag">Sobre mim</span>
        <h2 className="sobre-title">Um pouco da minha trajetória</h2>

        <p className="sobre-text">
          Desde o curso técnico integrado ao ensino médio, sempre tive interesse
          na engenharia de software, na matemática, na inteligência artificial
          e na ciência de dados.
        </p>

        <div className="sobre-grid">
          <div className="sobre-block">
            <p className="block-label">Habilidades Técnicas</p>
            <div className="block-list">
              <span className="pill pill-skill">JavaScript</span>
              <span className="pill pill-skill">Python</span>
              <span className="pill pill-skill">SQL</span>
            </div>
          </div>

          <div className="sobre-block">
            <p className="block-label">Interesses em Tecnologia</p>
            <div className="block-list">
              <span className="pill pill-interest">Ciência de Dados</span>
              <span className="pill pill-interest">IoT</span>
              <span className="pill pill-interest">Inteligência Artificial</span>
            </div>
          </div>

          <div className="sobre-block sobre-block-full">
            <p className="block-label">Objetivos Profissionais</p>
            <ul className="objectives-list">
              <li>Atuar com Engenharia de Software</li>
              <li>Crescer em Inteligência Artificial, agentes de IA, Ciência de Dados e IoT</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}