(function (global) {
  "use strict";

  var doc = global.document;
  var theme = global.GibsonTheme;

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

  function initSettings() {
    if (!theme) {
      return;
    }

    var i18n = global.GibsonI18n;
    var settingsButton = doc.getElementById("settings-button");
    var settingsMenu = doc.getElementById("settings-menu");
    var settingsAction = doc.getElementById("settings-action");
    var accentGroup = doc.getElementById("settings-accents");
    var themeGroup = doc.getElementById("settings-theme");
    var languageGroup = doc.getElementById("settings-language");

    function toArray(selector, scope) {
      return scope
        ? Array.prototype.slice.call(scope.querySelectorAll(selector))
        : [];
    }

    var accentItems = toArray("[data-accent-option]", accentGroup);
    var themeItems = toArray("[data-theme-option]", themeGroup);
    var languageItems = toArray("[data-lang-option]", languageGroup);
    var seasonalIds = (theme.seasons || []).map(function (season) {
      return season.id;
    });
    var panelOpen = false;

    function availableItems(items) {
      return items.filter(function (item) {
        return !item.hidden && !item.disabled;
      });
    }

    function markSelection(items, isSelected) {
      items.forEach(function (item) {
        var selected = isSelected(item);
        item.setAttribute("aria-checked", selected ? "true" : "false");
        item.tabIndex = selected ? 0 : -1;
      });
    }

    function updateUI() {
      var season = theme.getSeason ? theme.getSeason() : null;
      var accent = theme.getAccent();
      var focused = doc.activeElement;
      var focusedAccent =
        focused && accentGroup && accentGroup.contains(focused)
          ? focused
          : null;

      accentItems.forEach(function (item) {
        var option = item.getAttribute("data-accent-option");
        if (seasonalIds.indexOf(option) !== -1) {
          var unlocked = !!(season && season.id === option);
          var hint = item.querySelector("[data-season-hint]");
          item.disabled = !unlocked;
          if (hint) {
            hint.hidden = unlocked;
            if (unlocked) {
              item.removeAttribute("title");
            } else {
              item.title = (hint.textContent || "")
                .replace(/\s+/g, " ")
                .trim();
            }
          }
        }
      });
      markSelection(accentItems, function (item) {
        return (
          !item.disabled && item.getAttribute("data-accent-option") === accent
        );
      });

      if (panelOpen && focusedAccent && focusedAccent.disabled) {
        focusSelectedAccent();
      }

      var currentTheme = theme.getTheme();
      markSelection(themeItems, function (item) {
        return item.getAttribute("data-theme-option") === currentTheme;
      });

      var currentLanguage =
        i18n && typeof i18n.getLanguage === "function"
          ? i18n.getLanguage()
          : "pt";
      markSelection(languageItems, function (item) {
        return item.getAttribute("data-lang-option") === currentLanguage;
      });
    }

    function focusSelectedAccent() {
      var available = availableItems(accentItems);
      for (var i = 0; i < available.length; i += 1) {
        if (available[i].getAttribute("aria-checked") === "true") {
          available[i].focus();
          return;
        }
      }
      if (available[0]) {
        available[0].focus();
      }
    }

    function openPanel() {
      if (!settingsMenu || !settingsButton || panelOpen) {
        return;
      }

      panelOpen = true;
      updateUI();
      settingsMenu.hidden = false;
      settingsButton.setAttribute("aria-expanded", "true");
      if (settingsAction) {
        settingsAction.classList.add("is-open");
      }
      focusSelectedAccent();
    }

    function closePanel(restoreFocus) {
      if (!settingsMenu || !panelOpen) {
        return;
      }

      panelOpen = false;
      settingsMenu.hidden = true;
      if (settingsButton) {
        settingsButton.setAttribute("aria-expanded", "false");
      }
      if (settingsAction) {
        settingsAction.classList.remove("is-open");
      }
      if (restoreFocus && settingsButton) {
        settingsButton.focus();
      }
    }

    function selectAccent(item) {
      if (!item || item.disabled) {
        return;
      }
      theme.setAccent(item.getAttribute("data-accent-option"));
      updateUI();
    }

    function selectTheme(item) {
      theme.setTheme(item.getAttribute("data-theme-option"));
      updateUI();
    }

    function selectLanguage(item) {
      if (i18n) {
        i18n.setLanguage(item.getAttribute("data-lang-option"));
      }
      updateUI();
    }

    function bindRadioGroup(group, getItems, select) {
      if (!group) {
        return;
      }

      group.addEventListener("keydown", function (event) {
        if (event.altKey || event.ctrlKey || event.metaKey) {
          return;
        }

        var available = availableItems(getItems());
        if (!available.length) {
          return;
        }

        var currentIndex = available.indexOf(doc.activeElement);
        var key = event.key;
        var next = null;

        if (key === "ArrowDown" || key === "ArrowRight") {
          next =
            available[
              (currentIndex + 1 + available.length) % available.length
            ];
        } else if (key === "ArrowUp" || key === "ArrowLeft") {
          next =
            available[
              (currentIndex - 1 + available.length) % available.length
            ];
        } else if (key === "Home") {
          next = available[0];
        } else if (key === "End") {
          next = available[available.length - 1];
        } else if (key.length === 1 && key.trim() !== "") {
          var char = key.toLowerCase();
          var start = Math.max(currentIndex, 0);
          for (var offset = 1; offset <= available.length; offset += 1) {
            var index = (start + offset) % available.length;
            if (
              available[index].textContent.trim().toLowerCase().charAt(0) ===
              char
            ) {
              next = available[index];
              break;
            }
          }
        }

        if (!next) {
          return;
        }

        event.preventDefault();
        if (next !== doc.activeElement) {
          select(next);
        }
        next.focus();
      });
    }

    doc.addEventListener("gibsonuix:preferencechange", updateUI);
    doc.addEventListener("gibsonuix:languagechange", updateUI);
    updateUI();

    if (!settingsButton || !settingsMenu || !settingsAction) {
      return;
    }

    settingsButton.addEventListener("click", function () {
      if (panelOpen) {
        closePanel(true);
      } else {
        openPanel();
      }
    });

    accentItems.forEach(function (item) {
      item.addEventListener("click", function () {
        selectAccent(item);
      });
    });
    themeItems.forEach(function (item) {
      item.addEventListener("click", function () {
        selectTheme(item);
      });
    });
    languageItems.forEach(function (item) {
      item.addEventListener("click", function () {
        selectLanguage(item);
      });
    });

    bindRadioGroup(
      accentGroup,
      function () {
        return accentItems;
      },
      selectAccent,
    );
    bindRadioGroup(
      themeGroup,
      function () {
        return themeItems;
      },
      selectTheme,
    );
    bindRadioGroup(
      languageGroup,
      function () {
        return languageItems;
      },
      selectLanguage,
    );

    settingsAction.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && panelOpen) {
        event.preventDefault();
        event.stopPropagation();
        closePanel(true);
      }
    });

    doc.addEventListener("pointerdown", function (event) {
      if (panelOpen && !settingsAction.contains(event.target)) {
        closePanel(false);
      }
    });

    doc.addEventListener("focusin", function (event) {
      if (panelOpen && !settingsAction.contains(event.target)) {
        closePanel(false);
      }
    });
  }

  function initDiscordCopy() {
    var button = doc.getElementById("discord-copy");
    var handleEl = doc.getElementById("discord-handle");
    var hintEl = doc.getElementById("discord-hint");

    if (!button || !handleEl || !hintEl) {
      return;
    }

    var handle = handleEl.textContent.trim();
    var copied = false;
    var resetTimer = null;

    function syncCopyLabels() {
      if (copied) {
        hintEl.textContent = t(
          "contact.discord.copiedHint",
          "Copiado. Clique para copiar de novo.",
        );
        button.setAttribute(
          "aria-label",
          t(
            "contact.discord.ariaCopied",
            "Nick do Discord copiado: {handle}. Clique para copiar novamente.",
            { handle: handle },
          ),
        );
      } else {
        hintEl.textContent = t(
          "contact.discord.hint",
          "Clique para copiar o nick",
        );
        button.setAttribute(
          "aria-label",
          t("contact.discord.aria", "Copiar nick do Discord: {handle}", {
            handle: handle,
          }),
        );
      }
    }

    function setCopiedState(nextCopied) {
      copied = nextCopied;
      if (copied) {
        button.setAttribute("data-copied", "true");
      } else {
        button.removeAttribute("data-copied");
      }
      syncCopyLabels();
    }

    function showError() {
      setCopiedState(false);
      if (global.GibsonSnackbar) {
        global.GibsonSnackbar.show(
          t(
            "toast.discordError",
            "Não foi possível copiar. Nick do Discord: {handle}",
            { handle: handle },
          ),
          { tone: "error", duration: 6000 },
        );
      }
    }

    function scheduleReset() {
      if (resetTimer) {
        global.clearTimeout(resetTimer);
      }
      resetTimer = global.setTimeout(function () {
        resetTimer = null;
        setCopiedState(false);
      }, 3600);
    }

    setCopiedState(false);
    doc.addEventListener("gibsonuix:languagechange", syncCopyLabels);

    button.addEventListener("click", function () {
      if (resetTimer) {
        global.clearTimeout(resetTimer);
        resetTimer = null;
      }

      if (
        !global.GibsonClipboard ||
        typeof global.GibsonClipboard.copyText !== "function"
      ) {
        showError();
        return;
      }

      global.GibsonClipboard.copyText(handle).then(
        function (copied) {
          if (!copied) {
            showError();
            return;
          }

          setCopiedState(true);
          scheduleReset();

          if (global.GibsonSnackbar) {
            global.GibsonSnackbar.show(
              t(
                "toast.discordCopied",
                "Nick do Discord copiado: {handle}",
                { handle: handle },
              ),
              { tone: "success", duration: 4200 },
            );
          }
        },
        function () {
          showError();
        },
      );
    });
  }

  function initTopBar() {
    var bar = doc.getElementById("top-app-bar");
    if (!bar) {
      return;
    }

    var ticking = false;

    function update() {
      ticking = false;
      var scrollY = global.pageYOffset || doc.documentElement.scrollTop || 0;
      if (scrollY > 8) {
        bar.setAttribute("data-scrolled", "true");
      } else {
        bar.removeAttribute("data-scrolled");
      }
    }

    function onScroll() {
      if (ticking) {
        return;
      }
      ticking = true;
      global.requestAnimationFrame(update);
    }

    global.addEventListener("scroll", onScroll, { passive: true });
    update();
  }

  function init() {
    initSettings();
    initDiscordCopy();
    initTopBar();
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})(window);
