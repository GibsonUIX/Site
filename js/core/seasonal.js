(function (global) {
  "use strict";

  var doc = global.document;

  var BAT_SVG =
    '<svg class="fx-bat__svg" viewBox="0 0 64 32" aria-hidden="true" focusable="false">' +
    '<path d="M32 14.3 C32.6 12.6 33.4 11.2 34.2 10.2 L35.7 6.4 L37.3 10.6 ' +
    "C42.5 8.2 49.5 6.9 56.6 7.5 C59.4 7.7 61.6 8.6 63.4 10.1 " +
    "C58.8 10.8 55.4 13.2 53.4 18.4 C50.4 17.3 47.8 16.2 45.8 16.5 " +
    "C45.2 18.4 44 20.6 42.4 22.2 C40.6 19.8 38.4 19 36.2 19.7 " +
    "C35.2 20.9 33.8 21.9 32 22.4 C30.2 21.9 28.8 20.9 27.8 19.7 " +
    "C25.6 19 23.4 19.8 21.6 22.2 C20 20.6 18.8 18.4 18.2 16.5 " +
    "C16.2 16.2 13.6 17.3 10.6 18.4 C8.6 13.2 5.2 10.8 0.6 10.1 " +
    "C2.4 8.6 4.6 7.7 7.4 7.5 C14.5 6.9 21.5 8.2 26.7 10.6 " +
    'L28.3 6.4 L29.8 10.2 C30.6 11.2 31.4 12.6 32 14.3 Z"/>' +
    '<circle class="fx-bat__eye" cx="30.4" cy="14.5" r="0.75"/>' +
    '<circle class="fx-bat__eye" cx="33.6" cy="14.5" r="0.75"/>' +
    "</svg>";

  var SNOWFLAKE_ARM =
    "M12 2v20M9.8 4.2 12 6.4l2.2-2.2M9.8 19.8 12 17.6l2.2 2.2";

  var SNOWFLAKE_SVG =
    '<svg class="fx-snow__svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">' +
    '<path d="' +
    SNOWFLAKE_ARM +
    '"/>' +
    '<path d="' +
    SNOWFLAKE_ARM +
    '" transform="rotate(60 12 12)"/>' +
    '<path d="' +
    SNOWFLAKE_ARM +
    '" transform="rotate(120 12 12)"/>' +
    "</g></svg>";

  function createRandom(seed) {
    var state = seed >>> 0;
    return function () {
      state = (state + 0x6d2b79f5) >>> 0;
      var t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function range(rnd, min, max) {
    return min + rnd() * (max - min);
  }

  function pick(rnd, list) {
    return list[Math.floor(rnd() * list.length)];
  }

  function num(value) {
    return String(Math.round(value * 100) / 100);
  }

  function css(declarations) {
    var out = [];
    for (var key in declarations) {
      if (Object.prototype.hasOwnProperty.call(declarations, key)) {
        out.push(key + ":" + declarations[key]);
      }
    }
    return out.join(";");
  }

  function buildHalloween(layer, rnd, mobile) {
    var html = [];
    var i;

    var batCount = mobile ? 4 : 7;
    for (i = 0; i < batCount; i += 1) {
      var dur = range(rnd, 24, 40);
      var style = {
        "--y": num(range(rnd, 12, 64)) + "vh",
        "--s": num(range(rnd, 0.58, 1.08)),
        "--dur": num(dur) + "s",
        "--delay": num(-rnd() * dur) + "s",
        "--dy": num(range(rnd, -8, 9)) + "vh",
        "--tilt-a": num(range(rnd, -11, -4)) + "deg",
        "--tilt-b": num(range(rnd, 3, 10)) + "deg",
        "--bob": num(range(rnd, -14, -6)) + "px",
        "--drift-dur": num(range(rnd, 2.4, 3.6)) + "s",
        "--flap": num(range(rnd, 0.32, 0.48)) + "s",
        "--o": num(range(rnd, 0.6, 0.86)),
      };
      var reverse = i % 3 === 1;
      html.push(
        '<span class="fx-bat' +
          (reverse ? " fx-bat--reverse" : "") +
          '" style="' +
          css(style) +
          '"><span class="fx-bat__drift">' +
          BAT_SVG +
          "</span></span>",
      );
    }

    var emberColors = [
      "var(--fx-1)",
      "var(--fx-1)",
      "var(--fx-1)",
      "var(--fx-2)",
      "var(--fx-2)",
      "var(--fx-3)",
    ];
    var emberCount = mobile ? 8 : 16;
    for (i = 0; i < emberCount; i += 1) {
      var emberDur = range(rnd, 10, 19);
      html.push(
        '<span class="fx-ember" style="' +
          css({
            "--x": num(range(rnd, 2, 96)) + "vw",
            "--s": num(range(rnd, 3, 6)) + "px",
            "--c": pick(rnd, emberColors),
            "--dur": num(emberDur) + "s",
            "--delay": num(-rnd() * emberDur) + "s",
            "--drift": num(range(rnd, -30, 30)) + "px",
            "--o": num(range(rnd, 0.55, 0.95)),
          }) +
          '"></span>',
      );
    }

    layer.innerHTML = html.join("");
  }

  function buildNatal(layer, rnd, mobile) {
    var html = [];
    var i;

    var dotCount = mobile ? 26 : 50;
    for (i = 0; i < dotCount; i += 1) {
      var big = rnd() < 0.32;
      var size = big ? range(rnd, 4, 5.6) : range(rnd, 1.8, 3.4);
      var dur = big ? range(rnd, 11, 18) : range(rnd, 16, 30);
      html.push(
        '<span class="fx-snow fx-snow--dot" style="' +
          css({
            "--x": num(range(rnd, 0, 100)) + "vw",
            "--s": num(size) + "px",
            "--dur": num(dur) + "s",
            "--delay": num(-rnd() * dur) + "s",
            "--sway": num(range(rnd, 14, 46) * (big ? 1 : 0.8)) + "px",
            "--o": num(range(rnd, 0.35, 0.85)),
            color: rnd() < 0.7 ? "var(--fx-snow)" : "var(--fx-snow-soft)",
          }) +
          '"></span>',
      );
    }

    var flakeCount = mobile ? 5 : 9;
    for (i = 0; i < flakeCount; i += 1) {
      var flakeDur = range(rnd, 8, 15);
      html.push(
        '<span class="fx-snow fx-snow--flake' +
          (i % 2 ? " fx-snow--reverse" : "") +
          '" style="' +
          css({
            "--x": num(range(rnd, 2, 98)) + "vw",
            "--s": num(range(rnd, 11, 20)) + "px",
            "--dur": num(flakeDur) + "s",
            "--delay": num(-rnd() * flakeDur) + "s",
            "--sway": num(range(rnd, 18, 48)) + "px",
            "--spin": num(range(rnd, 7, 14)) + "s",
            "--o": num(range(rnd, 0.55, 0.9)),
            color: i % 2 ? "var(--fx-snow-soft)" : "var(--fx-snow)",
          }) +
          '">' +
          SNOWFLAKE_SVG +
          "</span>",
      );
    }

    var sparkleColors = [
      "var(--fx-1)",
      "var(--fx-2)",
      "var(--fx-3)",
      "var(--fx-3)",
      "var(--fx-3)",
      "var(--fx-hi)",
    ];
    var sparkleCount = mobile ? 8 : 14;
    for (i = 0; i < sparkleCount; i += 1) {
      html.push(
        '<span class="fx-sparkle" style="' +
          css({
            "--x": num(range(rnd, 1, 99)) + "vw",
            "--y": num(range(rnd, 4, 82)) + "vh",
            "--s": num(range(rnd, 6, 13)) + "px",
            "--c": pick(rnd, sparkleColors),
            "--tw-dur": num(range(rnd, 1.8, 4.2)) + "s",
            "--delay": num(-range(rnd, 0, 4)) + "s",
            "--o": num(range(rnd, 0.5, 0.95)),
          }) +
          '"></span>',
      );
    }

    layer.innerHTML = html.join("");
  }

  function buildAnoNovo(layer, rnd, mobile) {
    var html = [];
    var i;

    var sets = [
      ["var(--fx-1)", "var(--fx-1)", "var(--fx-1)", "var(--fx-hi)"],
      ["var(--fx-2)", "var(--fx-2)", "var(--fx-hi)", "var(--fx-1)"],
      ["var(--fx-3)", "var(--fx-3)", "var(--fx-hi)", "var(--fx-2)"],
      ["var(--fx-1)", "var(--fx-2)", "var(--fx-3)", "var(--fx-hi)"],
    ];
    var bursts = mobile
      ? [
          { x: 22, y: 24 },
          { x: 78, y: 30 },
          { x: 68, y: 56 },
          { x: 28, y: 60 },
        ]
      : [
          { x: 13, y: 27 },
          { x: 82, y: 23 },
          { x: 72, y: 55 },
          { x: 26, y: 58 },
          { x: 50, y: 18 },
          { x: 91, y: 42 },
        ];

    for (i = 0; i < bursts.length; i += 1) {
      var cycle = range(rnd, 7.6, 11.5);
      var radius = mobile ? range(rnd, 54, 82) : range(rnd, 82, 126);
      var rocketH = mobile ? range(rnd, 54, 82) : range(rnd, 74, 118);
      var colors = sets[i % sets.length];
      var mainColor = colors[0];
      var parts = [];

      parts.push(
        '<span class="fx-firework__rocket" style="--c:' +
          mainColor +
          '"></span>',
      );
      parts.push(
        '<span class="fx-firework__flash" style="--c:' +
          mainColor +
          '"></span>',
      );
      parts.push(
        '<span class="fx-firework__ring" style="' +
          css({
            "--c": mainColor,
            "--ring-size": num(radius * 2.2) + "px",
          }) +
          '"></span>',
      );

      var outer = mobile ? 10 : 13;
      var inner = mobile ? 5 : 7;
      var total = outer + inner;
      for (var k = 0; k < total; k += 1) {
        var isInner = k >= outer;
        var ringCount = isInner ? inner : outer;
        var index = isInner ? k - outer : k;
        var angle =
          (Math.PI * 2 * index) / ringCount +
          (isInner ? 0.35 : 0) +
          range(rnd, -0.18, 0.18);
        var dist = (isInner ? radius * 0.52 : radius) * range(rnd, 0.86, 1.16);
        var thickness = isInner
          ? range(rnd, 2.8, 3.8)
          : range(rnd, 2.4, 3.4);
        var length = isInner ? thickness : range(rnd, 7.5, 12);
        var color =
          isInner && rnd() < 0.4 ? "var(--fx-hi)" : pick(rnd, colors);
        parts.push(
          '<span class="fx-spark" style="' +
            css({
              "--tx": num(Math.cos(angle) * dist) + "px",
              "--ty": num(Math.sin(angle) * dist) + "px",
              "--s": num(thickness) + "px",
              "--h": num(length) + "px",
              "--a": (isInner ? 0 : num((angle * 180) / Math.PI - 90)) + "deg",
              "--c": color,
              "--drop": num(range(rnd, 14, 26)) + "px",
            }) +
            '"></span>',
        );
      }

      html.push(
        '<span class="fx-firework" style="' +
          css({
            "--x": bursts[i].x + "%",
            "--y": bursts[i].y + "%",
            "--cycle": num(cycle) + "s",
            "--delay": num(-rnd() * cycle) + "s",
            "--rocket-h": num(rocketH) + "px",
          }) +
          '">' +
          parts.join("") +
          "</span>",
      );
    }

    var confettiColors = [
      "var(--fx-1)",
      "var(--fx-1)",
      "var(--fx-2)",
      "var(--fx-2)",
      "var(--fx-3)",
      "var(--fx-hi)",
    ];
    var confettiCount = mobile ? 14 : 26;
    for (i = 0; i < confettiCount; i += 1) {
      var w = range(rnd, 4.5, 8);
      var h = range(rnd, 8, 15);
      var radiusStyle = "1px";
      if (i % 5 === 4) {
        w = range(rnd, 6, 8);
        h = w;
        radiusStyle = "50%";
      } else if (i % 5 === 2) {
        w = 3;
        h = range(rnd, 12, 17);
        radiusStyle = "2px";
      }
      var confettiDur = range(rnd, 9, 17);
      html.push(
        '<span class="fx-confetti" style="' +
          css({
            "--x": num(range(rnd, 0, 100)) + "vw",
            "--w": num(w) + "px",
            "--h": num(h) + "px",
            "--r": radiusStyle,
            "--c": pick(rnd, confettiColors),
            "--drift": num(range(rnd, -50, 50)) + "px",
            "--spin":
              num((rnd() < 0.5 ? -1 : 1) * range(rnd, 420, 900)) + "deg",
            "--dur": num(confettiDur) + "s",
            "--delay": num(-rnd() * confettiDur) + "s",
            "--o": num(range(rnd, 0.7, 0.95)),
          }) +
          '"></span>',
      );
    }

    var sparkleColors = [
      "var(--fx-1)",
      "var(--fx-1)",
      "var(--fx-1)",
      "var(--fx-2)",
      "var(--fx-3)",
      "var(--fx-hi)",
    ];
    var sparkleCount = mobile ? 9 : 16;
    for (i = 0; i < sparkleCount; i += 1) {
      html.push(
        '<span class="fx-sparkle" style="' +
          css({
            "--x": num(range(rnd, 1, 99)) + "vw",
            "--y": num(range(rnd, 3, 86)) + "vh",
            "--s": num(range(rnd, 5, 12)) + "px",
            "--c": pick(rnd, sparkleColors),
            "--tw-dur": num(range(rnd, 1.8, 4.2)) + "s",
            "--delay": num(-range(rnd, 0, 4)) + "s",
            "--o": num(range(rnd, 0.5, 0.95)),
          }) +
          '"></span>',
      );
    }

    layer.innerHTML = html.join("");
  }

  function init() {
    if (!doc || !global.matchMedia) {
      return;
    }

    var reduce = global.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      return;
    }

    var mobile = global.matchMedia("(max-width: 600px)").matches;
    var layers = doc.querySelectorAll("[data-season-fx]");

    for (var i = 0; i < layers.length; i += 1) {
      var layer = layers[i];

      if (layer.children.length > 0) {
        continue;
      }

      var kind = layer.getAttribute("data-season-fx");

      if (kind === "halloween") {
        buildHalloween(layer, createRandom(0x10c7), mobile);
      } else if (kind === "natal") {
        buildNatal(layer, createRandom(0x1225), mobile);
      } else if (kind === "ano-novo") {
        buildAnoNovo(layer, createRandom(0x0101), mobile);
      }
    }
  }

  function bindMotionPreference() {
    if (!global.matchMedia) {
      return;
    }

    var reduce = global.matchMedia("(prefers-reduced-motion: reduce)");

    if (typeof reduce.addEventListener !== "function") {
      return;
    }

    reduce.addEventListener("change", function (event) {
      if (!event.matches) {
        init();
      }
    });
  }

  if (doc.readyState === "loading") {
    doc.addEventListener(
      "DOMContentLoaded",
      function () {
        init();
        bindMotionPreference();
      },
      { once: true },
    );
  } else {
    init();
    bindMotionPreference();
  }
})(window);
