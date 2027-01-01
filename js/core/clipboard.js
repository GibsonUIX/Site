(function (global) {
  "use strict";

  var doc = global.document;

  function fallbackCopy(text) {
    var textarea = doc.createElement("textarea");
    var previouslyFocused = doc.activeElement;
    var copied = false;

    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.setAttribute("aria-hidden", "true");
    textarea.setAttribute("tabindex", "-1");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    textarea.style.width = "1px";
    textarea.style.height = "1px";
    textarea.style.padding = "0";
    textarea.style.border = "0";
    textarea.style.opacity = "0";

    doc.body.appendChild(textarea);

    try {
      textarea.focus({ preventScroll: true });
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      copied = doc.execCommand("copy");
    } catch (error) {
      copied = false;
    }

    if (textarea.parentNode) {
      textarea.parentNode.removeChild(textarea);
    }

    if (previouslyFocused && typeof previouslyFocused.focus === "function") {
      try {
        previouslyFocused.focus({ preventScroll: true });
      } catch (error) {
        previouslyFocused.focus();
      }
    }

    return copied === true;
  }

  function copyText(value) {
    var text = value == null ? "" : String(value);

    if (!text) {
      return Promise.resolve(false);
    }

    var clipboard = global.navigator ? global.navigator.clipboard : null;

    if (clipboard && typeof clipboard.writeText === "function") {
      return clipboard
        .writeText(text)
        .then(function () {
          return true;
        })
        .catch(function () {
          return fallbackCopy(text);
        });
    }

    return Promise.resolve(fallbackCopy(text));
  }

  global.GibsonClipboard = Object.freeze({
    copyText: copyText,
  });
})(window);
