function templateHome() {
  return `
    <!-- HERO -->
        <section class="hero">
            <div class="hero__content">
                <h1 class="hero__title">Cada raiz planta um futuro.</h1>
                <p class="hero__subtitle">
                    Trabalhamos com comunidades da Amazônia para recuperar áreas degradadas,
                    proteger nascentes e formar guardiões da floresta — um hectare de cada vez.
                </p>
                <div class="hero__actions">
                    <a href="doacao.html" class="btn btn--primary">Doe agora</a>
                    <a href="voluntarios.html" class="btn btn--ghost">Seja voluntário</a>
                </div>
            </div>
        </section>

        <!-- IMPACTO -->
        <section class="impacto" aria-label="Nosso impacto em números">
            <ul class="impacto__grid">
                <li class="impacto__item">
                    <span class="impacto__numero">18.400</span>
                    <span class="impacto__label">mudas plantadas</span>
                </li>
                <li class="impacto__item">
                    <span class="impacto__numero">312</span>
                    <span class="impacto__label">hectares em recuperação</span>
                </li>
                <li class="impacto__item">
                    <span class="impacto__numero">47</span>
                    <span class="impacto__label">comunidades parceiras</span>
                </li>
                <li class="impacto__item">
                    <span class="impacto__numero">960</span>
                    <span class="impacto__label">voluntários ativos</span>
                </li>
            </ul>
        </section>

        <!-- SOBRE / MEIO AMBIENTE -->
        <section class="sobre">
            <div class="sobre__conteudo">
                <h2 class="sobre__titulo">O meio ambiente é a nossa casa</h2>
                <p class="sobre__texto">
                    Florestas, rios, animais, ar e solo fazem parte de um equilíbrio essencial
                    para a vida. Preservar a natureza começa com pequenas atitudes: economizar
                    água, reduzir o desperdício, reciclar e evitar a poluição.
                </p>
                <p class="sobre__texto">
                    Cada escolha faz diferença — e quando fazemos a nossa parte, contribuímos
                    para construir um futuro mais limpo, saudável e sustentável. O futuro do
                    planeta também está em nossas mãos.
                </p>
                <a id="historia"  href="sobre.html" class="link-seta">Conheça nossa história</a>
            </div>
        </section>

        <!-- PROJETOS EM DESTAQUE -->
        <section class="projetos">
            <div class="projetos__cabecalho">
                <h2 class="projetos__titulo">Projetos em andamento</h2>
                <a href="projetos.html" class="link-seta">Ver todos os projetos</a>
            </div>

            <ul class="projetos__grid">
                <li class="card-projeto">
                    <div class="card-projeto__corpo">
                        <span class="card-projeto__categoria">Bacia do Rio Maracaçumé</span>
                        <h3 class="card-projeto__titulo">Nascentes Protegidas</h3>
                        <p class="card-projeto__texto">
                            Recuperação de matas ciliares para garantir água limpa a 12 comunidades ribeirinhas.
                        </p>
                        <div class="card-projeto__progresso" role="progressbar" aria-valuenow="68" aria-valuemin="0"
                            aria-valuemax="100">
                            <div class="card-projeto__barra" style="width: 68%;"></div>
                        </div>
                        <span class="card-projeto__meta">68% da meta arrecadada</span>
                    </div>
                </li>

                <li class="card-projeto card-projeto--destaque">
                    <div class="card-projeto__corpo">
                        <span class="card-projeto__categoria">Educação Ambiental</span>
                        <h3 class="card-projeto__titulo">Guardiões da Floresta</h3>
                        <p class="card-projeto__texto">
                            Formação de jovens agentes ambientais em escolas rurais da região amazônica.
                        </p>
                        <div class="card-projeto__progresso" role="progressbar" aria-valuenow="41" aria-valuemin="0"
                            aria-valuemax="100">
                            <div class="card-projeto__barra" style="width: 41%;"></div>
                        </div>
                        <span class="card-projeto__meta">41% da meta arrecadada</span>
                    </div>
                </li>

                <li class="card-projeto">
                    <div class="card-projeto__corpo">
                        <span class="card-projeto__categoria">Reflorestamento</span>
                        <h3 class="card-projeto__titulo">Corredor Verde</h3>
                        <p class="card-projeto__texto">
                            Plantio de espécies nativas para reconectar fragmentos de floresta isolados.
                        </p>
                        <div class="card-projeto__progresso" role="progressbar" aria-valuenow="85" aria-valuemin="0"
                            aria-valuemax="100">
                            <div class="card-projeto__barra" style="width: 85%;"></div>
                        </div>
                        <span class="card-projeto__meta">85% da meta arrecadada</span>
                    </div>
                </li>
            </ul>
        </section>

        <!-- CTA FINAL -->
        <section class="cta-final">
            <h2 class="cta-final__titulo">Sua ajuda planta o futuro de uma floresta inteira.</h2>
            <a href="doacao.html" class="btn btn--primary btn--grande">Quero contribuir</a>
        </section>
`;
}

