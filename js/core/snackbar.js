(function (global) {
  "use strict";

  var DEFAULT_DURATION = 4000;
  var root = null;
  var messageEl = null;
  var successIcon = null;
  var errorIcon = null;
  var hideTimer = null;
  var frameId = null;

  function cacheElements() {
    root = document.getElementById("snackbar");
    if (!root) {
      return false;
    }

    messageEl = document.getElementById("snackbar-message");
    successIcon = document.getElementById("snackbar-icon-success");
    errorIcon = document.getElementById("snackbar-icon-error");
    return true;
  }

  function toggleHidden(element, hidden) {
    if (hidden) {
      element.setAttribute("hidden", "");
    } else {
      element.removeAttribute("hidden");
    }
  }

  function clearTimers() {
    if (hideTimer) {
      global.clearTimeout(hideTimer);
      hideTimer = null;
    }
    if (frameId) {
      global.cancelAnimationFrame(frameId);
      frameId = null;
    }
  }

  function show(message, options) {
    if (!root && !cacheElements()) {
      return;
    }

    var config = options || {};
    var tone = config.tone === "error" ? "error" : "success";
    var duration =
      typeof config.duration === "number" && config.duration > 0
        ? config.duration
        : DEFAULT_DURATION;
    var text = message == null ? "" : String(message);

    clearTimers();

    root.classList.remove("is-open");

    if (successIcon) {
      toggleHidden(successIcon, tone !== "success");
    }
    if (errorIcon) {
      toggleHidden(errorIcon, tone !== "error");
    }
    if (messageEl) {
      messageEl.textContent = "";
    }

    frameId = global.requestAnimationFrame(function () {
      frameId = null;
      if (messageEl) {
        messageEl.textContent = text;
      }
      root.classList.add("is-open");
    });

    hideTimer = global.setTimeout(function () {
      root.classList.remove("is-open");
      hideTimer = null;
    }, duration);
  }

  global.GibsonSnackbar = Object.freeze({
    show: show,
  });
})(window);
