(function (global) {
  "use strict";

  var doc = global.document;
  var root = doc.documentElement;

  var STORAGE_KEY = "gibsonuix.lang";
  var DEFAULT_LANGUAGE = "pt";
  var LANGUAGES = ["pt", "en"];
  var HTML_LANG = { pt: "pt-BR", en: "en" };
  var PENDING_CLASS = "i18n-pending";

  var MESSAGES = {
    pt: {
      "app.title": "GibsonUIX — Código, runtime e hardware",
      "app.description":
        "GibsonUIX: JavaScript e Python, Node.js como runtime, Docker e Git, estudos de C++ com o M5StickS3 e Rust. Gosto de projetos FOSS e pretendo entrar em algum.",
      "a11y.skip": "Pular para o conteúdo",

      "topbar.brandAria": "GibsonUIX — ir para o início",
      "topbar.actionsAria": "Configurações do site",

      "tabs.aria": "Seções do site",
      "tabs.home": "Início",
      "tabs.projects": "Projetos",
      "tabs.blog": "Blog",
      "tabs.contact": "Contato",
      "tabs.updates": "Atualizações",

      "settings.title": "Configurações",
      "settings.accent": "Cor de destaque",
      "settings.theme": "Tema",
      "settings.language": "Idioma",
      "theme.dark": "Escuro",
      "theme.light": "Claro",

      "common.seasonal": "Sazonal",
      "common.stack": "Stack",
      "common.languages": "Linguagens",
      "common.runtime": "Runtime",
      "common.tools": "Ferramentas",
      "common.nextStudy": "Próximo estudo",
      "common.hardware": "Hardware",
      "common.contact": "Contato",
      "common.opensNewTab": "(abre em nova aba)",
      "common.clearFilters": "Limpar filtros",
      "common.readTime": "{minutes} min de leitura",

      "home.seeMorePosts": "Ver mais blogs",
      "home.seeMoreProjects": "Ver mais projetos",

      "accent.preto": "Preto",
      "accent.roxo": "Roxo",
      "accent.rosa": "Rosa",
      "accent.vermelho": "Vermelho",
      "accent.laranja": "Laranja",
      "accent.amarelo": "Amarelo",
      "accent.verde": "Verde",
      "accent.ciano": "Ciano",
      "accent.azul": "Azul",
      "accent.halloween": "Halloween",
      "accent.natal": "Natal",
      "accent.ano-novo": "Ano Novo",

      "season.hint.halloween":
        "Disponível em 31 de outubro; libera automaticamente nessa data.",
      "season.hint.natal":
        "Disponível em 24 e 25 de dezembro; libera automaticamente nessas datas.",
      "season.hint.ano-novo":
        "Disponível em 31 de dezembro e 1º de janeiro; libera automaticamente nessas datas.",

      "hero.eyebrow": "Código, runtime e hardware",
      "hero.lead":
        "Base em JavaScript e Python. Runtime Node.js. Ferramentas: Docker e Git. Estudos de C++ com o M5StickS3 e de Rust.",
      "hero.body":
        "Node.js não é uma linguagem de programação em si, e sim um ambiente de execução JavaScript, com funcionamento já dominado na prática. Em hardware, o foco é estudar C++ para customizar o M5StickS3 e criar coisas novas. Também gosto de projetos FOSS e, no futuro, pretendo entrar em algum. Já tive experiência com algumas distros Linux, então sei um pouco.",
      "hero.ctaStack": "Ver base técnica",
      "hero.factsAria": "Resumo de stack, estudo e hardware",
      "hero.fact.cppNote": "(C++ · primeiro ESP32)",

      "stack.title": "Base técnica",
      "stack.description":
        "Linguagens, runtime, ferramentas, próximo estudo e hardware.",
      "stack.languages.badge": "Base sólida",
      "stack.languages.title": "JavaScript e Python",
      "stack.languages.copy":
        "As duas linguagens com base sólida, usadas em lógica, automação e desenvolvimento de aplicações.",
      "stack.runtime.copy":
        "Não é uma linguagem de programação em si. É um ambiente de execução JavaScript fora do navegador, com funcionamento dominado na prática.",
      "stack.rust.copy":
        "Próxima linguagem em estudo, depois de JavaScript e Python, com início em 2027.",
      "stack.hardware.title": "M5StickS3 e C++",
      "stack.hardware.copy":
        "Estudo de C++ em 2027 voltado para customizações e novas criações com o M5StickS3, meu primeiro ESP32. O foco é a placa e o código.",
      "stack.hardware.tagsAria": "Hardware e linguagem",
      "stack.hardware.cppTag": "C++ (base)",
      "stack.docker.badge": "Containers",
      "stack.docker.copy":
        "Containers para empacotar a aplicação e o ambiente de execução de forma isolada e reproduzível.",
      "stack.git.badge": "Versionamento",
      "stack.git.copy":
        "Controle de versão distribuído para acompanhar alterações no código e manter o histórico do projeto.",

      "projects.eyebrow": "Projetos",
      "projects.title": "Projetos e planos",
      "projects.description":
        "Ferramentas e projetos úteis para outras pessoas, concluídos ou planejados, com status, stack, objetivos e próximos passos, tudo atualizado por aqui.",
      "projects.page.metaTitle": "Projetos — GibsonUIX",
      "projects.page.title": "Todos os projetos",
      "projects.page.description":
        "Todas as ferramentas e projetos úteis, com status, stack, objetivos, progresso e próximos passos, cada item atualizado por aqui.",
      "projects.noscript": "Ative o JavaScript para ver os projetos.",
      "projects.statsAria": "Resumo dos projetos",
      "projects.stats.total": "Total de projetos",
      "projects.stats.building": "Em andamento",
      "projects.stats.planned": "Planejados",
      "projects.stats.study": "Em estudo",
      "projects.stats.paused": "Pausados",
      "projects.stats.done": "Concluídos",
      "projects.filter.label": "Filtrar por status",
      "projects.filter.all": "Todos",
      "projects.featured": "Fixado",
      "projects.status.building": "Em andamento",
      "projects.status.planned": "Planejado",
      "projects.status.study": "Em estudo",
      "projects.status.paused": "Pausado",
      "projects.status.done": "Concluído",
      "projects.goals": "O que está planejado",
      "projects.delivered": "O que foi entregue",
      "projects.nextStep": "Próximo passo",
      "projects.progress": "Progresso",
      "projects.progressAria": "Progresso do projeto: {percent}%",
      "projects.stack": "Stack",
      "projects.updated": "Atualizado em {date}",
      "projects.openLink": "Abrir link",
      "projects.emptyTitle": "Nenhum projeto por aqui",
      "projects.emptyText":
        "Nenhum projeto com esse status por enquanto. Tente outro filtro.",

      "blog.eyebrow": "Blog",
      "blog.title": "Textos e novidades",
      "blog.description":
        "Anotações próprias sobre código, estudos, hardware e bastidores dos projetos, com data, categoria, tempo de leitura e leitor integrado.",
      "blog.page.metaTitle": "Blog — GibsonUIX",
      "blog.page.title": "Todos os textos",
      "blog.page.description":
        "Arquivo completo do blog: todos os textos, com busca por palavra, filtros por categoria, tempo de leitura e leitor integrado.",
      "blog.noscript": "Ative o JavaScript para ver os textos do blog.",
      "blog.searchLabel": "Buscar textos",
      "blog.searchPlaceholder": "Buscar por título, tema ou palavra…",
      "blog.filter.label": "Filtrar por categoria",
      "blog.filter.all": "Todos",
      "blog.category.behind": "Bastidores",
      "blog.category.studies": "Estudos",
      "blog.category.hardware": "Hardware",
      "blog.category.notes": "Notas",
      "blog.results": "Resultados: {count} de {total}",
      "blog.featured": "Fixado",
      "blog.latest": "Mais recente",
      "blog.readArticle": "Ler artigo",
      "blog.readArticleAria": "Ler artigo: {title} ({minutes} min de leitura)",
      "blog.tagsAria": "Assuntos do texto",
      "blog.by": "por {author}",
      "blog.updated": "Atualizado em {date}",
      "blog.emptyTitle": "Nenhum texto encontrado",
      "blog.emptyText":
        "Tente outro termo ou remova os filtros para ver todos os textos.",

      "changelog.page.metaTitle": "Registro de alterações — GibsonUIX",
      "changelog.page.title": "Registro de alterações",
      "changelog.page.description":
        "Tudo o que mudou no site, versão por versão: novidades, melhorias e correções com data e detalhes.",
      "changelog.noscript":
        "Ative o JavaScript para ver o registro de alterações.",
      "changelog.statsAria": "Resumo do registro de alterações",
      "changelog.listAria": "Histórico de versões do site",
      "changelog.current": "Versão atual",
      "changelog.versions": "Versões registradas",
      "changelog.lastUpdate": "Última atualização",
      "changelog.latest": "Mais recente",
      "changelog.changesAria": "Alterações da versão {version}",
      "changelog.kind.release": "Lançamento",
      "changelog.kind.new": "Novidade",
      "changelog.kind.improved": "Melhoria",
      "changelog.kind.fixed": "Correção",

      "reader.kicker": "Artigo",
      "reader.dialogAria": "Leitor de artigos",
      "reader.close": "Fechar leitor",
      "reader.progressAria": "Progresso da leitura",
      "reader.copyLink": "Copiar link",
      "reader.linkCopied": "Link copiado",
      "reader.linkError": "Não foi possível copiar o link",
      "reader.copyCode": "Copiar código",
      "reader.codeCopied": "Código copiado",
      "reader.codeError": "Não foi possível copiar o código",
      "reader.tagsAria": "Assuntos deste texto",
      "reader.navAria": "Outros textos do blog",
      "reader.prev": "Anterior",
      "reader.next": "Próximo",

      "contact.eyebrow": "Contato",
      "contact.title": "Canais diretos",
      "contact.description":
        "No Discord, o nick é copiado ao clicar. Telegram e Mastodon abrem em uma nova aba.",
      "contact.discord.hint": "Clique para copiar o nick",
      "contact.discord.copiedHint": "Copiado. Clique para copiar de novo.",
      "contact.discord.aria": "Copiar nick do Discord: {handle}",
      "contact.discord.ariaCopied":
        "Nick do Discord copiado: {handle}. Clique para copiar novamente.",
      "contact.telegram.hint": "Abrir conversa no Telegram",
      "contact.mastodon.hint": "Abrir perfil no Mastodon",

      "toast.discordCopied": "Nick do Discord copiado: {handle}",
      "toast.discordError":
        "Não foi possível copiar. Nick do Discord: {handle}",

      "footer.brandAria": "GibsonUIX — voltar ao topo",
      "footer.changelog": "Ver changelog",
      "footer.backToTop": "Voltar ao topo",
    },

    en: {
      "app.title": "GibsonUIX — Code, runtime and hardware",
      "app.description":
        "GibsonUIX: JavaScript and Python, Node.js as a runtime, Docker and Git, C++ studies with the M5StickS3 and Rust. I like FOSS projects and plan to join one.",
      "a11y.skip": "Skip to content",

      "topbar.brandAria": "GibsonUIX — go to the top",
      "topbar.actionsAria": "Site settings",

      "tabs.aria": "Site sections",
      "tabs.home": "Home",
      "tabs.projects": "Projects",
      "tabs.blog": "Blog",
      "tabs.contact": "Contact",
      "tabs.updates": "Updates",

      "settings.title": "Settings",
      "settings.accent": "Accent color",
      "settings.theme": "Theme",
      "settings.language": "Language",
      "theme.dark": "Dark",
      "theme.light": "Light",

      "common.seasonal": "Seasonal",
      "common.stack": "Stack",
      "common.languages": "Languages",
      "common.runtime": "Runtime",
      "common.tools": "Tools",
      "common.nextStudy": "Next study",
      "common.hardware": "Hardware",
      "common.contact": "Contact",
      "common.opensNewTab": "(opens in a new tab)",
      "common.clearFilters": "Clear filters",
      "common.readTime": "{minutes} min read",

      "home.seeMorePosts": "See more posts",
      "home.seeMoreProjects": "See more projects",

      "accent.preto": "Black",
      "accent.roxo": "Purple",
      "accent.rosa": "Pink",
      "accent.vermelho": "Red",
      "accent.laranja": "Orange",
      "accent.amarelo": "Yellow",
      "accent.verde": "Green",
      "accent.ciano": "Cyan",
      "accent.azul": "Blue",
      "accent.halloween": "Halloween",
      "accent.natal": "Christmas",
      "accent.ano-novo": "New Year",

      "season.hint.halloween":
        "Available on October 31; unlocks automatically on that date.",
      "season.hint.natal":
        "Available on December 24 and 25; unlocks automatically on those dates.",
      "season.hint.ano-novo":
        "Available on December 31 and January 1; unlocks automatically on those dates.",

      "hero.eyebrow": "Code, runtime and hardware",
      "hero.lead":
        "Foundation in JavaScript and Python. Node.js runtime. Tools: Docker and Git. C++ studies with the M5StickS3 and Rust.",
      "hero.body":
        "Node.js is not a programming language itself, but a JavaScript runtime, one already used with confidence in practice. On the hardware side, the focus is studying C++ to customise the M5StickS3 and build new things. I also like FOSS projects and, in the future, I plan to join one. I already have experience with a few Linux distros, so I know a little.",
      "hero.ctaStack": "See tech stack",
      "hero.factsAria": "Stack, study and hardware summary",
      "hero.fact.cppNote": "(C++ · first ESP32)",

      "stack.title": "Tech stack",
      "stack.description":
        "Languages, runtime, tooling, next study topic and hardware.",
      "stack.languages.badge": "Solid foundation",
      "stack.languages.title": "JavaScript and Python",
      "stack.languages.copy":
        "The two languages with a solid foundation, used for logic, automation and application development.",
      "stack.runtime.copy":
        "Not a programming language itself. It is a JavaScript runtime outside the browser, already used with confidence in practice.",
      "stack.rust.copy":
        "The next language to study after JavaScript and Python, starting in 2027.",
      "stack.hardware.title": "M5StickS3 and C++",
      "stack.hardware.copy":
        "A C++ study in 2027 focused on customisations and new creations with the M5StickS3, my first ESP32. The focus is the board and the code.",
      "stack.hardware.tagsAria": "Hardware and language",
      "stack.hardware.cppTag": "C++ (basics)",
      "stack.docker.badge": "Containers",
      "stack.docker.copy":
        "Containers to package the application and its runtime environment in an isolated, reproducible way.",
      "stack.git.badge": "Version control",
      "stack.git.copy":
        "Distributed version control to track code changes and keep the project history.",

      "projects.eyebrow": "Projects",
      "projects.title": "Projects and plans",
      "projects.description":
        "Useful tools and projects for other people, finished or planned, with status, stack, goals and next steps, all updated here.",
      "projects.page.metaTitle": "Projects — GibsonUIX",
      "projects.page.title": "All projects",
      "projects.page.description":
        "Every useful tool and project, with status, stack, goals, progress and next steps, each item updated here.",
      "projects.noscript": "Enable JavaScript to see the projects.",
      "projects.statsAria": "Projects overview",
      "projects.stats.total": "All projects",
      "projects.stats.building": "In progress",
      "projects.stats.planned": "Planned",
      "projects.stats.study": "In study",
      "projects.stats.paused": "Paused",
      "projects.stats.done": "Completed",
      "projects.filter.label": "Filter by status",
      "projects.filter.all": "All",
      "projects.featured": "Pinned",
      "projects.status.building": "In progress",
      "projects.status.planned": "Planned",
      "projects.status.study": "In study",
      "projects.status.paused": "Paused",
      "projects.status.done": "Completed",
      "projects.goals": "What is planned",
      "projects.delivered": "What was delivered",
      "projects.nextStep": "Next step",
      "projects.progress": "Progress",
      "projects.progressAria": "Project progress: {percent}%",
      "projects.stack": "Stack",
      "projects.updated": "Updated on {date}",
      "projects.openLink": "Open link",
      "projects.emptyTitle": "No projects here",
      "projects.emptyText": "No projects with this status yet. Try another filter.",

      "blog.eyebrow": "Blog",
      "blog.title": "Writing and news",
      "blog.description":
        "Personal notes on code, studies, hardware and behind-the-scenes work, with dates, categories, reading time and an integrated reader.",
      "blog.page.metaTitle": "Blog — GibsonUIX",
      "blog.page.title": "All posts",
      "blog.page.description":
        "The complete blog archive: every post, with keyword search, category filters, reading time and an integrated reader.",
      "blog.noscript": "Enable JavaScript to see the blog posts.",
      "blog.searchLabel": "Search posts",
      "blog.searchPlaceholder": "Search by title, topic or keyword…",
      "blog.filter.label": "Filter by category",
      "blog.filter.all": "All",
      "blog.category.behind": "Behind the scenes",
      "blog.category.studies": "Study notes",
      "blog.category.hardware": "Hardware",
      "blog.category.notes": "Notes",
      "blog.results": "Results: {count} of {total}",
      "blog.featured": "Pinned",
      "blog.latest": "Latest",
      "blog.readArticle": "Read article",
      "blog.readArticleAria": "Read article: {title} ({minutes} min read)",
      "blog.tagsAria": "Post topics",
      "blog.by": "by {author}",
      "blog.updated": "Updated on {date}",
      "blog.emptyTitle": "No posts found",
      "blog.emptyText": "Try another term or clear the filters to see all posts.",

      "changelog.page.metaTitle": "Changelog — GibsonUIX",
      "changelog.page.title": "Changelog",
      "changelog.page.description":
        "Everything that changed on the site, version by version: new features, improvements and fixes with dates and details.",
      "changelog.noscript": "Enable JavaScript to see the changelog.",
      "changelog.statsAria": "Changelog overview",
      "changelog.listAria": "Site release history",
      "changelog.current": "Current version",
      "changelog.versions": "Recorded versions",
      "changelog.lastUpdate": "Last update",
      "changelog.latest": "Latest",
      "changelog.changesAria": "Changes in version {version}",
      "changelog.kind.release": "Release",
      "changelog.kind.new": "New",
      "changelog.kind.improved": "Improvement",
      "changelog.kind.fixed": "Fix",

      "reader.kicker": "Article",
      "reader.dialogAria": "Article reader",
      "reader.close": "Close reader",
      "reader.progressAria": "Reading progress",
      "reader.copyLink": "Copy link",
      "reader.linkCopied": "Link copied",
      "reader.linkError": "Could not copy the link",
      "reader.copyCode": "Copy code",
      "reader.codeCopied": "Code copied",
      "reader.codeError": "Could not copy the code",
      "reader.tagsAria": "Topics in this post",
      "reader.navAria": "More blog posts",
      "reader.prev": "Previous",
      "reader.next": "Next",

      "contact.eyebrow": "Contact",
      "contact.title": "Direct channels",
      "contact.description":
        "On Discord, clicking copies the username. Telegram and Mastodon open in a new tab.",
      "contact.discord.hint": "Click to copy the username",
      "contact.discord.copiedHint": "Copied. Click to copy again.",
      "contact.discord.aria": "Copy Discord username: {handle}",
      "contact.discord.ariaCopied":
        "Discord username copied: {handle}. Click to copy again.",
      "contact.telegram.hint": "Open chat on Telegram",
      "contact.mastodon.hint": "Open profile on Mastodon",

      "toast.discordCopied": "Discord username copied: {handle}",
      "toast.discordError": "Could not copy. Discord username: {handle}",

      "footer.brandAria": "GibsonUIX — back to top",
      "footer.changelog": "View changelog",
      "footer.backToTop": "Back to top",
    },
  };

  function normalizeLanguage(value) {
    if (typeof value !== "string") {
      return null;
    }

    var lower = value.toLowerCase();
    for (var i = 0; i < LANGUAGES.length; i += 1) {
      var code = LANGUAGES[i];
      if (
        lower === code ||
        lower.indexOf(code + "-") === 0 ||
        lower.indexOf(code + "_") === 0
      ) {
        return code;
      }
    }
    return null;
  }

  function readStorage() {
    try {
      return global.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function writeStorage(value) {
    try {
      global.localStorage.setItem(STORAGE_KEY, value);
    } catch (error) {
    }
  }

  function getStoredLanguage() {
    return normalizeLanguage(readStorage());
  }

  function detectSystemLanguage() {
    var nav = global.navigator || {};
    var candidates = [];

    if (nav.languages && typeof nav.languages.length === "number") {
      for (var i = 0; i < nav.languages.length; i += 1) {
        candidates.push(nav.languages[i]);
      }
    }
    if (nav.language) {
      candidates.push(nav.language);
    }

    for (var j = 0; j < candidates.length; j += 1) {
      var normalized = normalizeLanguage(candidates[j]);
      if (normalized) {
        return normalized;
      }
    }
    return DEFAULT_LANGUAGE;
  }

  function translate(key, vars) {
    var dict = MESSAGES[currentLanguage] || MESSAGES[DEFAULT_LANGUAGE];
    var value = Object.prototype.hasOwnProperty.call(dict, key)
      ? dict[key]
      : null;

    if (value == null && currentLanguage !== DEFAULT_LANGUAGE) {
      var fallback = MESSAGES[DEFAULT_LANGUAGE];
      value = Object.prototype.hasOwnProperty.call(fallback, key)
        ? fallback[key]
        : null;
    }

    if (value == null) {
      return key;
    }

    if (!vars) {
      return value;
    }

    return value.replace(/\{(\w+)\}/g, function (match, name) {
      return Object.prototype.hasOwnProperty.call(vars, name)
        ? String(vars[name])
        : match;
    });
  }

  var currentLanguage = getStoredLanguage() || detectSystemLanguage();
  var hasApplied = false;

  function applyRootLanguage() {
    root.setAttribute("lang", HTML_LANG[currentLanguage]);
    root.setAttribute("data-lang", currentLanguage);
  }

  function applyTranslations() {
    var textNodes = doc.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i += 1) {
      var key = textNodes[i].getAttribute("data-i18n");
      if (key) {
        textNodes[i].textContent = translate(key);
      }
    }

    var attrNodes = doc.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrNodes.length; j += 1) {
      var spec = attrNodes[j].getAttribute("data-i18n-attr");
      if (!spec) {
        continue;
      }

      var pairs = spec.split(";");
      for (var k = 0; k < pairs.length; k += 1) {
        var separator = pairs[k].indexOf(":");
        if (separator === -1) {
          continue;
        }
        var attr = pairs[k].slice(0, separator).trim();
        var attrKey = pairs[k].slice(separator + 1).trim();
        if (attr && attrKey) {
          attrNodes[j].setAttribute(attr, translate(attrKey));
        }
      }
    }
  }

  function syncLanguageControls() {
    var options = doc.querySelectorAll("[data-lang-option]");
    for (var i = 0; i < options.length; i += 1) {
      var selected =
        options[i].getAttribute("data-lang-option") === currentLanguage;
      options[i].setAttribute("aria-checked", selected ? "true" : "false");
      options[i].tabIndex = selected ? 0 : -1;
    }
  }

  function applyLanguage(notify) {
    applyRootLanguage();
    applyTranslations();
    syncLanguageControls();
    root.classList.remove(PENDING_CLASS);

    hasApplied = true;

    if (notify) {
      doc.dispatchEvent(new CustomEvent("gibsonuix:languagechange"));
    }

    return currentLanguage;
  }

  function setLanguage(language, options) {
    var normalized = normalizeLanguage(language);
    if (!normalized) {
      return currentLanguage;
    }

    var persist = !options || options.persist !== false;
    if (persist) {
      writeStorage(normalized);
    }

    if (normalized === currentLanguage && hasApplied) {
      return currentLanguage;
    }

    currentLanguage = normalized;
    applyLanguage(true);
    return currentLanguage;
  }

  global.addEventListener("storage", function (event) {
    if (event.key !== STORAGE_KEY && event.key !== null) {
      return;
    }

    var next = getStoredLanguage() || detectSystemLanguage();
    if (next !== currentLanguage) {
      currentLanguage = next;
      applyLanguage(true);
    }
  });

  applyRootLanguage();

  if (currentLanguage !== DEFAULT_LANGUAGE && doc.readyState === "loading") {
    root.classList.add(PENDING_CLASS);
  }

  function start() {
    applyLanguage(true);
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }

  global.GibsonI18n = Object.freeze({
    getLanguage: function () {
      return currentLanguage;
    },
    t: translate,
    setLanguage: setLanguage,
  });
})(window);
