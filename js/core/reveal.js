(function (global) {
  "use strict";

  var doc = global.document;
  var root = doc.documentElement;
  var SELECTOR = "[data-reveal]";
  var READY_CLASS = "reveal-ready";
  var REVEALED_CLASS = "is-revealed";

  var motionQuery =
    typeof global.matchMedia === "function"
      ? global.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  var observer = null;
  var started = false;

  function supportsObserver() {
    return typeof global.IntersectionObserver === "function";
  }

  function prefersReducedMotion() {
    return !!(motionQuery && motionQuery.matches);
  }

  function shouldAnimate() {
    return supportsObserver() && !prefersReducedMotion();
  }

  function revealItem(item) {
    if (!item || item.classList.contains(REVEALED_CLASS)) {
      return;
    }
    item.classList.add(REVEALED_CLASS);
    if (observer) {
      observer.unobserve(item);
    }
  }

  function revealAll() {
    var items = doc.querySelectorAll(SELECTOR);
    for (var i = 0; i < items.length; i += 1) {
      revealItem(items[i]);
    }
  }

  function onIntersect(entries) {
    for (var i = 0; i < entries.length; i += 1) {
      if (entries[i].isIntersecting) {
        revealItem(entries[i].target);
      }
    }
  }

  function onFocusIn(event) {
    var target = event.target;
    if (!target || typeof target.closest !== "function") {
      return;
    }
    var item = target.closest(SELECTOR);
    if (item) {
      revealItem(item);
    }
  }

  function activate() {
    if (observer || !shouldAnimate()) {
      return;
    }
    var pending = doc.querySelectorAll(
      SELECTOR + ":not(." + REVEALED_CLASS + ")",
    );
    if (!pending.length) {
      return;
    }
    root.classList.add(READY_CLASS);
    observer = new global.IntersectionObserver(onIntersect, {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.1,
    });
    for (var i = 0; i < pending.length; i += 1) {
      observer.observe(pending[i]);
    }
  }

  function deactivate() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    revealAll();
    root.classList.remove(READY_CLASS);
  }

  function applyPreference() {
    if (shouldAnimate()) {
      activate();
    } else {
      deactivate();
    }
  }

  function start() {
    if (started) {
      return;
    }
    started = true;

    doc.addEventListener("focusin", onFocusIn, true);
    applyPreference();

    if (motionQuery) {
      if (typeof motionQuery.addEventListener === "function") {
        motionQuery.addEventListener("change", applyPreference);
      } else if (typeof motionQuery.addListener === "function") {
        motionQuery.addListener(applyPreference);
      }
    }
  }

  if (shouldAnimate()) {
    root.classList.add(READY_CLASS);
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})(window);
