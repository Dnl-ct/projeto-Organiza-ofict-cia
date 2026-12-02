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
                    <a id="doacao" href="doacao.html" class="btn btn--primary">Doe agora</a>
                    <a id="voluntarios" href="voluntarios.html" class="btn btn--ghost">Seja voluntário</a>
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
                <a id="projetos"  href="projetos.html" class="link-seta">Projetos</a>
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
            <a id="doacao" href="doacao.html"  class="btn btn--primary btn--grande">Quero contribuir</a>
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
     <section class="card-projetos">
        <div class="card-projeto__corpo">
            <h1><strong>Projetos em andamento</strong></h1>
            <p>Aqui a floresta deixa de ser promessa e vira prática.</p>
            <p>Na Raiz Viva, acreditamos que recuperar a Amazônia é um trabalho que se faz com as mãos, com paciência e,
                principalmente, com as pessoas que vivem nela. Por isso, cada projeto nasce de uma necessidade real do
                território e é construído junto com as comunidades, que conhecem cada rio, cada trilha e cada árvore há
                gerações.

                Já são <strong>18.400 mudas plantadas, 312 hectares em recuperação, 47 comunidades parceiras e 960
                    voluntários
                    ativos</strong>. Esses números começaram com iniciativas como as que você vai conhecer agora.

                Cada projeto tem uma meta, e cada meta depende de pessoas como você. Escolha a causa que mais fala ao
                seu coração e ajude a levá-la até o fim.
            </p>
            <h2 class="card-projeto__titulo">🌊 Nascentes Protegidas</h2>
            <strong>Bacia do Rio Maracaçumé</strong>
            <strong class="sub-titulo">Água limpa começa na mata que protege o rio.</strong>
            <p class="card-projeto__texto">Para muitas famílias ribeirinhas, o rio é tudo: a água que bebem, a fonte do
                alimento, o caminho para a escola e o lugar onde as crianças brincam. Mas, quando a mata ciliar
                desaparece, o rio sente. As margens desmoronam, a terra escorre para dentro da água, as nascentes
                enfraquecem e a água perde qualidade.

                O projeto <strong>Nascentes Protegidas</strong> trabalha para reverter esse quadro. Recuperamos as matas
                ciliares da
                Bacia do Rio Maracaçumé com o plantio de espécies nativas, cuidadosamente escolhidas para proteger o
                solo, segurar as margens e preservar as nascentes. O objetivo é garantir <strong>água limpa a 12
                    comunidades
                    ribeirinhas</strong>.

                Esse trabalho não é feito de fora para dentro. Moradores e voluntários participam de todas as etapas, do
                plantio ao acompanhamento das mudas, e aprendem a reconhecer os sinais de que a nascente está se
                recuperando. Quando a comunidade vê a água voltar, o cuidado com ela vira parte da rotina.

                <strong>Por que apoiar?</strong> Porque cada muda plantada na margem é uma barreira contra a erosão e
                uma garantia de que
                o rio continuará servindo às famílias que dependem dele. Proteger a nascente hoje é garantir água
                amanhã.

                <strong>68% da meta arrecadada</strong>. Já percorremos mais da metade do caminho, e falta pouco para a
                água limpa chegar
                às 12 comunidades.
            </p>
            <h3 class="card-projeto__titulo">🌳 Guardiões da Floresta</h3>
            <strong>Educação Ambiental</strong>
            <strong class="sub-titulo">Quem aprende a cuidar nunca deixa de proteger.</strong>
            <p class="card-projeto__texto">Uma floresta replantada precisa de alguém que olhe por ela nos anos
                seguintes. Árvores crescem devagar, e o cuidado precisa durar o mesmo tempo. É por isso que a Raiz Viva
                aposta na educação como uma das formas mais duradouras de conservação.

                O projeto <strong>Guardiões da Floresta forma jovens agentes ambientais em escolas rurais</strong> da
                região amazônica.
                Os estudantes aprendem sobre as espécies nativas, a importância das nascentes, o ciclo da água e as
                formas de proteger o território onde vivem. Mais do que assistir às aulas, eles participam de atividades
                práticas, como viveiros de mudas, plantios e ações de cuidado com a mata.

                O resultado vai além da escola. Esses jovens levam o que aprendem para casa, conversam com a família e
                inspiram os vizinhos, e assim o cuidado com a natureza se espalha pela comunidade e passa de geração em
                geração. Muitos deles se tornam as principais vozes da preservação no lugar onde moram.

                <strong>Por que apoiar?</strong> Porque educar um jovem guardião é plantar uma semente que se
                multiplica. Cada pessoa
                formada leva a floresta no coração e a defende por muitos anos.

                <strong>41% da meta arrecadada</strong>. Cada nova doação abre espaço para mais um jovem guardião nessa
                jornada.
            </p>
            <h2 class="card-projeto__titulo">🌿 Corredor Verde</h2>
            <strong>Reflorestamento</strong>
            <strong class="sub-titulo">Quando os fragmentos se reconectam, a floresta volta a respirar.</strong>
            <p class="card-projeto__texto">Em muitas regiões, a floresta ficou dividida em pedaços. Pequenas ilhas de
                mata cercadas por áreas abertas dificultam a vida de quem depende da floresta inteira: animais que
                precisam se deslocar, sementes que precisam ser levadas de um lugar a outro e espécies que precisam se
                encontrar para sobreviver.

                O projeto Corredor Verde nasceu para resolver isso. Plantamos espécies nativas nos espaços entre os
                fragmentos isolados, criando faixas contínuas de floresta que reconectam essas áreas. Com o tempo, esses
                caminhos verdes permitem que a fauna circule, que a vegetação se renove e que o ecossistema recupere o
                equilíbrio.

                É um trabalho de paciência e visão de futuro. Cada muda aproxima uma área da outra, e cada hectare
                plantado devolve à floresta a força de estar inteira. E, como em todos os projetos da Raiz Viva, as
                comunidades estão envolvidas, porque quem vive ao lado da mata é quem melhor a protege.

                <strong>Por que apoiar?</strong> Porque uma floresta conectada é mais forte, mais viva e mais
                resistente. Esse é um dos
                passos mais importantes para garantir que a Amazônia continue em pé.

                <strong>85% da meta arrecadada</strong>. Estamos na reta final, e a sua contribuição pode ser a que
                fecha esse corredor.
            </p>
            <h2 class="card-projeto__titulo">🌱 Quintais da Floresta</h2>
            <strong>Agrofloresta e Renda</strong>
            <strong class="sub-titulo">Quando a floresta gera renda, ela vale mais em pé.</strong>
            <p class="card-projeto__texto">Proteger a floresta só se sustenta quando as famílias que vivem ao lado dela também têm condições de viver
            bem. Muitas vezes, a falta de renda empurra comunidades para atividades que degradam o solo e a mata.
            Mostrar que existe outro caminho é parte essencial da conservação.

            O projeto <strong>Quintais da Floresta</strong> apoia famílias das comunidades parceiras na criação de
            sistemas
            agroflorestais, que combinam árvores nativas, plantas frutíferas e cultivos alimentares no mesmo espaço.
            Esse modelo recupera o solo, protege a água, aumenta a diversidade e, ao mesmo tempo, garante alimento e uma
            nova fonte de renda para quem cuida da terra.

            As famílias recebem mudas, formação prática e acompanhamento, e trocam experiências entre si. Muitas vezes,
            quem já aprendeu ensina quem está começando, e o conhecimento da comunidade se fortalece.

            <strong>Por que apoiar?</strong> Porque uma floresta que alimenta e sustenta as famílias é uma floresta que
            ninguém quer
            perder. Aqui, conservar e prosperar caminham juntos.

            <strong>23% da meta arrecadada</strong>. O projeto está no começo, e quem apoia agora ajuda a plantar as
            primeiras raízes
            dessa transformação.
            </p>
        </div>
        <div class="Card-final">
            <h1><strong>Sua ajuda planta o futuro de uma floresta inteira.</strong></h1>
            <p>Você pode doar, plantar, ensinar ou simplesmente espalhar essa causa para quem você conhece. Toda forma
                de ajuda vira raiz, e toda raiz ajuda a florescer um futuro melhor.</p>

        </div>
    </section>
    
     `;
}
function templateVoluntarios(){
     return`
       <section class="card-voluntarios">
        <h1 class="card-projeto__titulo">Seja voluntário</h1>
        <p>A floresta precisa de muitas mãos. Uma delas pode ser a sua.</p>
        <p>
            Todo hectare recuperado pela Raiz Viva começa com uma pessoa que decidiu fazer a diferença. Hoje, 960
            voluntários ativos caminham ao lado de 47 comunidades parceiras da Amazônia, plantando mudas, protegendo
            nascentes e ensinando jovens a cuidar da floresta.

            Mas ainda há muito a fazer, e a floresta não espera. Por isso, o convite é simples: venha fazer parte dessa
            história.

            Você não precisa ser especialista em meio ambiente, nem ter experiência prévia. Precisa apenas de vontade de
            ajudar e disposição para aprender. Aqui, cada pessoa contribui com o que sabe, com o tempo que tem e com o
            jeito que consegue.
        </p>
        <!--Frase de Destaque-->
        <strong>Ninguém planta uma floresta sozinho</strong>

        <h2 class="sub-titulo">Formas de participar</h2>
        <ul>
            <li><strong>🌱 Plantio e viveiro</strong>
                Ajude a produzir mudas de espécies nativas e a plantá-las em áreas em recuperação, como nas margens de
                rios e nascentes. Ideal para quem gosta de ação ao ar livre.</li>
            <li><strong>📚 Educação ambiental</strong>
                Apoie as atividades do projeto Guardiões da Floresta em escolas rurais, com oficinas, rodas de conversa
                e atividades práticas com os jovens.
            </li>
            <li><strong>🤝 Apoio às comunidades</strong>
                Acompanhe as equipes nas comunidades parceiras, ajudando na organização de mutirões e no contato com as
                famílias.
            </li>
            <li><strong>📣 Divulgação e comunicação</strong>
                Ajude a contar a história da Raiz Viva: fotos, textos, vídeos e redes sociais. Pode ser feito à
                distância.
            </li>
            <li><strong>💻 Apoio administrativo e digital</strong>
                Colabore com organização de dados, cadastro de voluntários, captação de recursos e outras tarefas de
                bastidores.
            </li>
            <li><strong>💚 Embaixador da causa</strong>
                Mesmo sem tempo para atividades de campo, você pode espalhar a Raiz Viva entre amigos, familiares,
                empresas e escolas.
            </li>
        </ul>
        <h3>Perguntas frequentes</h3>
        <ul>
            <li><strong>Preciso ter experiência?</strong>
                Não. Oferecemos orientação para todas as atividades.
            </li>
            <li><strong>Quanto tempo preciso dedicar?</strong>
                Você define. Há atividades pontuais, como mutirões, e atividades contínuas.
            </li>
            <li><strong>Posso ser voluntário morando longe da Amazônia?</strong>
                Pode. Comunicação, divulgação e apoio administrativo podem ser feitos online.
            </li>
            <li><strong>Tenho custo para ser voluntário?</strong>
                o trabalho é gratuito, e os custos de deslocamento e alimentação são
                informados antes de cada atividade.
            </li>
        </ul> 

        <div class="caixa-cadastro">
        <form class="formulario">
        <h1 class="card-voluntarios">Cadastro de voluntarios</h1>
        <label for="nome">Nome</label><br>
        <input id="nome" name="nome" required type="text"><br>

        <label for="email">Email</label><br>
        <input id="email" name="email" required type="email"><br>

        <label for="telefone">Telefone</label><br>
        <input id="telefone" name="telefone" required type="tel"><br>
        <br>
        <button type="submit">Cadastrar</button>
       </form>
       </div>
     `;
}
function templateDoacao(){
    return`
    `;
}

