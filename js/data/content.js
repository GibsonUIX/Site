(function (global) {
  "use strict";

  var PROJECTS = [
    {
      id: "gibsonuix-site",
      icon: "terminal",
      status: "done",
      updated: "2027-01-01",
      progress: 100,
      links: [],
      stack: ["HTML", "CSS", "JavaScript", "Material Design 3", "GitHub Pages"],
      pt: {
        title: "GibsonUIX — site pessoal",
        summary:
          "Este próprio site: um portfólio e caderno de notas feito à mão, sem frameworks, com Material Design 3, tema AMOLED, acessibilidade e temas sazonais.",
        description:
          "O GibsonUIX nasceu para reunir apresentação, base técnica, projetos e textos autorais em um só lugar. A ideia é manter tudo em HTML, CSS e JavaScript, sem CDNs, fontes externas, bibliotecas ou etapa de build. Assim o site abre direto do arquivo e continua leve em qualquer tela.",
        goals: [
          "Abas de Projetos e Blog com filtros, busca e leitor integrado.",
          "Temas fixos, temas sazonais automáticos e painel de configurações acessível.",
          "Documentação de cada parte para facilitar a manutenção e a escrita de novos conteúdos.",
        ],
        nextStep:
          "Publicar o site em 1º de janeiro de 2027 no GitHub Pages e continuar com novos textos e projetos.",
      },
      en: {
        title: "GibsonUIX — personal site",
        summary:
          "This site itself: a hand-built portfolio and notebook without frameworks, with Material Design 3, an AMOLED theme, accessibility and seasonal themes.",
        description:
          "GibsonUIX was created to bring together an introduction, tech stack, projects and original writing in one place. The idea is to keep everything in HTML, CSS and JavaScript, with no CDNs, external fonts, libraries or build step. That way the site opens straight from the file and stays light on any screen.",
        goals: [
          "Projects and Blog tabs with filters, search and an integrated reader.",
          "Fixed themes, automatic seasonal themes and an accessible settings panel.",
          "Documentation for every part to make maintenance and new writing easier.",
        ],
        nextStep:
          "Publish the site on January 1, 2027 on GitHub Pages and keep going with new posts and projects.",
      },
    },
    {
      id: "material-calendar",
      icon: "calendar",
      status: "planned",
      updated: "2027-01-01",
      progress: 0,
      links: [],
      stack: ["HTML", "CSS", "JavaScript", "Material Design 3", "GitHub Pages"],
      pt: {
        title: "Calendário Material",
        summary:
          "Um calendário aberto para organizar datas e rotinas, inspirado no Material Design 3, com data de lançamento ainda indefinida, código público e hospedagem no GitHub Pages.",
        description:
          "A ideia é criar um calendário simples e de código aberto, com o código-fonte no GitHub e a versão final publicada no GitHub Pages. O nome e a interface vêm do Material Design 3, o mesmo sistema visual do GibsonUIX. O projeto ainda não tem data para começar nem para ser lançado e vai usar HTML, CSS e JavaScript, sem dependências desnecessárias.",
        goals: [
          "Criar um calendário aberto para organizar datas e rotinas, inspirado no Material Design 3.",
          "Publicar o código-fonte em um repositório aberto no GitHub.",
          "Hospedar a versão final no GitHub Pages e disponibilizar o link de acesso aqui no projeto.",
        ],
        nextStep:
          "Definir o escopo e as telas do calendário; a data de lançamento ainda está indefinida.",
      },
      en: {
        title: "Material Calendar",
        summary:
          "An open calendar to organise dates and routines, inspired by Material Design 3, with no release date set yet, public code and hosting on GitHub Pages.",
        description:
          "The idea is to build a simple, open-source calendar with the source code on GitHub and the final version published on GitHub Pages. The name and interface come from Material Design 3, the same visual system as GibsonUIX. The project has no start or release date yet and will use HTML, CSS and JavaScript, without unnecessary dependencies.",
        goals: [
          "Build an open calendar to organise dates and routines, inspired by Material Design 3.",
          "Publish the source code in a public GitHub repository.",
          "Host the final version on GitHub Pages and share the access link here on the project card.",
        ],
        nextStep:
          "Define the scope and screens for the calendar; the release date is still undefined.",
      },
    },
    {
      id: "bloco-de-notas-material",
      icon: "article",
      status: "planned",
      updated: "2027-01-01",
      progress: 0,
      links: [],
      stack: ["HTML", "CSS", "JavaScript", "Material Design 3", "GitHub Pages"],
      pt: {
        title: "Bloco de notas Material",
        summary:
          "Um site de bloco de notas inspirado no Material Design 3, com data de lançamento ainda indefinida, código público e hospedagem no GitHub Pages.",
        description:
          "A ideia é criar um bloco de notas na web inspirado no Material Design 3, o mesmo sistema visual do GibsonUIX, para escrever e organizar anotações direto no navegador. O plano é manter o código-fonte em um repositório aberto no GitHub e publicar a versão final no GitHub Pages. O projeto ainda não tem data definida para começar nem para ser lançado.",
        goals: [
          "Criar um site de bloco de notas inspirado no Material Design 3.",
          "Manter a mesma base do GibsonUIX: HTML, CSS e JavaScript, sem dependências desnecessárias.",
          "Definir o escopo, as telas e a data de lançamento antes de começar o desenvolvimento.",
        ],
        nextStep:
          "Definir o escopo e as telas do bloco de notas; a data de lançamento ainda está indefinida.",
      },
      en: {
        title: "Material Notes",
        summary:
          "A notes website inspired by Material Design 3, with no release date set yet, public code and hosting on GitHub Pages.",
        description:
          "The idea is to build a web notepad inspired by Material Design 3, the same visual system as GibsonUIX, to write and organise notes right in the browser. The plan is to keep the source code in a public GitHub repository and publish the final version on GitHub Pages. The project has no start or release date defined yet.",
        goals: [
          "Build a notes website inspired by Material Design 3.",
          "Keep the same GibsonUIX foundation: HTML, CSS and JavaScript, with no unnecessary dependencies.",
          "Define the scope, the screens and the release date before development starts.",
        ],
        nextStep:
          "Define the scope and the screens for the notes site; the release date is still undefined.",
      },
    },
  ];

  var POSTS = [
    {
      id: "por-que-criei-o-gibsonuix",
      date: "2027-01-01",
      updated: "2027-01-01",
      category: "behind",
      featured: true,
      tags: ["GibsonUIX", "HTML", "CSS", "JavaScript", "Material Design 3", "GitHub Pages", "Acessibilidade"],
      pt: {
        title: "Por que criei o GibsonUIX do zero",
        excerpt:
          "A história por trás de um site estático, em preto AMOLED, escrito à mão e pensado para crescer junto com os projetos e os textos.",
        body: [
          {
            type: "p",
            text: "O GibsonUIX começou como uma forma de organizar o que eu estudo e construo. Em vez de espalhar anotações, links e experimentos por vários lugares, resolvi reunir tudo em um único site: uma apresentação curta, a base técnica, os projetos que estão por vir e um espaço para escrever com calma.",
          },
          { type: "h", text: "Um lugar para juntar as peças" },
          {
            type: "p",
            text: "A ideia é simples: o site é ao mesmo tempo portfólio e caderno de campo. A seção de projetos reúne as ferramentas e utilidades públicas, estejam em andamento, planejadas, pausadas ou já concluídas. O blog guarda textos maiores, novidades, bastidores e as anotações de estudo, inclusive este primeiro texto.",
          },
          {
            type: "list",
            items: [
              "Apresentar a stack sem prometer o que ainda não está pronto.",
              "Registrar a evolução dos projetos com status, progresso e próximos passos.",
              "Publicar textos próprios com data, categoria e tempo de leitura.",
            ],
          },
          { type: "h", text: "Sem frameworks, de propósito" },
          {
            type: "p",
            text: "Tudo aqui é feito em HTML, CSS e JavaScript. A base visual segue o Material Design 3. Não há CDN, fonte externa, biblioteca ou etapa de build. Isso deixa o carregamento leve e faz com que o arquivo abra direto no navegador, até sem servidor. Também obriga cada detalhe a ter um motivo: se uma animação ou um componente existe, é porque resolve alguma coisa.",
          },
          {
            type: "code",
            lang: "css",
            code: [
              ":root[data-theme=\"dark\"] {",
              "  --md-sys-color-surface: #000000;",
              "  --md-sys-color-on-surface: #ffffff;",
              "}",
            ].join("\n"),
          },
          {
            type: "p",
            text: "O tema AMOLED é o padrão. O fundo preto puro economiza bateria em telas OLED e deixa o texto branco em primeiro plano. Sobre essa base entram as nove cores de destaque fixas, os três temas sazonais automáticos e o tema claro para quem prefere ler no claro.",
          },
          { type: "h", text: "Acessibilidade desde o primeiro rascunho" },
          {
            type: "p",
            text: "Um site pessoal também mostra como eu escrevo código. Por isso, teclado, foco visível, contraste, textos alternativos e suporte a menos movimento fazem parte da estrutura desde o começo, e não ficam para depois. O painel de configurações, por exemplo, funciona com setas, Home, End e Escape, e o idioma acompanha o navegador na primeira visita.",
          },
          {
            type: "note",
            title: "O que vem agora",
            text: "As abas de Projetos e Blog estreiam junto com este texto, e o site é publicado no GitHub Pages. A partir daqui, cada novo projeto ou artigo entra com data, descrição e tempo de leitura calculado automaticamente.",
          },
          {
            type: "p",
            text: "Este é só o começo. O próximo passo é tirar os projetos do papel e trazer para cá o que aprender pelo caminho.",
          },
        ],
      },
      en: {
        title: "Why I built GibsonUIX from scratch",
        excerpt:
          "The story behind a static site in pure-black AMOLED, written by hand and designed to grow alongside projects and writing.",
        body: [
          {
            type: "p",
            text: "GibsonUIX started as a way to organise what I study and build. Instead of scattering notes, links and experiments across several places, I decided to bring everything together in one site: a short introduction, the tech stack, upcoming projects and a space to write without rushing.",
          },
          { type: "h", text: "One place for every piece" },
          {
            type: "p",
            text: "The idea is simple: the site is both a portfolio and a field notebook. The projects section brings together public tools and utilities, whether in progress, planned, paused or already done. The blog holds longer posts, news, behind-the-scenes notes and study notes, including this first one.",
          },
          {
            type: "list",
            items: [
              "Present the stack without promising what is not ready yet.",
              "Track each project with status, progress and next steps.",
              "Publish original posts with a date, category and reading time.",
            ],
          },
          { type: "h", text: "No frameworks, on purpose" },
          {
            type: "p",
            text: "Everything here is built with HTML, CSS and JavaScript. The visual base follows Material Design 3. There is no CDN, external font, library or build step. That keeps loading light and lets the file open directly in the browser, even without a server. It also forces every detail to have a reason: if an animation or component exists, it is there because it solves something.",
          },
          {
            type: "code",
            lang: "css",
            code: [
              ":root[data-theme=\"dark\"] {",
              "  --md-sys-color-surface: #000000;",
              "  --md-sys-color-on-surface: #ffffff;",
              "}",
            ].join("\n"),
          },
          {
            type: "p",
            text: "The AMOLED theme is the default. A pure black background saves battery on OLED screens and puts white text first. On top of that base come nine fixed accent colours, three automatic seasonal themes and a light theme for anyone who prefers reading in the light.",
          },
          { type: "h", text: "Accessibility from the first draft" },
          {
            type: "p",
            text: "A personal site also shows how I write code. So keyboard access, visible focus, contrast, alternative text and reduced-motion support are part of the structure from the start, not an afterthought. The settings panel, for example, works with arrow keys, Home, End and Escape, and the language follows the browser on the first visit.",
          },
          {
            type: "note",
            title: "What comes next",
            text: "The Projects and Blog tabs launch together with this post, and the site is published on GitHub Pages. From now on, each new project or article arrives with a date, description and automatically calculated reading time.",
          },
          {
            type: "p",
            text: "This is only the beginning. The next step is to get the projects off the drawing board and bring back whatever I learn along the way.",
          },
        ],
      },
    },
    {
      id: "android-esta-fechando-as-portas",
      date: "2027-01-01",
      updated: "2027-01-01",
      category: "notes",
      tags: ["Android", "FOSS", "Privacidade"],
      pt: {
        title: "O Android está fechando as portas",
        excerpt:
          "Em 2027, a verificação de desenvolvedores do Google muda as regras do Android: o sistema conhecido por aceitar software de qualquer fonte passa a exigir aprovação da empresa até em celulares que já são seus.",
        body: [
          {
            type: "p",
            text: "Quando peguei meu primeiro celular Android, uma das coisas que mais me chamaram a atenção era simples: eu podia instalar o que quisesse. Um aplicativo baixado direto do site do desenvolvedor, uma versão de teste de um projeto pequeno, uma ferramenta que não existia em loja nenhuma. Era diferente do iPhone, e essa diferença era parte do que fazia o Android ser o Android.",
          },
          {
            type: "p",
            text: "O ano virou e a regra já está valendo. O Google colocou em prática a verificação de desenvolvedores do Android (Android Developer Verification): para instalar um aplicativo em um aparelho Android certificado, o desenvolvedor por trás dele precisa estar registrado no programa da empresa. Não importa se o app é novo, antigo, gratuito ou pago. Se o nome não estiver na lista aprovada, o sistema bloqueia.",
          },
          { type: "h", text: "O que exatamente muda" },
          {
            type: "p",
            text: "O registro não é só um cadastro rápido. Ele exige pagar uma taxa ao Google, aceitar os termos da empresa, enviar um documento de identidade oficial, comprovar a posse da chave de assinatura do aplicativo e listar os identificadores de cada app. E a regra vale para o mundo inteiro, sem opção de ficar de fora: ela chega por atualização aos celulares que já estão nas mãos das pessoas.",
          },
          {
            type: "list",
            items: [
              "Para quem usa o celular: o aparelho comprado como uma plataforma aberta passa a rodar só software aprovado por uma empresa.",
              "Para desenvolvedores independentes: o primeiro app de um estudante, a ferramenta de privacidade feita por um voluntário ou o teste interno de um projeto pequeno não podem ser instalados sem passar pelo crivo do Google.",
              "Para o software livre: catálogos como a F-Droid, que distribuem aplicativos abertos e gratuitos, dependem justamente de desenvolvedores poderem publicar sem pedir licença. O modelo inteiro fica em risco.",
              "Para quem precisa de anonimato: jornalistas, ativistas, dissidentes e pessoas em situação de violência doméstica têm motivos legítimos para usar ferramentas sem associar o próprio nome a elas. Um cadastro com documento oficial e chaves nas mãos de uma empresa estrangeira não combina com isso.",
            ],
          },
          { type: "h", text: "A 'saída' que não é saída" },
          {
            type: "p",
            text: "O Google diz que quem entende do assunto ainda pode instalar apps não verificados, e tecnicamente existe um caminho. Na prática, ele foi desenhado para cansar. É preciso entrar nas opções de desenvolvedor, tocar sete vezes no número da versão, ignorar uma sequência de avisos, digitar o PIN, reiniciar o aparelho, esperar 24 horas e confirmar mais uma vez que você entende 'os riscos'. Só então aparece a opção de liberar a instalação.",
          },
          {
            type: "p",
            text: "Pior: esse fluxo roda dentro do Google Play Services, e não do sistema operacional em si. Ou seja, o Google pode mudar as regras, dificultar o acesso ou simplesmente desligar essa permissão quando quiser, sem atualização do Android e sem pedir opinião. Chamar isso de 'instalação de apps de fora' é generoso. É uma barreira para que quase ninguém chegue até o fim.",
          },
          { type: "h", text: "O argumento da segurança não se sustenta" },
          {
            type: "p",
            text: "A justificativa oficial é proteger os usuários de malware. Só que o Android já tem o Play Protect, que analisa aplicativos em busca de código malicioso independentemente de quem os assinou. Pedir um documento de identidade não deixa o código mais seguro: deixa o desenvolvedor mais rastreável. Golpistas também podem se registrar; quem não pode é o desenvolvedor anônimo, o pesquisador independente, a pessoa que mantém uma ferramenta comunitária.",
          },
          {
            type: "p",
            text: "Identificar quem escreve o software é uma forma de controlar quem pode distribuí-lo. Segurança de verdade é o sistema avisar quando um app é perigoso e deixar você escolher, não transformar uma empresa em porteira obrigatória de tudo o que roda no seu aparelho.",
          },
          {
            type: "quote",
            text: "Uma plataforma só continua aberta enquanto permite instalar software de gente que ela nunca ouviu falar.",
          },
          { type: "h", text: "Isso vai além do Android" },
          {
            type: "p",
            text: "O precedente é desconfortável. Se o Google pode fechar retroativamente bilhões de aparelhos vendidos com a promessa de abertura, por que outros fabricantes não fariam o mesmo? A ideia de que quem fabrica o hardware decide, depois da compra, qual software você pode rodar é o oposto do que fez a computação pessoal avançar. Sempre foi possível instalar programas concorrentes em um computador; em celulares, estavam tentando apagar essa possibilidade.",
          },
          {
            type: "p",
            text: "Também não cola dizer que 'a Apple sempre fez assim'. O Android cresceu justamente porque era diferente do iPhone. E, enquanto a regulação europeia pressiona a Apple a abrir o iOS, o Google caminha na direção contrária, apertando o próprio controle.",
          },
          { type: "h", text: "O que dá para fazer" },
          {
            type: "list",
            items: [
              "Usar e divulgar lojas alternativas, começando pela F-Droid: elas só continuam existindo se as pessoas instalarem e mantiverem seus aplicativos.",
              "Prestar atenção em quem representa você: órgãos reguladores e governos estão discutindo concentração de poder na tecnologia e precisam ouvir quem usa os aparelhos.",
              "Conversar sobre isso fora das bolhas de tecnologia. Quem não acompanha notícias de Android provavelmente não faz ideia de que a regra já está valendo.",
              "Apoiar desenvolvedores e projetos de software livre que dependem de distribuição aberta, seja com código, tempo ou doações.",
            ],
          },
          {
            type: "p",
            text: "Quem usa Linux em algum momento já viveu isso: instalar um pacote de um repositório que não é da distribuição, compilar algo do código-fonte, rodar uma versão modificada. O Android nasceu em cima do kernel do Linux e herdou parte dessa cultura. Ver essa cultura sendo cercada por uma verificação de identidade é, no mínimo, irônico.",
          },
          {
            type: "note",
            title: "Na minha visão",
            text: "O Android não se tornou popular por ser de uma empresa só. Ele se tornou popular porque qualquer pessoa podia publicar e instalar o que quisesse. Fechar essa porta agora não é atualização de segurança: é quebrar a promessa que fez o sistema crescer.",
          },
          {
            type: "p",
            text: "A regra já está valendo, mas ainda dá tempo de reagir. O mínimo que posso fazer aqui é registrar o que está em jogo e continuar usando, aprendendo e falando sobre software que não pede licença para existir.",
          },
        ],
      },
      en: {
        title: "Android is closing its doors",
        excerpt:
          "In 2027, Google's developer verification changes the rules of Android: the system known for accepting software from any source starts requiring the company's approval even on phones you already own.",
        body: [
          {
            type: "p",
            text: "When I got my first Android phone, one of the things that struck me most was simple: I could install whatever I wanted. An app downloaded straight from a developer's website, a test build of a small project, a tool that did not exist in any store. It was different from the iPhone, and that difference was part of what made Android what it is.",
          },
          {
            type: "p",
            text: "The year has turned and the rule is already in effect. Google has rolled out Android Developer Verification: to install an app on a certified Android device, the developer behind it must be registered in the company's programme. It does not matter whether the app is new, old, free or paid. If the name is not on the approved list, the system blocks it.",
          },
          { type: "h", text: "What exactly changes" },
          {
            type: "p",
            text: "Registration is not just a quick sign-up. It requires paying a fee to Google, accepting the company's terms, submitting an official government ID, proving ownership of the app's signing key and listing the identifiers for every app. And the rule applies worldwide, with no opt-out: it arrives by update on phones that are already in people's hands.",
          },
          {
            type: "list",
            items: [
              "For phone owners: a device bought as an open platform ends up running only software approved by one company.",
              "For independent developers: a student's first app, a privacy tool built by a volunteer or a small project's internal test build cannot be installed without passing Google's gate.",
              "For free software: catalogues such as F-Droid, which distribute free and open-source apps, rely precisely on developers being able to publish without asking permission. The whole model is at risk.",
              "For anyone who needs anonymity: journalists, activists, dissidents and people in situations of domestic violence have legitimate reasons to use tools without tying their legal names to them. A registry with official IDs and keys in the hands of a foreign company does not fit that.",
            ],
          },
          { type: "h", text: "The 'way out' that is not a way out" },
          {
            type: "p",
            text: "Google says people who know their way around can still install unverified apps, and technically there is a path. In practice, it is designed to wear you down. You have to open developer options, tap the build number seven times, dismiss a string of warnings, enter your PIN, restart the device, wait 24 hours and confirm once more that you understand 'the risks'. Only then does the option to allow the install appear.",
          },
          {
            type: "p",
            text: "Worse: this flow runs inside Google Play Services, not the operating system itself. That means Google can change the rules, make access harder or simply switch the permission off whenever it wants, without an Android update and without asking anyone. Calling this 'sideloading' is generous. It is a barrier meant to make sure almost nobody makes it to the end.",
          },
          { type: "h", text: "The security argument does not hold up" },
          {
            type: "p",
            text: "The official justification is protecting users from malware. But Android already has Play Protect, which scans apps for malicious code regardless of who signed them. Asking for an ID document does not make code safer: it makes the developer easier to track. Scammers can register too; the ones who cannot are anonymous developers, independent researchers and people maintaining community tools.",
          },
          {
            type: "p",
            text: "Identifying who wrote the software is a way of controlling who is allowed to distribute it. Real security means the system warns you about a dangerous app and gives you clear choices, not turning a company into a mandatory gatekeeper for everything that runs on your device.",
          },
          {
            type: "quote",
            text: "A platform only stays open as long as it allows software from people it has never heard of.",
          },
          { type: "h", text: "This goes beyond Android" },
          {
            type: "p",
            text: "The precedent is uncomfortable. If Google can retroactively close billions of devices sold on the promise of openness, why would other manufacturers not do the same? The idea that whoever makes the hardware gets to decide, after the purchase, which software you may run is the opposite of what moved personal computing forward. It was always possible to install competing programs on a computer; on phones, that possibility is being erased.",
          },
          {
            type: "p",
            text: "It also does not help to say that 'Apple has always done it this way'. Android grew precisely because it was different from the iPhone. And while European regulation pushes Apple to open up iOS, Google is walking in the opposite direction, tightening its own grip.",
          },
          { type: "h", text: "What can be done" },
          {
            type: "list",
            items: [
              "Use and spread the word about alternative stores, starting with F-Droid: they only keep existing if people install and maintain their apps.",
              "Pay attention to who represents you: regulators and governments are discussing concentration of power in tech and need to hear from the people who use the devices.",
              "Talk about it outside tech bubbles. People who do not follow Android news probably have no idea the rule is already in effect.",
              "Support free-software developers and projects that depend on open distribution, whether with code, time or donations.",
            ],
          },
          {
            type: "p",
            text: "Anyone who uses Linux has lived through this at some point: installing a package from a repository outside your distribution, compiling something from source, running a modified build. Android was born on top of the Linux kernel and inherited part of that culture. Watching that culture be fenced in by an identity check is ironic, to say the least.",
          },
          {
            type: "note",
            title: "In my view",
            text: "Android did not become popular because it belonged to one company. It became popular because anyone could publish and install whatever they wanted. Closing that door now is not a security update: it is breaking the promise that made the system grow.",
          },
          {
            type: "p",
            text: "The rule is already in effect, but there is still time to push back. The least I can do here is write down what is at stake and keep using, learning about and talking about software that does not ask for permission to exist.",
          },
        ],
      },
    },
    {
      id: "nodejs-e-runtime-nao-linguagem",
      date: "2027-01-01",
      updated: "2027-01-01",
      category: "studies",
      tags: ["Node.js", "JavaScript", "Runtime"],
      pt: {
        title: "Node.js é um runtime, não uma linguagem",
        excerpt:
          "Uma confusão comum para quem está começando: entender o que é JavaScript e o que é o ambiente que executa o código fora do navegador.",
        body: [
          {
            type: "p",
            text: "Quando alguém pergunta com o que eu trabalho, é comum eu dizer que uso JavaScript e Node.js. As duas coisas aparecem juntas, mas não são a mesma: JavaScript é a linguagem; Node.js é o ambiente de execução que permite rodá-la fora do navegador.",
          },
          { type: "h", text: "Linguagem e runtime" },
          {
            type: "p",
            text: "A linguagem define a sintaxe e as regras: variáveis, funções, objetos, laços. O runtime é quem oferece o motor que executa esse código e as ferramentas ao redor dele. No navegador, o JavaScript conversa com o DOM, com eventos de clique e com a rede. No Node.js, ele conversa com arquivos, processos, rede e linha de comando.",
          },
          {
            type: "code",
            lang: "js",
            code: [
              "const os = require(\"node:os\");",
              "",
              "console.log(\"Plataforma:\", process.platform);",
              "console.log(\"Núcleos:\", os.cpus().length);",
              "console.log(\"Memória livre:\", os.freemem());",
            ].join("\n"),
          },
          {
            type: "p",
            text: "O trecho acima é JavaScript. Mas o objeto process e o módulo os só existem porque o código está rodando em um runtime que oferece esses recursos. O mesmo código não funcionaria em um console de navegador comum.",
          },
          { type: "h", text: "O que isso muda na prática" },
          {
            type: "list",
            items: [
              "A sintaxe que você aprende em JavaScript serve nos dois ambientes.",
              "As APIs disponíveis mudam conforme o runtime: DOM no navegador, sistema e rede no Node.js.",
              "O modelo de execução é orientado a eventos, com operações assíncronas e um laço principal.",
              "O npm e o ecossistema de pacotes giram em torno do Node.js, não da linguagem em si.",
            ],
          },
          { type: "h", text: "Por que isso importa" },
          {
            type: "p",
            text: "Entender a diferença evita procurar recursos no lugar errado. Se preciso manipular um botão na página, estou no território do navegador. Se preciso ler um arquivo, criar um servidor ou rodar uma automação, estou no território do runtime. Saber qual pergunta fazer já é metade do caminho para encontrar a resposta.",
          },
          {
            type: "quote",
            text: "Aprender JavaScript é aprender a escrever as instruções. Aprender Node.js é aprender onde e com quais ferramentas essas instruções rodam.",
          },
          {
            type: "p",
            text: "Depois de dominar essa base, fica mais fácil avançar para APIs, ferramentas de linha de comando e automações. Esses assuntos podem render novos textos e projetos por aqui.",
          },
        ],
      },
      en: {
        title: "Node.js is a runtime, not a language",
        excerpt:
          "A common mix-up for beginners: understanding what JavaScript is and what the environment that runs it outside the browser actually does.",
        body: [
          {
            type: "p",
            text: "When someone asks what I work with, I often say JavaScript and Node.js. The two go together, but they are not the same thing: JavaScript is the language; Node.js is the runtime that lets it run outside the browser.",
          },
          { type: "h", text: "Language and runtime" },
          {
            type: "p",
            text: "The language defines syntax and rules: variables, functions, objects, loops. The runtime provides the engine that executes that code and the tooling around it. In the browser, JavaScript talks to the DOM, click events and the network. In Node.js, it talks to files, processes, the network and the command line.",
          },
          {
            type: "code",
            lang: "js",
            code: [
              "const os = require(\"node:os\");",
              "",
              "console.log(\"Platform:\", process.platform);",
              "console.log(\"Cores:\", os.cpus().length);",
              "console.log(\"Free memory:\", os.freemem());",
            ].join("\n"),
          },
          {
            type: "p",
            text: "The snippet above is JavaScript. But the process object and the os module only exist because the code runs in a runtime that provides them. The same code would not work in a regular browser console.",
          },
          { type: "h", text: "What changes in practice" },
          {
            type: "list",
            items: [
              "The syntax you learn in JavaScript works in both environments.",
              "Available APIs change with the runtime: DOM in the browser, system and network in Node.js.",
              "Execution is event-driven, with asynchronous operations and a main loop.",
              "npm and the package ecosystem revolve around Node.js, not the language itself.",
            ],
          },
          { type: "h", text: "Why it matters" },
          {
            type: "p",
            text: "Understanding the difference stops you from looking for features in the wrong place. If I need to handle a button on the page, I am in browser territory. If I need to read a file, create a server or run automation, I am in runtime territory. Knowing which question to ask is already half the way to the answer.",
          },
          {
            type: "quote",
            text: "Learning JavaScript means learning to write the instructions. Learning Node.js means learning where those instructions run and with which tools.",
          },
          {
            type: "p",
            text: "Once that foundation is clear, it gets easier to move on to APIs, command-line tools and automation. Those topics may turn into new posts and projects here.",
          },
        ],
      },
    },
    {
      id: "primeiros-passos-com-arduino-e-esp32",
      date: "2027-01-01",
      updated: "2027-01-01",
      category: "hardware",
      tags: ["Arduino", "ESP32", "C++"],
      pt: {
        title: "Meus primeiros passos com Arduino e ESP32",
        excerpt:
          "O plano para sair do papel no hardware em 2027: aprender a base de C++, fazer os primeiros experimentos e registrar cada passo.",
        body: [
          {
            type: "p",
            text: "Programar para a tela é confortável: tudo acontece em um ambiente controlado. Com microcontroladores, o código encontra o mundo físico: luzes, sensores, botões e fios que nem sempre se comportam como a gente espera. Arduino e ESP32 entraram na minha lista justamente por isso.",
          },
          { type: "h", text: "Por que começar pelo básico" },
          {
            type: "p",
            text: "Antes de pensar em automação residencial ou dispositivos conectados, quero entender o que acontece dentro do microcontrolador. Isso passa por aprender a base de C++ e por compreender dois conceitos que aparecem em praticamente todo sketch: a função de configuração e o laço principal.",
          },
          {
            type: "code",
            lang: "C++",
            code: [
              "const int led = 2;",
              "",
              "void setup() {",
              "  pinMode(led, OUTPUT);",
              "}",
              "",
              "void loop() {",
              "  digitalWrite(led, HIGH);",
              "  delay(500);",
              "  digitalWrite(led, LOW);",
              "  delay(500);",
              "}",
            ].join("\n"),
          },
          {
            type: "p",
            text: "O sketch acima é o clássico pisca-LED. Ele é simples de propósito: serve para confirmar que a placa está sendo reconhecida, que o código compila e que o upload funciona. Só depois disso faz sentido acrescentar um sensor e começar a tomar decisões com base em leituras reais.",
          },
          { type: "h", text: "O que pretendo registrar" },
          {
            type: "list",
            items: [
              "Objetivo do experimento e lista de materiais usados.",
              "Esquema de ligação, mesmo que desenhado à mão e fotografado.",
              "Código completo e comentários sobre as partes que deram trabalho.",
              "Resultado observado, problemas encontrados e o que mudaria na próxima tentativa.",
            ],
          },
          { type: "h", text: "Arduino e ESP32 no mesmo plano" },
          {
            type: "p",
            text: "O ecossistema Arduino é um bom ponto de partida pela simplicidade e pela quantidade de exemplos. O M5StickS3, meu primeiro ESP32, entra em 2027 como a placa para aplicar isso com Wi-Fi e Bluetooth integrados, que abrem espaço para projetos conectados. A base de C++ e a lógica de entrada e saída são parecidas, então o aprendizado de um ajuda no outro.",
          },
          {
            type: "note",
            title: "Próximo experimento",
            text: "Depois do pisca-LED, a ideia é ler um sensor de temperatura e acender um LED quando a leitura passar de um limite definido. Simples, mensurável e fácil de documentar.",
          },
          {
            type: "p",
            text: "Vou registrar essa jornada por aqui, no blog, conforme os experimentos e aprendizados forem acontecendo.",
          },
        ],
      },
      en: {
        title: "My first steps with Arduino and ESP32",
        excerpt:
          "The plan to get hands-on with hardware in 2027: learn the C++ basics, run the first experiments and document every step.",
        body: [
          {
            type: "p",
            text: "Programming for a screen is comfortable: everything happens in a controlled environment. With microcontrollers, code meets the physical world: lights, sensors, buttons and wires that do not always behave as expected. Arduino and ESP32 made my list for exactly that reason.",
          },
          { type: "h", text: "Why start with the basics" },
          {
            type: "p",
            text: "Before thinking about home automation or connected devices, I want to understand what happens inside the microcontroller. That means learning the C++ basics and grasping two concepts that appear in almost every sketch: the setup function and the main loop.",
          },
          {
            type: "code",
            lang: "C++",
            code: [
              "const int led = 2;",
              "",
              "void setup() {",
              "  pinMode(led, OUTPUT);",
              "}",
              "",
              "void loop() {",
              "  digitalWrite(led, HIGH);",
              "  delay(500);",
              "  digitalWrite(led, LOW);",
              "  delay(500);",
              "}",
            ].join("\n"),
          },
          {
            type: "p",
            text: "The sketch above is the classic blinking LED. It is simple on purpose: it confirms the board is recognised, the code compiles and uploading works. Only after that does it make sense to add a sensor and start making decisions from real readings.",
          },
          { type: "h", text: "What I plan to record" },
          {
            type: "list",
            items: [
              "The experiment goal and the list of materials used.",
              "The wiring diagram, even if drawn by hand and photographed.",
              "The complete code and notes on the parts that took extra work.",
              "The observed result, problems found and what I would change next time.",
            ],
          },
          { type: "h", text: "Arduino and ESP32 on the same plan" },
          {
            type: "p",
            text: "The Arduino ecosystem is a good starting point thanks to its simplicity and the number of examples. The M5StickS3, my first ESP32, arrives in 2027 as the board where I will apply that with built-in Wi-Fi and Bluetooth, which open the door to connected projects. The C++ basics and input/output logic are similar, so learning one helps with the other.",
          },
          {
            type: "note",
            title: "Next experiment",
            text: "After the blinking LED, the plan is to read a temperature sensor and turn on an LED when the reading crosses a set threshold. Simple, measurable and easy to document.",
          },
          {
            type: "p",
            text: "I will record this journey here on the blog as the experiments and lessons happen.",
          },
        ],
      },
    },
    {
      id: "rust-depois-de-javascript-e-python",
      date: "2027-01-01",
      updated: "2027-01-01",
      category: "studies",
      tags: ["Rust", "JavaScript", "Python"],
      pt: {
        title: "Por que estudar Rust depois de JavaScript e Python",
        excerpt:
          "O que chama a atenção em Rust quando a base já vem de duas linguagens tão diferentes entre si, e por que o estudo formal ficou para 2027.",
        body: [
          {
            type: "p",
            text: "JavaScript e Python resolvem muitos problemas do dia a dia sem complicação. Os dois são linguagens de tipagem dinâmica e com coleta de lixo, ou seja, grande parte do gerenciamento de memória fica por conta do runtime. Estudar Rust é justamente escolher o caminho oposto para aprender algo novo.",
          },
          { type: "h", text: "O que muda com Rust" },
          {
            type: "list",
            items: [
              "O sistema de posse e empréstimos controla quem pode usar cada valor e por quanto tempo.",
              "Muitos erros de memória e de concorrência aparecem na compilação, antes de o programa rodar.",
              "O compilador é rigoroso e as mensagens de erro explicam o motivo e sugerem correções.",
              "A linguagem gera executáveis rápidos e não precisa de um runtime separado.",
            ],
          },
          {
            type: "code",
            lang: "rust",
            code: [
              "fn main() {",
              "    let linguagens = [\"JavaScript\", \"Python\", \"Rust\"];",
              "    for linguagem in linguagens {",
              "        println!(\"Estudando {}\", linguagem);",
              "    }",
              "}",
            ].join("\n"),
          },
          { type: "h", text: "Sem abandonar o que já funciona" },
          {
            type: "p",
            text: "A ideia não é abandonar JavaScript ou Python. Cada linguagem tem seu espaço: JavaScript no navegador e no Node.js, Python em scripts e dados, Rust em sistemas, ferramentas de linha de comando e tudo que precisa de desempenho e memória previsíveis.",
          },
          {
            type: "p",
            text: "Aprender uma terceira linguagem com paradigmas diferentes também melhora a forma como escrevo código nas outras duas. Conceitos como imutabilidade por padrão, tratamento explícito de erros e tipos bem definidos aparecem em Rust de forma bem direta.",
          },
          { type: "h", text: "Como pretendo estudar" },
          {
            type: "list",
            items: [
              "Começar pela sintaxe, tipos e controle de fluxo com exercícios curtos.",
              "Entender posse, empréstimos e tempos de vida com exemplos pequenos.",
              "Escrever uma ferramenta de linha de comando simples para juntar tudo.",
              "Registrar cada etapa em textos como este.",
            ],
          },
          {
            type: "quote",
            text: "Aprender uma linguagem nova vai além de decorar sintaxe: é ganhar outro jeito de olhar para os mesmos problemas.",
          },
          {
            type: "p",
            text: "Rust está no radar para 2027, quando começo o estudo formal e os primeiros exercícios. Antes disso, alguns vídeos e testes soltos com a linguagem entram só como treinamento prévio. Conforme o estudo avançar, este blog vira o lugar natural para comparar as três linguagens com exemplos práticos.",
          },
        ],
      },
      en: {
        title: "Why study Rust after JavaScript and Python",
        excerpt:
          "What stands out about Rust when your foundation already comes from two very different languages, and why the formal study is set for 2027.",
        body: [
          {
            type: "p",
            text: "JavaScript and Python solve many everyday problems without much fuss. Both are dynamically typed languages with garbage collection, meaning the runtime handles most memory management. Studying Rust is choosing the opposite path on purpose, to learn something new.",
          },
          { type: "h", text: "What changes with Rust" },
          {
            type: "list",
            items: [
              "The ownership and borrowing system controls who can use each value and for how long.",
              "Many memory and concurrency bugs show up at compile time, before the program runs.",
              "The compiler is strict, and its error messages explain the reason and suggest fixes.",
              "The language produces fast executables and needs no separate runtime.",
            ],
          },
          {
            type: "code",
            lang: "rust",
            code: [
              "fn main() {",
              "    let languages = [\"JavaScript\", \"Python\", \"Rust\"];",
              "    for language in languages {",
              "        println!(\"Studying {}\", language);",
              "    }",
              "}",
            ].join("\n"),
          },
          { type: "h", text: "Without abandoning what already works" },
          {
            type: "p",
            text: "The point is not to abandon JavaScript or Python. Each language has its place: JavaScript in the browser and on Node.js, Python in scripts and data, Rust in systems, command-line tools and anything that needs predictable performance and memory use.",
          },
          {
            type: "p",
            text: "Learning a third language with different paradigms also improves how I write code in the other two. Concepts such as immutable by default, explicit error handling and well-defined types appear very directly in Rust.",
          },
          { type: "h", text: "How I plan to study" },
          {
            type: "list",
            items: [
              "Start with syntax, types and control flow through short exercises.",
              "Understand ownership, borrowing and lifetimes with small examples.",
              "Build a simple command-line tool to bring everything together.",
              "Record each step in posts like this one.",
            ],
          },
          {
            type: "quote",
            text: "Learning a new language goes beyond memorising syntax: it gives you another way to look at the same problems.",
          },
          {
            type: "p",
            text: "Rust is on the radar for 2027, when I start the formal study and the first exercises. Before that, a few videos and loose tests with the language count only as prior training. As the study moves forward, this blog becomes the natural place to compare the three languages with practical examples.",
          },
        ],
      },
    },
  ];

  var CHANGELOG = [
    {
      version: "1.0.0",
      date: "2027-01-01",
      kind: "release",
      pt: {
        title: "Lançamento do GibsonUIX",
        description:
          "A primeira versão do site: portfólio, base técnica e canais de contato feitos em HTML, CSS e JavaScript.",
        changes: [
          "Site estático sem frameworks, CDNs ou dependências externas, com tema AMOLED padrão e destaque Vermelho.",
          "Nove cores de destaque, tema claro/escuro e três temas sazonais automáticos: Halloween, Natal e Ano Novo.",
          "Painel de configurações acessível e conteúdo em português e inglês, com detecção do idioma do sistema e troca manual.",
          "Seções de apresentação, base técnica, contato (Discord, Telegram e Mastodon) e rodapé, com layout responsivo e suporte a teclado.",
        ],
      },
      en: {
        title: "GibsonUIX launch",
        description:
          "The first version of the site: portfolio, tech stack and contact channels built with HTML, CSS and JavaScript.",
        changes: [
          "Static site with no frameworks, CDNs or external dependencies, defaulting to the AMOLED theme with a Red accent.",
          "Nine accent colours, light/dark themes and three automatic seasonal themes: Halloween, Christmas and New Year.",
          "Accessible settings panel and Portuguese and English content, with system language detection and manual switching.",
          "Introduction, tech stack, contact (Discord, Telegram and Mastodon) and footer sections, with responsive layout and keyboard support.",
        ],
      },
    },
  ];

  global.GibsonContent = Object.freeze({
    author: "GibsonUIX",
    projects: PROJECTS,
    posts: POSTS,
    changelog: CHANGELOG,
  });
})(window);