function templateSobre() {
    return`
      <section class="historia">
        <h1>Conheça nossa história</h1>
        <p>De uma muda plantada com as mãos a uma rede de 47 comunidades.</p>

        <h2>Tudo começou com uma nascente secando.</h2>
        <p>A Raiz Viva nasceu de um problema muito simples e muito real: a água estava diminuindo.
           Moradores de comunidades ribeirinhas da Bacia do Rio Maracaçumé perceberam que nascentes que sempre existiram estavam enfraquecendo, e que as margens, antes cobertas de mata,estavam descobertas e erodidas.
           Um pequeno grupo de moradores, professores e voluntários decidiu agir. Sem grandes recursos, mas com muita vontade, plantaram as primeiras mudas de espécies nativas ao redor de uma nascente.
           Era pouco, mas foi o suficiente para provar uma ideia: <strong>Quando a comunidade cuida da floresta, a floresta cuida da comunidade.</strong>
        </p>
        <h2>Crescendo junto com quem vive na floresta</h2>
        <p>Aprendemos cedo que nenhuma recuperação dura se não for feita com as pessoas, e não apenas para elas.
           Por isso, cada projeto da Raiz Viva é construído em parceria com as comunidades locais, respeitando o conhecimento de quem vive e conhece o território há gerações.
           Hoje, são <strong> 47 comunidades parceiras, 960 voluntários ativos e mais de 18.400 mudas plantadas</strong>, o que já representa <strong> 312 hectares em recuperação</strong>. Cada número carrega o nome de uma família, de uma escola, de um rio.
        </p>
        <h2>Formando guardiões</h2>
        <p>Percebemos também que plantar árvores é só uma parte do caminho. Para que a floresta continue de pé, é preciso formar quem vai protegê-la. 
            Foi assim que surgiu o projeto Guardiões da Floresta, que capacita jovens de escolas rurais como agentes ambientais, 
            para que o cuidado com a natureza passe de geração em geração.
        </p>
        <h2>Olhando para o futuro</h2>
        <p>Com iniciativas como o Corredor Verde, que reconecta fragmentos de floresta isolados, seguimos acreditando que a recuperação acontece <strong>um hectare de cada vez</strong>.
           Ainda há muito a fazer, e é por isso que convidamos você a fazer parte dessa história.
        </p>
    </section>
      <!-- CTA FINAL -->
        <section class="Seção-final">
            <h2 class="Valores">Nossa missão, visão e valores</h2>
            <p><strong>Missão:</strong> Recuperar áreas degradadas, proteger nascentes e formar guardiões da floresta junto às comunidades da Amazônia.</p>
            <p><strong>Visão:</strong> Uma Amazônia viva, com comunidades fortes e florestas conectadas.</p>
            <strong>Valores:</strong>
             <ul>
                <li><strong>Raízes locais</strong>: respeito ao saber e à liderança das comunidades.</li>
                <li><strong>Compromisso de longo prazo</strong>: plantar é só o começo, cuidar é o que garante o futuro.</li>
                <li><strong>Transparência</strong>: prestamos contas de cada muda e de cada real recebido.</li>
                <li><strong>Educação</strong>: conhecimento é a semente que mais se multiplica.</li>
             </ul>
        </section>
    `;
}
function templateProjetos() {
    return`
     `;
}
function templateVoluntarios(){
     return`
     `;
}

