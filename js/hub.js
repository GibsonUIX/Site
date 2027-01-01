(function (global) {
  "use strict";

  var doc = global.document;
  var root = doc.documentElement;
  var SVG_NS = "http://www.w3.org/2000/svg";
  var WORDS_PER_MINUTE = 200;
  var HOME_POST_LIMIT = 4;
  var HOME_PROJECT_LIMIT = 3;

  var STATUS_ORDER = ["building", "planned", "study", "paused", "done"];
  var CATEGORY_ORDER = ["behind", "studies", "hardware", "notes"];
  var STATUS_FALLBACK = {
    building: "Em andamento",
    planned: "Planejado",
    study: "Em estudo",
    paused: "Pausado",
    done: "Concluído",
  };
  var CATEGORY_FALLBACK = {
    behind: "Bastidores",
    studies: "Estudos",
    hardware: "Hardware",
    notes: "Notas",
  };
  var CHANGELOG_KINDS = ["release", "new", "improved", "fixed"];
  var CHANGELOG_KIND_FALLBACK = {
    release: "Lançamento",
    new: "Novidade",
    improved: "Melhoria",
    fixed: "Correção",
  };
  var CATEGORY_ICONS = {
    behind: "pen",
    studies: "book",
    hardware: "chip",
    notes: "article",
  };
  var PROJECT_ICONS = [
    "terminal",
    "containers",
    "hex-nut",
    "chip",
    "code",
    "folder",
    "calendar",
    "article",
  ];
  var LINK_ICONS = [
    "arrow-up-right",
    "code",
    "terminal",
    "article",
    "calendar",
    "folder",
    "book",
  ];

  var content = global.GibsonContent || {
    author: "GibsonUIX",
    projects: [],
    posts: [],
    changelog: [],
  };

  var state = {
    projectStatus: "all",
    blogCategory: "all",
    blogQuery: "",
    activePostId: null,
    lastTrigger: null,
    copyTimers: [],
    announceTimer: 0,
    progressFrame: 0,
  };

  var dom = {};

  function isHomePage() {
    return (
      ((doc.body && doc.body.getAttribute("data-page")) || "home") === "home"
    );
  }

  function t(key, fallback, vars) {
    var i18n = global.GibsonI18n;
    var value = null;

    if (i18n && typeof i18n.t === "function") {
      var translated = i18n.t(key, vars);
      if (translated && translated !== key) {
        value = translated;
      }
    }

    if (value === null) {
      value = fallback == null ? key : fallback;
      if (vars) {
        value = value.replace(/\{(\w+)\}/g, function (match, name) {
          return Object.prototype.hasOwnProperty.call(vars, name)
            ? String(vars[name])
            : match;
        });
      }
    }

    return value;
  }

  function getLang() {
    var i18n = global.GibsonI18n;
    return i18n && typeof i18n.getLanguage === "function"
      ? i18n.getLanguage()
      : "pt";
  }

  function el(tag, className, text) {
    var node = doc.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text != null) {
      node.textContent = text;
    }
    return node;
  }

  function append(parent) {
    for (var i = 1; i < arguments.length; i += 1) {
      if (arguments[i]) {
        parent.appendChild(arguments[i]);
      }
    }
    return parent;
  }

  function clear(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function svgIcon(name, className) {
    var svg = doc.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "icon" + (className ? " " + className : ""));
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    var use = doc.createElementNS(SVG_NS, "use");
    use.setAttribute("href", "#icon-" + name);
    svg.appendChild(use);
    return svg;
  }

  function dataFor(entry) {
    if (!entry) {
      return {};
    }
    return entry[getLang()] || entry.pt || entry.en || {};
  }

  function formatDate(iso, lang) {
    var parts = String(iso || "").split("-");
    if (parts.length !== 3) {
      return iso || "";
    }
    var date = new Date(
      Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])),
    );
    try {
      return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "pt-BR", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(date);
    } catch (error) {
      return iso;
    }
  }

  function countWords(value) {
    var matches = String(value == null ? "" : value).trim().match(/\S+/g);
    return matches ? matches.length : 0;
  }

  function blocksWordCount(blocks) {
    var total = 0;
    (blocks || []).forEach(function (block) {
      if (!block) {
        return;
      }
      if (block.type === "list") {
        (block.items || []).forEach(function (item) {
          total += countWords(item);
        });
      } else if (block.type === "code") {
        total += countWords(block.code);
      } else {
        total += countWords(block.title) + countWords(block.text);
      }
    });
    return total;
  }

  function blocksPlainText(blocks) {
    var parts = [];
    (blocks || []).forEach(function (block) {
      if (!block) {
        return;
      }
      if (block.type === "list") {
        (block.items || []).forEach(function (item) {
          parts.push(item);
        });
      } else if (block.type === "code") {
        parts.push(block.code || "");
      } else {
        parts.push(block.title || "", block.text || "");
      }
    });
    return parts.join(" ");
  }

  function minutesForWords(words) {
    return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
  }

  function projectMinutes(project, locale) {
    var words =
      countWords(locale.title) +
      countWords(locale.summary) +
      countWords(locale.description) +
      countWords(locale.nextStep);
    (locale.goals || []).forEach(function (goal) {
      words += countWords(goal);
    });
    return minutesForWords(words);
  }

  function postMinutes(post, locale) {
    var words =
      countWords(locale.title) +
      countWords(locale.excerpt) +
      blocksWordCount(locale.body);
    return minutesForWords(words);
  }

  function readingLabel(minutes) {
    return t("common.readTime", "{minutes} min de leitura", {
      minutes: minutes,
    });
  }

  function normalizeText(value) {
    var text = String(value == null ? "" : value);
    if (typeof text.normalize === "function") {
      text = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }
    return text.toLowerCase();
  }

  function statusTone(status) {
    if (status === "planned") {
      return "secondary";
    }
    if (status === "study") {
      return "tertiary";
    }
    if (status === "paused") {
      return "neutral";
    }
    return "primary";
  }

  function categoryTone(category) {
    if (category === "studies") {
      return "secondary";
    }
    if (category === "hardware") {
      return "tertiary";
    }
    return "primary";
  }

  function categoryLabel(category) {
    if (!category) {
      return "";
    }
    var fallback = CATEGORY_FALLBACK[category] || category;
    return t("blog.category." + category, fallback);
  }

  function statusLabel(status) {
    var fallback = STATUS_FALLBACK[status] || status;
    return t("projects.status." + status, fallback);
  }

  function changelogKindLabel(kind) {
    var fallback = CHANGELOG_KIND_FALLBACK[kind] || CHANGELOG_KIND_FALLBACK.new;
    return t("changelog.kind." + kind, fallback);
  }

  function hasStatusSeal(status) {
    return status === "done" || status === "paused";
  }

  function buildProjectSeal(status) {
    var seal = el("span", "project-seal project-seal--" + status);
    seal.setAttribute("data-project-seal", status);
    var icon = el("span", "project-seal__icon");
    icon.setAttribute("aria-hidden", "true");
    icon.appendChild(svgIcon(status === "done" ? "check" : "pause"));
    seal.appendChild(icon);
    seal.appendChild(el("span", "project-seal__label", statusLabel(status)));
    return seal;
  }

  function getProjects() {
    return Array.isArray(content.projects) ? content.projects : [];
  }

  function getPosts() {
    return Array.isArray(content.posts) ? content.posts : [];
  }

  function orderedProjects() {
    return getProjects()
      .map(function (project, index) {
        return { project: project, index: index };
      })
      .sort(function (a, b) {
        var pinA = a.project && a.project.featured ? 1 : 0;
        var pinB = b.project && b.project.featured ? 1 : 0;
        if (pinA !== pinB) {
          return pinB - pinA;
        }
        return a.index - b.index;
      })
      .map(function (entry) {
        return entry.project;
      });
  }

  function sortedPosts() {
    return getPosts()
      .map(function (post, index) {
        return { post: post, index: index };
      })
      .sort(function (a, b) {
        var pinA = a.post && a.post.featured ? 1 : 0;
        var pinB = b.post && b.post.featured ? 1 : 0;
        if (pinA !== pinB) {
          return pinB - pinA;
        }
        var dateA = String(a.post.date || "");
        var dateB = String(b.post.date || "");
        if (dateA === dateB) {
          return a.index - b.index;
        }
        return dateA < dateB ? 1 : -1;
      })
      .map(function (entry) {
        return entry.post;
      });
  }

  function pageProjects() {
    var projects = orderedProjects();
    return isHomePage() ? projects.slice(0, HOME_PROJECT_LIMIT) : projects;
  }

  function pagePosts() {
    var posts = sortedPosts();
    return isHomePage() ? posts.slice(0, HOME_POST_LIMIT) : posts;
  }

  function getChangelog() {
    return Array.isArray(content.changelog) ? content.changelog : [];
  }

  function sortedChangelog() {
    return getChangelog()
      .map(function (entry, index) {
        return { entry: entry, index: index };
      })
      .sort(function (a, b) {
        var dateA = String((a.entry && a.entry.date) || "");
        var dateB = String((b.entry && b.entry.date) || "");
        if (dateA === dateB) {
          return a.index - b.index;
        }
        return dateA < dateB ? 1 : -1;
      })
      .map(function (item) {
        return item.entry;
      });
  }

  function latestPostId() {
    var best = null;
    var bestDate = "";
    getPosts().forEach(function (post) {
      var date = String(post.date || "");
      if (!best || date > bestDate) {
        best = post;
        bestDate = date;
      }
    });
    return best ? best.id : null;
  }

  function getPostById(id) {
    var posts = getPosts();
    for (var i = 0; i < posts.length; i += 1) {
      if (posts[i].id === id) {
        return posts[i];
      }
    }
    return null;
  }

  function safeLink(value) {
    var link = String(value || "").trim();
    if (/[\u0000-\u001f\u007f\\]/.test(link)) {
      return "";
    }
    if (
      /^https?:\/\//i.test(link) ||
      /^\.{1,2}\//.test(link) ||
      /^\/(?!\/)/.test(link)
    ) {
      return link;
    }
    return "";
  }

  function projectLinks(project) {
    var list = [];
    if (project && Array.isArray(project.links)) {
      project.links.forEach(function (item) {
        if (item && typeof item.url === "string" && item.url.trim()) {
          list.push(item);
        }
      });
    }
    return list;
  }

  function linkLabel(item) {
    var label = getLang() === "en" ? item.en || item.pt : item.pt || item.en;
    return label || t("projects.openLink", "Abrir link");
  }

  function linkIconName(item) {
    return LINK_ICONS.indexOf(item.icon) !== -1 ? item.icon : "arrow-up-right";
  }

  function metaItem(iconName, text, isoDate) {
    var item = el("span", "meta-item");
    item.appendChild(svgIcon(iconName));
    if (isoDate) {
      var time = el("time", null, text);
      time.dateTime = isoDate;
      item.appendChild(time);
    } else {
      item.appendChild(doc.createTextNode(text));
    }
    return item;
  }

  function makeFilterButton(label, count, dataAttr, value, pressed) {
    var button = el("button", "md-chip filter-chip");
    button.type = "button";
    button.setAttribute(dataAttr, value);
    button.setAttribute("aria-pressed", pressed ? "true" : "false");
    append(
      button,
      el("span", "filter-chip__label", label),
      el("span", "filter-chip__count", String(count)),
    );
    return button;
  }

  function syncFilterSelection(container, dataAttr, current) {
    if (!container) {
      return;
    }
    var buttons = container.querySelectorAll("[" + dataAttr + "]");
    for (var i = 0; i < buttons.length; i += 1) {
      var active = buttons[i].getAttribute(dataAttr) === current;
      buttons[i].setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function renderProjectStats() {
    if (!dom.projectStats) {
      return;
    }
    var projects = pageProjects();
    var counts = { total: projects.length };
    STATUS_ORDER.forEach(function (status) {
      counts[status] = 0;
    });
    projects.forEach(function (project) {
      if (counts[project.status] != null) {
        counts[project.status] += 1;
      }
    });

    clear(dom.projectStats);
    var items = [
      {
        label: t("projects.stats.total", "Projetos no radar"),
        value: counts.total,
      },
    ];
    STATUS_ORDER.forEach(function (status) {
      if (counts[status] > 0) {
        items.push({
          label: t("projects.stats." + status, statusLabel(status)),
          value: counts[status],
        });
      }
    });

    items.forEach(function (item) {
      var stat = el("div", "hub-stat");
      append(
        stat,
        el("dt", "hub-stat__label md-label-medium", item.label),
        el("dd", "hub-stat__value md-headline-small", String(item.value)),
      );
      dom.projectStats.appendChild(stat);
    });
  }

  function renderProjectFilters() {
    if (!dom.projectFilters) {
      return;
    }
    var projects = pageProjects();
    var present = STATUS_ORDER.filter(function (status) {
      return projects.some(function (project) {
        return project.status === status;
      });
    });

    if (
      state.projectStatus !== "all" &&
      present.indexOf(state.projectStatus) === -1
    ) {
      state.projectStatus = "all";
    }

    clear(dom.projectFilters);
    dom.projectFilters.appendChild(
      makeFilterButton(
        t("projects.filter.all", "Todos"),
        projects.length,
        "data-project-filter",
        "all",
        state.projectStatus === "all",
      ),
    );
    present.forEach(function (status) {
      var count = projects.filter(function (project) {
        return project.status === status;
      }).length;
      dom.projectFilters.appendChild(
        makeFilterButton(
          statusLabel(status),
          count,
          "data-project-filter",
          status,
          state.projectStatus === status,
        ),
      );
    });
  }

  function buildProjectCard(project, locale) {
    var tone = statusTone(project.status);
    var iconName =
      PROJECT_ICONS.indexOf(project.icon) !== -1 ? project.icon : "folder";
    var card = el(
      "article",
      "md-card project-card project-card--" + tone + (project.featured ? " project-card--featured" : ""),
    );
    card.setAttribute("data-project-card", project.id);
    card.setAttribute("data-project-status", project.status || "");

    var top = el("header", "project-card__top");
    var icon = el("span", "project-card__icon project-card__icon--" + tone);
    icon.setAttribute("aria-hidden", "true");
    icon.appendChild(svgIcon(iconName));
    var badges = el("div", "project-card__badges");
    if (hasStatusSeal(project.status)) {
      badges.appendChild(buildProjectSeal(project.status));
    } else {
      badges.appendChild(
        el("span", "md-chip md-chip--" + tone, statusLabel(project.status)),
      );
    }
    if (project.featured) {
      badges.appendChild(
        el(
          "span",
          "md-chip md-chip--outlined",
          t("projects.featured", "Fixado"),
        ),
      );
    }
    append(top, icon, badges);

    var body = el("div", "project-card__body");
    append(
      body,
      el(
        "h3",
        "md-headline-small project-card__title",
        locale.title || project.id,
      ),
      el(
        "p",
        "md-body-large project-card__summary",
        locale.summary || "",
      ),
      el(
        "p",
        "md-body-medium project-card__description",
        locale.description || "",
      ),
    );

    var details = el("div", "project-card__details");
    var goalsBlock = el("section", "project-card__block");
    goalsBlock.appendChild(
      el(
        "h4",
        "md-title-small project-card__block-title",
        project.status === "done"
          ? t("projects.delivered", "O que foi entregue")
          : t("projects.goals", "O que está planejado"),
      ),
    );
    var goals = el("ul", "project-goals");
    (locale.goals || []).forEach(function (goal) {
      var item = el("li", "project-goals__item");
      item.appendChild(svgIcon("check", "project-goals__icon"));
      item.appendChild(el("span", null, goal));
      goals.appendChild(item);
    });
    goalsBlock.appendChild(goals);

    var nextBlock = el("section", "project-card__block project-card__block--next");
    nextBlock.appendChild(
      el(
        "h4",
        "md-title-small project-card__block-title",
        t("projects.nextStep", "Próximo passo"),
      ),
    );
    nextBlock.appendChild(
      el("p", "md-body-medium project-card__next", locale.nextStep || ""),
    );
    append(details, goalsBlock, nextBlock);
    body.appendChild(details);
    card.appendChild(top);
    card.appendChild(body);

    if (typeof project.progress === "number" && isFinite(project.progress)) {
      var percent = Math.max(0, Math.min(100, Math.round(project.progress)));
      var progress = el("div", "project-progress");
      var head = el("div", "project-progress__head");
      head.appendChild(
        el(
          "span",
          "md-label-large",
          t("projects.progress", "Progresso"),
        ),
      );
      head.appendChild(
        el(
          "span",
          "md-label-large project-progress__value",
          percent + "%",
        ),
      );
      var track = el("div", "project-progress__track");
      track.setAttribute("role", "progressbar");
      track.setAttribute("aria-valuemin", "0");
      track.setAttribute("aria-valuemax", "100");
      track.setAttribute("aria-valuenow", String(percent));
      track.setAttribute(
        "aria-label",
        t("projects.progressAria", "Progresso do projeto: {percent}%", {
          percent: percent,
        }),
      );
      var bar = el("span", "project-progress__bar");
      bar.style.width = percent + "%";
      track.appendChild(bar);
      append(progress, head, track);
      card.appendChild(progress);
    }

    var footer = el("footer", "project-card__footer");
    var tags = el("ul", "project-card__tags");
    tags.setAttribute("aria-label", t("projects.stack", "Stack"));
    (project.stack || []).forEach(function (tech) {
      var item = el("li");
      item.appendChild(el("span", "md-chip md-chip--outlined", tech));
      tags.appendChild(item);
    });
    footer.appendChild(tags);

    var bottom = el("div", "project-card__bottom");
    var meta = el("div", "project-card__meta");
    meta.appendChild(
      metaItem("clock", readingLabel(projectMinutes(project, locale))),
    );
    if (project.updated) {
      meta.appendChild(
        metaItem(
          "calendar",
          t("projects.updated", "Atualizado em {date}", {
            date: formatDate(project.updated, getLang()),
          }),
          project.updated,
        ),
      );
    }
    bottom.appendChild(meta);

    var actions = el("div", "project-card__links");
    projectLinks(project).forEach(function (item) {
      var href = safeLink(item.url);
      if (!href) {
        return;
      }
      var anchor = el("a", "md-button md-button--outlined project-card__link");
      anchor.href = href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.appendChild(el("span", null, linkLabel(item)));
      anchor.appendChild(svgIcon(linkIconName(item)));
      anchor.appendChild(
        el(
          "span",
          "visually-hidden",
          t("common.opensNewTab", "(abre em nova aba)"),
        ),
      );
      actions.appendChild(anchor);
    });
    if (actions.firstChild) {
      bottom.appendChild(actions);
    }

    footer.appendChild(bottom);
    card.appendChild(footer);
    return card;
  }

  function renderProjects() {
    if (!dom.projectGrid) {
      return;
    }
    var projects = pageProjects();
    var home = isHomePage();
    var visible = projects.filter(function (project) {
      return (
        state.projectStatus === "all" || project.status === state.projectStatus
      );
    });

    if (dom.projectsMore) {
      dom.projectsMore.hidden = !(
        home && getProjects().length > HOME_PROJECT_LIMIT
      );
    }

    clear(dom.projectGrid);
    if (!visible.length) {
      dom.projectGrid.hidden = true;
      if (dom.projectEmpty) {
        dom.projectEmpty.hidden = false;
      }
      return;
    }

    dom.projectGrid.hidden = false;
    if (dom.projectEmpty) {
      dom.projectEmpty.hidden = true;
    }
    visible.forEach(function (project) {
      dom.projectGrid.appendChild(buildProjectCard(project, dataFor(project)));
    });
  }

  function presentCategories(posts) {
    var present = CATEGORY_ORDER.filter(function (category) {
      return posts.some(function (post) {
        return post.category === category;
      });
    });
    posts.forEach(function (post) {
      if (post.category && present.indexOf(post.category) === -1) {
        present.push(post.category);
      }
    });
    return present;
  }

  function renderBlogFilters() {
    if (!dom.blogFilters) {
      return;
    }
    var posts = pagePosts();
    var present = presentCategories(posts);
    if (
      state.blogCategory !== "all" &&
      present.indexOf(state.blogCategory) === -1
    ) {
      state.blogCategory = "all";
    }

    clear(dom.blogFilters);
    dom.blogFilters.appendChild(
      makeFilterButton(
        t("blog.filter.all", "Todos"),
        posts.length,
        "data-blog-filter",
        "all",
        state.blogCategory === "all",
      ),
    );
    present.forEach(function (category) {
      var count = posts.filter(function (post) {
        return post.category === category;
      }).length;
      dom.blogFilters.appendChild(
        makeFilterButton(
          categoryLabel(category),
          count,
          "data-blog-filter",
          category,
          state.blogCategory === category,
        ),
      );
    });
  }

  function postSearchIndex(post) {
    var locale = dataFor(post);
    return normalizeText(
      [
        locale.title || "",
        locale.excerpt || "",
        categoryLabel(post.category),
        (post.tags || []).join(" "),
        blocksPlainText(locale.body),
      ].join(" "),
    );
  }

  function filteredPosts(allPosts) {
    var terms = normalizeText(state.blogQuery)
      .trim()
      .split(/\s+/)
      .filter(function (term) {
        return term.length > 0;
      });

    return allPosts.filter(function (post) {
      if (state.blogCategory !== "all" && post.category !== state.blogCategory) {
        return false;
      }
      if (!terms.length) {
        return true;
      }
      var haystack = postSearchIndex(post);
      return terms.every(function (term) {
        return haystack.indexOf(term) !== -1;
      });
    });
  }

  function buildPostCard(post, locale, isFeatured, isPinned, isLatest) {
    var tone = categoryTone(post.category);
    var minutes = postMinutes(post, locale);
    var category = categoryLabel(post.category);
    var iconName = CATEGORY_ICONS[post.category] || "article";
    var card = el(
      "article",
      "md-card post-card post-card--" + tone + (isFeatured ? " post-card--featured" : ""),
    );
    var link = el("a", "post-card__link");
    link.href = "#post-" + encodeURIComponent(post.id);
    link.setAttribute("data-post-id", post.id);
    link.setAttribute(
      "aria-label",
      t(
        "blog.readArticleAria",
        "Ler artigo: {title} ({minutes} min de leitura)",
        { title: locale.title || post.id, minutes: minutes },
      ),
    );

    var top = el("div", "post-card__top");
    var icon = el("span", "post-card__icon post-card__icon--" + tone);
    icon.setAttribute("aria-hidden", "true");
    icon.appendChild(svgIcon(iconName));
    var badges = el("div", "post-card__badges");
    badges.appendChild(
      el("span", "md-chip md-chip--" + tone, category),
    );
    if (isPinned) {
      badges.appendChild(
        el(
          "span",
          "md-chip md-chip--outlined",
          t("blog.featured", "Fixado"),
        ),
      );
    }
    if (isLatest) {
      badges.appendChild(
        el(
          "span",
          "md-chip md-chip--outlined",
          t("blog.latest", "Mais recente"),
        ),
      );
    }
    append(top, icon, badges);

    var title = el("h3", "post-card__title", locale.title || post.id);
    if (isFeatured) {
      title.classList.add("md-headline-large");
    } else {
      title.classList.add("md-headline-small");
    }

    var excerpt = el("p", "md-body-large post-card__excerpt", locale.excerpt || "");

    var tags = el("ul", "post-card__tags");
    tags.setAttribute(
      "aria-label",
      t("blog.tagsAria", "Assuntos do texto"),
    );
    (post.tags || []).forEach(function (tag) {
      tags.appendChild(el("li", "post-card__tag", "#" + tag));
    });

    var meta = el("div", "post-card__meta");
    meta.appendChild(metaItem("calendar", formatDate(post.date, getLang()), post.date));
    meta.appendChild(metaItem("clock", readingLabel(minutes)));
    meta.appendChild(
      metaItem(
        "pen",
        t("blog.by", "por {author}", { author: content.author || "GibsonUIX" }),
      ),
    );

    var footer = el("div", "post-card__footer");
    var cta = el("span", "post-card__cta");
    append(
      cta,
      el("span", null, t("blog.readArticle", "Ler artigo")),
      svgIcon("arrow-right"),
    );
    footer.appendChild(cta);

    append(link, top, title, excerpt, tags, meta, footer);
    card.appendChild(link);
    return card;
  }

  function findPostLink(id) {
    if (!dom.blogGrid) {
      return null;
    }
    var nodes = dom.blogGrid.querySelectorAll("[data-post-id]");
    for (var i = 0; i < nodes.length; i += 1) {
      if (nodes[i].getAttribute("data-post-id") === id) {
        return nodes[i];
      }
    }
    return null;
  }

  function renderPosts() {
    if (!dom.blogGrid) {
      return;
    }
    var all = pagePosts();
    var filtered = filteredPosts(all);
    var total = all.length;
    var home = isHomePage();
    var unfiltered = state.blogCategory === "all" && state.blogQuery.trim() === "";
    var visible = filtered;

    if (dom.blogMore) {
      dom.blogMore.hidden = !(home && getPosts().length > HOME_POST_LIMIT);
    }

    if (dom.blogResults) {
      dom.blogResults.textContent = t(
        "blog.results",
        "Resultados: {count} de {total}",
        { count: visible.length, total: total },
      );
    }

    clear(dom.blogGrid);
    if (!visible.length) {
      dom.blogGrid.hidden = true;
      if (dom.blogEmpty) {
        dom.blogEmpty.hidden = false;
      }
      if (dom.blogEmptyReset) {
        dom.blogEmptyReset.hidden = total === 0;
      }
      return;
    }

    dom.blogGrid.hidden = false;
    if (dom.blogEmpty) {
      dom.blogEmpty.hidden = true;
    }

    var showLatest = unfiltered;
    var latestId = showLatest ? latestPostId() : null;
    var hasPinned = visible.some(function (post) {
      return !!post.featured;
    });
    visible.forEach(function (post, index) {
      var isPinned = !!post.featured;
      var isFeatured = isPinned || (!hasPinned && index === 0);
      dom.blogGrid.appendChild(
        buildPostCard(
          post,
          dataFor(post),
          isFeatured,
          isPinned,
          showLatest && post.id === latestId && !isPinned,
        ),
      );
    });

    if (state.activePostId && dom.reader && dom.reader.open) {
      var replacement = findPostLink(state.activePostId);
      if (replacement) {
        state.lastTrigger = replacement;
      }
    }
  }

  function renderChangelog() {
    var entries = sortedChangelog();
    var latest = entries.length ? entries[0] : null;

    if (dom.changelogStats) {
      clear(dom.changelogStats);
      dom.changelogStats.hidden = entries.length === 0;
      if (latest) {
        var current = el("div", "hub-stat");
        append(
          current,
          el(
            "dt",
            "hub-stat__label md-label-medium",
            t("changelog.current", "Versão atual"),
          ),
          el(
            "dd",
            "hub-stat__value md-headline-small",
            "v" + String(latest.version || ""),
          ),
        );

        var versions = el("div", "hub-stat");
        append(
          versions,
          el(
            "dt",
            "hub-stat__label md-label-medium",
            t("changelog.versions", "Versões registradas"),
          ),
          el("dd", "hub-stat__value md-headline-small", String(entries.length)),
        );

        var last = el("div", "hub-stat");
        var lastDate = el("dd", "hub-stat__value md-title-large");
        var time = el("time", null, formatDate(latest.date, getLang()));
        time.dateTime = String(latest.date || "");
        lastDate.appendChild(time);
        append(
          last,
          el(
            "dt",
            "hub-stat__label md-label-medium",
            t("changelog.lastUpdate", "Última atualização"),
          ),
          lastDate,
        );

        append(dom.changelogStats, current, versions, last);
      }
    }

    if (!dom.changelogList) {
      return;
    }

    clear(dom.changelogList);
    entries.forEach(function (entry, index) {
      var locale = dataFor(entry);
      var version = String(entry.version || "");
      var kind =
        CHANGELOG_KINDS.indexOf(entry.kind) !== -1 ? entry.kind : "new";
      var item = el(
        "li",
        "changelog-entry" + (index === 0 ? " changelog-entry--latest" : ""),
      );
      var article = el("article", "changelog-entry__inner");
      var meta = el("header", "changelog-entry__meta");
      var versionRow = el("div", "changelog-entry__version-row");
      versionRow.appendChild(
        el("span", "changelog-entry__version md-title-large", "v" + version),
      );
      if (index === 0) {
        versionRow.appendChild(
          el(
            "span",
            "changelog-entry__latest md-chip md-chip--primary md-label-small",
            t("changelog.latest", "Mais recente"),
          ),
        );
      }
      meta.appendChild(versionRow);

      if (entry.date) {
        var dateItem = metaItem(
          "calendar",
          formatDate(entry.date, getLang()),
          String(entry.date),
        );
        dateItem.className += " changelog-entry__date";
        meta.appendChild(dateItem);
      }

      meta.appendChild(
        el(
          "span",
          "changelog-kind md-chip changelog-kind--" + kind,
          changelogKindLabel(kind),
        ),
      );
      article.appendChild(meta);

      var body = el("div", "changelog-entry__body");
      body.appendChild(
        el(
          "h2",
          "changelog-entry__title md-headline-small",
          locale.title || "v" + version,
        ),
      );
      if (locale.description) {
        body.appendChild(
          el(
            "p",
            "changelog-entry__description md-body-large",
            String(locale.description),
          ),
        );
      }

      var changes = Array.isArray(locale.changes) ? locale.changes : [];
      if (changes.length) {
        var list = el("ul", "changelog-entry__changes");
        list.setAttribute(
          "aria-label",
          t("changelog.changesAria", "Alterações da versão {version}", {
            version: version,
          }),
        );
        changes.forEach(function (change) {
          var row = el("li", "changelog-change");
          row.appendChild(svgIcon("check", "changelog-change__icon"));
          row.appendChild(
            el("span", "changelog-change__text md-body-medium", String(change)),
          );
          list.appendChild(row);
        });
        body.appendChild(list);
      }

      article.appendChild(body);
      item.appendChild(article);
      dom.changelogList.appendChild(item);
    });
  }

  function clearReaderTimers() {
    state.copyTimers.forEach(function (timer) {
      global.clearTimeout(timer);
    });
    state.copyTimers = [];
    if (state.announceTimer) {
      global.clearTimeout(state.announceTimer);
      state.announceTimer = 0;
    }
    if (dom.readerStatus) {
      dom.readerStatus.textContent = "";
    }
  }

  function announce(message) {
    if (!dom.readerStatus) {
      return;
    }
    if (state.announceTimer) {
      global.clearTimeout(state.announceTimer);
    }
    dom.readerStatus.textContent = "";
    state.announceTimer = global.setTimeout(function () {
      state.announceTimer = 0;
      dom.readerStatus.textContent = message;
    }, 30);
  }

  function setCopyFeedback(button, message, isError) {
    if (!button) {
      return;
    }
    var label = button.querySelector("[data-copy-label]");
    if (label) {
      label.textContent = message;
    }
    button.classList.toggle("is-copied", !isError);
    button.classList.toggle("is-error", !!isError);
    button.setAttribute("data-copy-state", isError ? "error" : "copied");
    button.__feedbackToken = (button.__feedbackToken || 0) + 1;
    var token = button.__feedbackToken;
    var timer = global.setTimeout(function () {
      if (token !== button.__feedbackToken) {
        return;
      }
      var defaultLabel = button.getAttribute("data-copy-default-label") || "";
      if (label) {
        label.textContent = defaultLabel;
      }
      button.classList.remove("is-copied");
      button.classList.remove("is-error");
      button.removeAttribute("data-copy-state");
    }, 2400);
    state.copyTimers.push(timer);
  }

  function copyText(text) {
    if (
      !global.GibsonClipboard ||
      typeof global.GibsonClipboard.copyText !== "function"
    ) {
      return Promise.resolve(false);
    }
    try {
      return global.GibsonClipboard.copyText(text).then(
        function (ok) {
          return ok === true;
        },
        function () {
          return false;
        },
      );
    } catch (error) {
      return Promise.resolve(false);
    }
  }

  function runCopy(button, text, successKey, successFallback, errorKey, errorFallback) {
    copyText(text).then(function (ok) {
      var message = ok
        ? t(successKey, successFallback)
        : t(errorKey, errorFallback);
      setCopyFeedback(button, message, !ok);
      announce(message);
    });
  }

  function buildCopyButton(className, label) {
    var button = el("button", className);
    button.type = "button";
    button.setAttribute("data-copy-default-label", label);
    button.appendChild(
      svgIcon("copy", "reader__copy-icon reader__copy-icon--copy"),
    );
    button.appendChild(
      svgIcon("check", "reader__copy-icon reader__copy-icon--check"),
    );
    var text = el("span", "reader__copy-label", label);
    text.setAttribute("data-copy-label", "");
    button.appendChild(text);
    return button;
  }

  function renderCodeBlock(block) {
    var figure = el("div", "reader__code");
    var bar = el("div", "reader__code-bar");
    bar.appendChild(
      el(
        "span",
        "reader__code-lang md-label-medium",
        String(block.lang || "código").toUpperCase(),
      ),
    );
    var copyButton = buildCopyButton(
      "reader__code-copy",
      t("reader.copyCode", "Copiar código"),
    );
    copyButton.setAttribute("data-copy-code", "");
    bar.appendChild(copyButton);

    var pre = el("pre", "reader__pre");
    pre.tabIndex = 0;
    var code = el("code", "reader__pre-code", block.code || "");
    pre.appendChild(code);
    append(figure, bar, pre);
    return figure;
  }

  function renderBlock(block) {
    if (!block) {
      return null;
    }
    if (block.type === "h") {
      return el("h3", "reader__heading", block.text || "");
    }
    if (block.type === "list") {
      var list = el("ul", "reader__list");
      (block.items || []).forEach(function (item) {
        list.appendChild(el("li", null, item));
      });
      return list;
    }
    if (block.type === "quote") {
      var quote = el("blockquote", "reader__quote");
      quote.appendChild(el("p", null, block.text || ""));
      if (block.cite) {
        quote.appendChild(el("cite", null, block.cite));
      }
      return quote;
    }
    if (block.type === "code") {
      return renderCodeBlock(block);
    }
    if (block.type === "note") {
      var note = el("aside", "reader__note");
      if (block.title) {
        note.appendChild(el("p", "reader__note-title", block.title));
      }
      note.appendChild(el("p", "reader__note-text", block.text || ""));
      return note;
    }
    return el("p", "reader__paragraph", block.text || "");
  }

  function buildNavButton(direction, label, targetPost) {
    var targetLocale = dataFor(targetPost);
    var button = el(
      "button",
      "reader__nav-button reader__nav-button--" + direction,
    );
    button.type = "button";
    button.setAttribute("data-reader-nav", direction);
    button.setAttribute("data-target-post", targetPost.id);
    var hint = el("span", "reader__nav-direction md-label-medium");
    if (direction === "prev") {
      hint.appendChild(svgIcon("arrow-left"));
    }
    hint.appendChild(el("span", null, label));
    if (direction === "next") {
      hint.appendChild(svgIcon("arrow-right"));
    }
    button.appendChild(hint);
    button.appendChild(
      el(
        "span",
        "reader__nav-title md-title-small",
        targetLocale.title || targetPost.id,
      ),
    );
    return button;
  }

  function renderReader(postId, options) {
    options = options || {};
    var post = getPostById(postId);
    if (!post || !dom.readerArticle) {
      return false;
    }
    var locale = dataFor(post);
    var lang = getLang();
    var tone = categoryTone(post.category);
    var minutes = postMinutes(post, locale);
    var all = sortedPosts();
    var index = -1;
    for (var i = 0; i < all.length; i += 1) {
      if (all[i].id === post.id) {
        index = i;
        break;
      }
    }
    var previous = index > 0 ? all[index - 1] : null;
    var next = index !== -1 && index < all.length - 1 ? all[index + 1] : null;

    clearReaderTimers();
    clear(dom.readerArticle);

    var hero = el("header", "reader__hero");
    var badges = el("div", "reader__badges");
    badges.appendChild(
      el("span", "md-chip md-chip--" + tone, categoryLabel(post.category)),
    );
    hero.appendChild(badges);

    var title = el("h2", "md-headline-large reader__title", locale.title || post.id);
    title.id = "reader-title";
    title.tabIndex = -1;
    hero.appendChild(title);
    hero.appendChild(el("p", "md-body-large reader__lead", locale.excerpt || ""));

    var byline = el("div", "reader__byline");
    var avatar = el("span", "reader__avatar");
    avatar.setAttribute("aria-hidden", "true");
    avatar.appendChild(svgIcon("terminal"));
    var info = el("div", "reader__byline-info");
    info.appendChild(
      el("p", "md-title-small reader__author", content.author || "GibsonUIX"),
    );
    var meta = el("p", "reader__meta");
    var time = el("time", null, formatDate(post.date, lang));
    time.dateTime = post.date || "";
    append(meta, time, doc.createTextNode(" · " + readingLabel(minutes)));
    info.appendChild(meta);
    if (post.updated && post.updated !== post.date) {
      info.appendChild(
        el(
          "p",
          "reader__meta reader__updated",
          t("blog.updated", "Atualizado em {date}", {
            date: formatDate(post.updated, lang),
          }),
        ),
      );
    }
    append(byline, avatar, info);
    hero.appendChild(byline);
    dom.readerArticle.appendChild(hero);

    var body = el("div", "reader__body");
    (locale.body || []).forEach(function (block) {
      var rendered = renderBlock(block);
      if (rendered) {
        body.appendChild(rendered);
      }
    });
    dom.readerArticle.appendChild(body);

    var footer = el("footer", "reader__footer");
    var tags = el("ul", "reader__tags");
    tags.setAttribute(
      "aria-label",
      t("reader.tagsAria", "Assuntos deste texto"),
    );
    (post.tags || []).forEach(function (tag) {
      var item = el("li");
      item.appendChild(el("span", "md-chip md-chip--outlined", "#" + tag));
      tags.appendChild(item);
    });
    footer.appendChild(tags);

    var actions = el("div", "reader__actions");
    var copyLink = buildCopyButton(
      "md-button md-button--outlined reader__copy-link",
      t("reader.copyLink", "Copiar link"),
    );
    copyLink.setAttribute("data-copy-link", "");
    actions.appendChild(copyLink);
    footer.appendChild(actions);

    if (previous || next) {
      var nav = el("nav", "reader__nav");
      nav.setAttribute(
        "aria-label",
        t("reader.navAria", "Outros textos do blog"),
      );
      if (previous) {
        nav.appendChild(
          buildNavButton("prev", t("reader.prev", "Anterior"), previous),
        );
      }
      if (next) {
        nav.appendChild(
          buildNavButton("next", t("reader.next", "Próximo"), next),
        );
      }
      footer.appendChild(nav);
    }

    dom.readerArticle.appendChild(footer);
    dom.reader.setAttribute("aria-labelledby", "reader-title");
    dom.reader.removeAttribute("aria-label");
    state.activePostId = post.id;

    if (options.scrollRatio != null) {
      var max = Math.max(
        0,
        dom.readerScroll.scrollHeight - dom.readerScroll.clientHeight,
      );
      dom.readerScroll.scrollTop = max * options.scrollRatio;
      updateProgress();
    } else if (options.resetScroll !== false) {
      dom.readerScroll.scrollTop = 0;
      updateProgress();
    }
    return true;
  }

  function updateProgress() {
    if (!dom.readerScroll || !dom.readerProgressFill) {
      return;
    }
    var max = dom.readerScroll.scrollHeight - dom.readerScroll.clientHeight;
    var percent =
      max <= 0
        ? 100
        : Math.round((dom.readerScroll.scrollTop / max) * 100);
    percent = Math.max(0, Math.min(100, percent));
    dom.readerProgressFill.style.width = percent + "%";
    if (dom.readerProgressBar) {
      dom.readerProgressBar.setAttribute("aria-valuenow", String(percent));
    }
  }

  function scheduleProgress() {
    if (state.progressFrame) {
      return;
    }
    state.progressFrame = global.requestAnimationFrame(function () {
      state.progressFrame = 0;
      updateProgress();
    });
  }

  function writePostHash(id) {
    var hash = "#post-" + encodeURIComponent(id);
    if (global.history && typeof global.history.replaceState === "function") {
      try {
        global.history.replaceState(null, "", hash);
        return;
      } catch (error) {
      }
    }
    try {
      global.location.hash = hash;
    } catch (error) {
    }
  }

  function clearPostHash() {
    if (!/^#post-/.test(global.location.hash || "")) {
      return;
    }
    if (global.history && typeof global.history.replaceState === "function") {
      try {
        global.history.replaceState(
          null,
          "",
          global.location.pathname + global.location.search,
        );
        return;
      } catch (error) {
      }
    }
    try {
      global.location.hash = "";
    } catch (error) {
    }
  }

  function openArticle(id, trigger) {
    if (!dom.reader || !getPostById(id)) {
      return;
    }
    state.lastTrigger = trigger || doc.activeElement;
    if (!renderReader(id, { resetScroll: true })) {
      return;
    }
    if (!dom.reader.open) {
      dom.reader.showModal();
      root.classList.add("reader-open");
    }
    dom.readerScroll.scrollTop = 0;
    updateProgress();
    global.requestAnimationFrame(updateProgress);
    if (dom.readerClose) {
      dom.readerClose.focus();
    }
    writePostHash(id);
  }

  function closeArticle() {
    if (!dom.reader || !dom.reader.open) {
      return;
    }
    dom.reader.close();
  }

  function cleanupReader() {
    root.classList.remove("reader-open");
    clearReaderTimers();
    state.activePostId = null;
    if (dom.reader) {
      dom.reader.removeAttribute("aria-labelledby");
      dom.reader.setAttribute(
        "aria-label",
        t("reader.dialogAria", "Leitor de artigos"),
      );
    }
    clearPostHash();
    var target = state.lastTrigger;
    state.lastTrigger = null;
    if (!target || !doc.contains(target) || target === doc.body) {
      target = doc.getElementById("blog-title");
    }
    if (target && typeof target.focus === "function") {
      try {
        target.focus({ preventScroll: true });
      } catch (error) {
        target.focus();
      }
    }
  }

  function switchArticle(id) {
    if (!renderReader(id, { resetScroll: true })) {
      return;
    }
    dom.readerScroll.scrollTop = 0;
    updateProgress();
    writePostHash(id);
    var heading = doc.getElementById("reader-title");
    if (heading) {
      try {
        heading.focus({ preventScroll: true });
      } catch (error) {
        heading.focus();
      }
    }
  }

  function openArticleFromHash() {
    var match = /^#post-(.+)$/.exec(global.location.hash || "");
    if (!match) {
      return;
    }
    var id = match[1];
    try {
      id = decodeURIComponent(match[1]);
    } catch (error) {
    }
    if (getPostById(id)) {
      openArticle(id, findPostLink(id));
    }
  }

  function scrollToInitialHash() {
    var match = /^#(.+)$/.exec(global.location.hash || "");
    if (!match) {
      return;
    }
    var id = match[1];
    try {
      id = decodeURIComponent(match[1]);
    } catch (error) {
    }
    if (!id || /^post-/.test(id)) {
      return;
    }
    var target = doc.getElementById(id);
    if (!target || typeof target.scrollIntoView !== "function") {
      return;
    }
    try {
      target.scrollIntoView({ block: "start", behavior: "instant" });
    } catch (error) {
      target.scrollIntoView();
    }
  }

  function handleReaderClick(event) {
    var target = event.target;
    if (!target || typeof target.closest !== "function") {
      return;
    }

    var copyLink = target.closest("[data-copy-link]");
    if (copyLink) {
      runCopy(
        copyLink,
        global.location.href.split("#")[0] +
          "#post-" +
          encodeURIComponent(state.activePostId || ""),
        "reader.linkCopied",
        "Link copiado",
        "reader.linkError",
        "Não foi possível copiar o link",
      );
      return;
    }

    var copyCode = target.closest("[data-copy-code]");
    if (copyCode) {
      var block = copyCode.closest(".reader__code");
      var code = block ? block.querySelector("code") : null;
      runCopy(
        copyCode,
        code ? code.textContent : "",
        "reader.codeCopied",
        "Código copiado",
        "reader.codeError",
        "Não foi possível copiar o código",
      );
      return;
    }

    var navButton = target.closest("[data-reader-nav]");
    if (navButton) {
      var nextId = navButton.getAttribute("data-target-post");
      if (nextId) {
        switchArticle(nextId);
      }
    }
  }

  function trapReaderFocus(event) {
    if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    var candidates = dom.reader.querySelectorAll(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    );
    var items = [];
    for (var i = 0; i < candidates.length; i += 1) {
      if (candidates[i].getClientRects().length) {
        items.push(candidates[i]);
      }
    }
    if (!items.length) {
      return;
    }
    var first = items[0];
    var last = items[items.length - 1];
    var active = doc.activeElement;
    if (event.shiftKey) {
      if (active === first || !dom.reader.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !dom.reader.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  function resetProjectFilters() {
    state.projectStatus = "all";
    renderProjectFilters();
    renderProjects();
    if (dom.projectFilters) {
      var first = dom.projectFilters.querySelector("[data-project-filter]");
      if (first) {
        first.focus();
      }
    }
  }

  function resetBlogFilters() {
    state.blogCategory = "all";
    state.blogQuery = "";
    if (dom.blogSearchInput) {
      dom.blogSearchInput.value = "";
    }
    renderBlogFilters();
    renderPosts();
    if (dom.blogSearchInput) {
      dom.blogSearchInput.focus();
    }
  }

  function initSectionTabs() {
    if (!dom.sectionTabs) {
      return;
    }
    var links = Array.prototype.slice.call(
      dom.sectionTabs.querySelectorAll("[data-section-tab]"),
    );
    var entries = [];
    links.forEach(function (link) {
      var id = link.getAttribute("data-section-tab");
      var section = id ? doc.getElementById(id) : null;
      if (section) {
        entries.push({ id: id, link: link, section: section });
      }
    });
    if (!entries.length) {
      return;
    }

    function setActive(id) {
      entries.forEach(function (entry) {
        var active = entry.id === id;
        entry.link.classList.toggle("is-active", active);
        if (active) {
          entry.link.setAttribute("aria-current", "location");
        } else {
          entry.link.removeAttribute("aria-current");
        }
      });
    }

    function update() {
      var navRect = dom.sectionTabs.getBoundingClientRect();
      var threshold = Math.max(navRect.bottom, 0) + 32;
      var activeId = entries[0].id;
      entries.forEach(function (entry) {
        if (entry.section.getBoundingClientRect().top <= threshold) {
          activeId = entry.id;
        }
      });
      var scrolling = root.scrollHeight - global.innerHeight;
      if (scrolling > 0 && global.scrollY >= scrolling - 4) {
        activeId = entries[entries.length - 1].id;
      }
      setActive(activeId);
    }

    var ticking = false;
    function onScroll() {
      if (ticking) {
        return;
      }
      ticking = true;
      global.requestAnimationFrame(function () {
        ticking = false;
        update();
      });
    }

    dom.sectionTabs.addEventListener("click", function (event) {
      var link =
        event.target && typeof event.target.closest === "function"
          ? event.target.closest("[data-section-tab]")
          : null;
      if (link) {
        setActive(link.getAttribute("data-section-tab"));
      }
    });

    global.addEventListener("scroll", onScroll, { passive: true });
    global.addEventListener("resize", onScroll);
    update();
  }

  function bindEvents() {
    if (dom.projectFilters) {
      dom.projectFilters.addEventListener("click", function (event) {
        var button =
          event.target && typeof event.target.closest === "function"
            ? event.target.closest("[data-project-filter]")
            : null;
        if (!button) {
          return;
        }
        var value = button.getAttribute("data-project-filter");
        if (value === state.projectStatus) {
          return;
        }
        state.projectStatus = value || "all";
        syncFilterSelection(
          dom.projectFilters,
          "data-project-filter",
          state.projectStatus,
        );
        renderProjects();
      });
    }

    if (dom.projectEmptyReset) {
      dom.projectEmptyReset.addEventListener("click", resetProjectFilters);
    }

    if (dom.blogFilters) {
      dom.blogFilters.addEventListener("click", function (event) {
        var button =
          event.target && typeof event.target.closest === "function"
            ? event.target.closest("[data-blog-filter]")
            : null;
        if (!button) {
          return;
        }
        var value = button.getAttribute("data-blog-filter");
        if (value === state.blogCategory) {
          return;
        }
        state.blogCategory = value || "all";
        syncFilterSelection(
          dom.blogFilters,
          "data-blog-filter",
          state.blogCategory,
        );
        renderPosts();
      });
    }

    if (dom.blogSearchInput) {
      var onSearch = function () {
        state.blogQuery = dom.blogSearchInput.value || "";
        renderPosts();
      };
      dom.blogSearchInput.addEventListener("input", onSearch);
      dom.blogSearchInput.addEventListener("search", onSearch);
    }

    if (dom.blogSearchForm) {
      dom.blogSearchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        renderPosts();
      });
    }

    if (dom.blogEmptyReset) {
      dom.blogEmptyReset.addEventListener("click", resetBlogFilters);
    }

    if (dom.blogGrid) {
      dom.blogGrid.addEventListener("click", function (event) {
        var target =
          event.target && typeof event.target.closest === "function"
            ? event.target.closest("[data-post-id]")
            : null;
        if (!target) {
          return;
        }
        if (
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        openArticle(target.getAttribute("data-post-id"), target);
      });
    }

    if (dom.reader) {
      dom.reader.addEventListener("cancel", function (event) {
        event.preventDefault();
        closeArticle();
      });
      dom.reader.addEventListener("close", cleanupReader);
      dom.reader.addEventListener("keydown", trapReaderFocus);
      dom.reader.addEventListener("click", function (event) {
        if (event.target === dom.reader) {
          closeArticle();
        }
      });
    }

    if (dom.readerClose) {
      dom.readerClose.addEventListener("click", closeArticle);
    }

    if (dom.readerScroll) {
      dom.readerScroll.addEventListener("scroll", scheduleProgress, {
        passive: true,
      });
    }

    if (dom.readerArticle) {
      dom.readerArticle.addEventListener("click", handleReaderClick);
    }

    doc.addEventListener("gibsonuix:languagechange", function () {
      var wasOpen = !!(dom.reader && dom.reader.open && state.activePostId);
      var ratio = 0;
      var hadFocusInArticle = false;
      if (wasOpen && dom.readerScroll) {
        var max = Math.max(
          0,
          dom.readerScroll.scrollHeight - dom.readerScroll.clientHeight,
        );
        ratio = max > 0 ? dom.readerScroll.scrollTop / max : 0;
        hadFocusInArticle = dom.readerArticle.contains(doc.activeElement);
      }
      renderProjectStats();
      renderProjectFilters();
      renderProjects();
      renderBlogFilters();
      renderPosts();
      renderChangelog();
      if (wasOpen) {
        renderReader(state.activePostId, { scrollRatio: ratio });
        if (hadFocusInArticle && dom.readerClose) {
          dom.readerClose.focus();
        }
      }
    });
  }

  function renderAll() {
    renderProjectStats();
    renderProjectFilters();
    renderProjects();
    renderBlogFilters();
    renderPosts();
    renderChangelog();
  }

  function init() {
    dom.projectStats = doc.getElementById("project-stats");
    dom.projectFilters = doc.getElementById("project-filters");
    dom.projectGrid = doc.getElementById("project-grid");
    dom.projectEmpty = doc.getElementById("project-empty");
    dom.projectEmptyReset = doc.getElementById("project-empty-reset");
    dom.projectsMore = doc.getElementById("projects-more");

    dom.blogFilters = doc.getElementById("blog-filters");
    dom.blogSearchForm = doc.getElementById("blog-search-form");
    dom.blogSearchInput = doc.getElementById("blog-search");
    dom.blogResults = doc.getElementById("blog-results");
    dom.blogGrid = doc.getElementById("blog-grid");
    dom.blogEmpty = doc.getElementById("blog-empty");
    dom.blogEmptyReset = doc.getElementById("blog-empty-reset");
    dom.blogMore = doc.getElementById("blog-more");

    dom.sectionTabs = doc.getElementById("section-tabs");

    dom.changelogStats = doc.getElementById("changelog-stats");
    dom.changelogList = doc.getElementById("changelog-list");

    dom.reader = doc.getElementById("article-reader");
    dom.readerClose = doc.getElementById("reader-close");
    dom.readerScroll = doc.getElementById("reader-scroll");
    dom.readerArticle = doc.getElementById("reader-article");
    dom.readerProgressBar = doc.getElementById("reader-progress");
    dom.readerProgressFill = doc.getElementById("reader-progress-fill");
    dom.readerStatus = doc.getElementById("reader-status");

    bindEvents();
    renderAll();
    openArticleFromHash();
    scrollToInitialHash();
    initSectionTabs();
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})(window);
