(function (global) {
  "use strict";

  var doc = global.document;
  var SELECTOR =
    ".md-button, .md-icon-button, .md-card--interactive, .md-menu__item, " +
    ".md-segmented__segment, .settings-accent, .filter-chip";
  var reducedMotion =
    typeof global.matchMedia === "function"
      ? global.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
  var SAFETY_TIMEOUT = 900;

  function removeRipple(ripple) {
    if (ripple && ripple.parentNode) {
      ripple.parentNode.removeChild(ripple);
    }
  }

  function createRipple(event) {
    if (event.button !== 0) {
      return;
    }

    if (reducedMotion && reducedMotion.matches) {
      return;
    }

    var target = event.target;
    if (!target || typeof target.closest !== "function") {
      return;
    }

    var host = target.closest(SELECTOR);
    if (
      !host ||
      host.disabled ||
      host.getAttribute("aria-disabled") === "true"
    ) {
      return;
    }

    var rect = host.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      return;
    }

    var diameter = Math.ceil(
      Math.sqrt(rect.width * rect.width + rect.height * rect.height) * 2,
    );

    var ripple = doc.createElement("span");
    ripple.className = "md-ripple";
    ripple.setAttribute("aria-hidden", "true");
    ripple.style.width = diameter + "px";
    ripple.style.height = diameter + "px";
    ripple.style.left = event.clientX - rect.left - diameter / 2 + "px";
    ripple.style.top = event.clientY - rect.top - diameter / 2 + "px";

    host.appendChild(ripple);

    ripple.addEventListener(
      "animationend",
      function () {
        removeRipple(ripple);
      },
      { once: true },
    );

    global.setTimeout(function () {
      removeRipple(ripple);
    }, SAFETY_TIMEOUT);
  }

  doc.addEventListener("pointerdown", createRipple, { passive: true });
})(window);
