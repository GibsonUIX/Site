(function (global) {
  "use strict";

  var STORAGE_KEYS = {
    theme: "gibsonuix.theme",
    accent: "gibsonuix.accent",
    season: "gibsonuix.season",
  };

  var THEMES = ["light", "dark"];
  var DEFAULT_THEME = "dark";
  var DEFAULT_ACCENT = "vermelho";

  var ACCENTS = [
    { id: "preto", label: "Preto" },
    { id: "roxo", label: "Roxo" },
    { id: "rosa", label: "Rosa" },
    { id: "vermelho", label: "Vermelho" },
    { id: "laranja", label: "Laranja" },
    { id: "amarelo", label: "Amarelo" },
    { id: "verde", label: "Verde" },
    { id: "ciano", label: "Ciano" },
    { id: "azul", label: "Azul" },
  ];

  var SEASONS = [
    { id: "halloween", label: "Halloween", dates: [[10, 31]] },
    { id: "natal", label: "Natal", dates: [[12, 24], [12, 25]] },
    { id: "ano-novo", label: "Ano Novo", dates: [[12, 31], [1, 1]] },
  ];

  var root = document.documentElement;

  function isValidTheme(value) {
    return THEMES.indexOf(value) !== -1;
  }

  function normalizeAccent(value) {
    for (var i = 0; i < ACCENTS.length; i += 1) {
      if (ACCENTS[i].id === value) {
        return ACCENTS[i].id;
      }
    }
    return null;
  }

  function findSeason(id) {
    for (var i = 0; i < SEASONS.length; i += 1) {
      if (SEASONS[i].id === id) {
        return SEASONS[i];
      }
    }
    return null;
  }

  function labelFor(id, fallback) {
    var i18n = global.GibsonI18n;
    if (i18n && typeof i18n.t === "function") {
      var key = "accent." + id;
      var translated = i18n.t(key);
      if (translated && translated !== key) {
        return translated;
      }
    }
    return fallback;
  }

  function seasonInfo(season) {
    return season
      ? { id: season.id, label: labelFor(season.id, season.label) }
      : null;
  }

  function accentLabel(id) {
    for (var i = 0; i < ACCENTS.length; i += 1) {
      if (ACCENTS[i].id === id) {
        return labelFor(id, ACCENTS[i].label);
      }
    }
    var season = findSeason(id);
    return season ? labelFor(season.id, season.label) : "";
  }

  function getSeasonFor(date) {
    var month = date.getMonth() + 1;
    var day = date.getDate();

    for (var i = 0; i < SEASONS.length; i += 1) {
      var season = SEASONS[i];
      for (var j = 0; j < season.dates.length; j += 1) {
        if (season.dates[j][0] === month && season.dates[j][1] === day) {
          var year = month === 1 ? date.getFullYear() - 1 : date.getFullYear();
          return {
            id: season.id,
            label: season.label,
            key: season.id + "-" + year,
          };
        }
      }
    }
    return null;
  }

  function readStorage(key) {
    try {
      return global.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      global.localStorage.setItem(key, value);
    } catch (error) {
    }
  }

  function removeStorage(key) {
    try {
      global.localStorage.removeItem(key);
    } catch (error) {
    }
  }

  function getStoredTheme() {
    var value = readStorage(STORAGE_KEYS.theme);
    return isValidTheme(value) ? value : null;
  }

  function getStoredAccent() {
    return normalizeAccent(readStorage(STORAGE_KEYS.accent));
  }

  function isSeasonDismissed(season) {
    return !!(season && readStorage(STORAGE_KEYS.season) === season.key);
  }

  function resolveAccent(season) {
    if (season && !isSeasonDismissed(season)) {
      return season.id;
    }
    return getStoredAccent() || DEFAULT_ACCENT;
  }

  var currentTheme = getStoredTheme() || DEFAULT_THEME;
  var currentSeason = getSeasonFor(new Date());
  var currentAccent = resolveAccent(currentSeason);
  var seasonTimer = null;

  function syncMetaThemeColor() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      return;
    }

    var surface = global
      .getComputedStyle(root)
      .getPropertyValue("--md-sys-color-surface")
      .trim();

    if (surface) {
      meta.setAttribute("content", surface);
    }
  }

  function notifyChange() {
    document.dispatchEvent(
      new CustomEvent("gibsonuix:preferencechange", {
        detail: {
          theme: currentTheme,
          accent: currentAccent,
          season: seasonInfo(currentSeason),
        },
      }),
    );
  }

  function applyToDocument() {
    root.setAttribute("data-theme", currentTheme);
    root.setAttribute("data-accent", currentAccent);
    root.style.colorScheme = currentTheme;
    syncMetaThemeColor();
  }

  function setTheme(theme, options) {
    if (!isValidTheme(theme)) {
      return currentTheme;
    }

    var persist = !options || options.persist !== false;

    if (persist) {
      writeStorage(STORAGE_KEYS.theme, theme);
    }

    if (theme === currentTheme) {
      return currentTheme;
    }

    currentTheme = theme;
    applyToDocument();
    notifyChange();
    return currentTheme;
  }

  function setAccent(accent, options) {
    var persist = !options || options.persist !== false;
    var seasonal = !!(currentSeason && currentSeason.id === accent);
    var normalized = seasonal ? accent : normalizeAccent(accent);

    if (!normalized) {
      return currentAccent;
    }

    if (persist) {
      if (seasonal) {
        removeStorage(STORAGE_KEYS.season);
      } else {
        writeStorage(STORAGE_KEYS.accent, normalized);
        if (currentSeason) {
          writeStorage(STORAGE_KEYS.season, currentSeason.key);
        } else {
          removeStorage(STORAGE_KEYS.season);
        }
      }
    }

    if (normalized === currentAccent) {
      return currentAccent;
    }

    currentAccent = normalized;
    applyToDocument();
    notifyChange();
    return currentAccent;
  }

  function syncSeason(date) {
    var nextSeason = getSeasonFor(date);
    var nextKey = nextSeason ? nextSeason.key : null;
    var currentKey = currentSeason ? currentSeason.key : null;

    if (nextKey === currentKey) {
      return false;
    }

    currentSeason = nextSeason;
    var nextAccent = resolveAccent(currentSeason);
    var accentChanged = nextAccent !== currentAccent;
    currentAccent = nextAccent;

    if (accentChanged) {
      applyToDocument();
    }
    notifyChange();
    return true;
  }

  function scheduleSeasonCheck() {
    if (seasonTimer) {
      global.clearTimeout(seasonTimer);
      seasonTimer = null;
    }

    var now = new Date();
    var nextDay = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      1,
      0,
    );

    seasonTimer = global.setTimeout(function () {
      seasonTimer = null;
      syncSeason(new Date());
      scheduleSeasonCheck();
    }, Math.max(1000, nextDay.getTime() - now.getTime()));
  }

  function refreshSeason() {
    syncSeason(new Date());
    scheduleSeasonCheck();
    return seasonInfo(currentSeason);
  }

  function syncThemeFromStorage() {
    var nextTheme = getStoredTheme() || DEFAULT_THEME;
    if (nextTheme !== currentTheme) {
      currentTheme = nextTheme;
      applyToDocument();
      notifyChange();
    }
  }

  function syncAccentFromStorage() {
    var nextAccent = resolveAccent(currentSeason);
    if (nextAccent !== currentAccent) {
      currentAccent = nextAccent;
      applyToDocument();
      notifyChange();
    }
  }

  global.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEYS.theme || event.key === null) {
      syncThemeFromStorage();
    }
    if (
      event.key === STORAGE_KEYS.accent ||
      event.key === STORAGE_KEYS.season ||
      event.key === null
    ) {
      syncAccentFromStorage();
    }
  });

  applyToDocument();
  scheduleSeasonCheck();

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      refreshSeason();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncMetaThemeColor, {
      once: true,
    });
  }

  global.GibsonTheme = Object.freeze({
    accents: ACCENTS.map(function (accent) {
      return { id: accent.id, label: accent.label };
    }),
    seasons: SEASONS.map(function (season) {
      return {
        id: season.id,
        label: season.label,
        dates: season.dates.map(function (date) {
          return date.slice();
        }),
      };
    }),
    getTheme: function () {
      return currentTheme;
    },
    getAccent: function () {
      return currentAccent;
    },
    getAccentLabel: function (id) {
      return accentLabel(id || currentAccent);
    },
    getSeason: function () {
      return seasonInfo(currentSeason);
    },
    refreshSeason: refreshSeason,
    setTheme: setTheme,
    setAccent: setAccent,
  });
})(window);
