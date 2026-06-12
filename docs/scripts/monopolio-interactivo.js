(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";

  function numero(valor, respaldo) {
    var n = Number(valor);
    return Number.isFinite(n) ? n : respaldo;
  }

  function acotar(valor, min, max) {
    return Math.min(Math.max(valor, min), max);
  }

  function formato(valor) {
    if (!Number.isFinite(valor)) {
      return "n/a";
    }

    return new Intl.NumberFormat("es-CL", {
      maximumFractionDigits: 2,
      minimumFractionDigits: Math.abs(valor) < 10 && valor % 1 !== 0 ? 2 : 0
    }).format(valor);
  }

  function crear(tag, attrs, texto) {
    var nodo = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs || {}).forEach(function (key) {
      nodo.setAttribute(key, attrs[key]);
    });

    if (texto !== undefined) {
      nodo.textContent = texto;
    }

    return nodo;
  }

  function montarMonopolio(root) {
    var contenedor = root || document.getElementById("monopolio-interactivo");

    if (!contenedor || contenedor.dataset.ready === "true") {
      return;
    }

    contenedor.dataset.ready = "true";
    contenedor.innerHTML = [
      '<p class="interactive-kicker">Monopolio lineal</p>',
      "<h3>P(Q)=a-bQ; CMg=c</h3>",
      '<div class="interactive-controls" aria-label="Parámetros de monopolio lineal">',
      '<label class="control-field" for="monopolio-a"><span>a</span><input id="monopolio-a" type="number" min="1" max="500" step="1" value="100"></label>',
      '<label class="control-field" for="monopolio-b"><span>b</span><input id="monopolio-b" type="number" min="0.1" max="20" step="0.1" value="2"></label>',
      '<label class="control-field" for="monopolio-c"><span>c</span><input id="monopolio-c" type="number" min="0" max="300" step="1" value="20"></label>',
      "</div>",
      '<div class="interactive-results" id="monopolio-resultados" aria-live="polite"></div>',
      '<div class="interactive-figure">',
      '<svg class="interactive-svg" viewBox="0 0 640 400" role="img" aria-label="Demanda, ingreso marginal, costo marginal y pérdida irrecuperable"></svg>',
      "</div>"
    ].join("");

    var inputs = {
      a: contenedor.querySelector("#monopolio-a"),
      b: contenedor.querySelector("#monopolio-b"),
      c: contenedor.querySelector("#monopolio-c")
    };
    var resultados = contenedor.querySelector("#monopolio-resultados");
    var svg = contenedor.querySelector("svg");

    function estado() {
      return {
        a: acotar(numero(inputs.a.value, 100), 1, 500),
        b: acotar(numero(inputs.b.value, 2), 0.1, 20),
        c: acotar(numero(inputs.c.value, 20), 0, 300)
      };
    }

    function dibujar() {
      var e = estado();
      var hayMercado = e.a > e.c;
      var qM = hayMercado ? (e.a - e.c) / (2 * e.b) : 0;
      var pM = hayMercado ? e.a - e.b * qM : 0;
      var qC = hayMercado ? (e.a - e.c) / e.b : 0;
      var pie = hayMercado ? ((pM - e.c) * (qC - qM)) / 2 : 0;
      var qChoke = e.a / e.b;

      var margen = { top: 28, right: 28, bottom: 58, left: 72 };
      var ancho = 640 - margen.left - margen.right;
      var alto = 400 - margen.top - margen.bottom;
      var xMax = Math.max(8, qChoke * 1.08, qC * 1.2);
      var yMax = Math.max(e.a, e.c) * 1.15;

      function demanda(q) {
        return Math.max(0, e.a - e.b * q);
      }

      function ingresoMarginal(q) {
        return Math.max(0, e.a - 2 * e.b * q);
      }

      function x(q) {
        return margen.left + (q / xMax) * ancho;
      }

      function y(valor) {
        return margen.top + alto - (valor / yMax) * alto;
      }

      function pathLineal(fn, hasta) {
        return "M" + x(0).toFixed(2) + " " + y(fn(0)).toFixed(2) +
          " L" + x(hasta).toFixed(2) + " " + y(fn(hasta)).toFixed(2);
      }

      svg.innerHTML = "";
      [0.25, 0.5, 0.75].forEach(function (fraccion) {
        var gy = margen.top + alto * fraccion;
        svg.appendChild(crear("line", {
          class: "interactive-gridline",
          x1: margen.left,
          y1: gy,
          x2: margen.left + ancho,
          y2: gy
        }));
      });

      svg.appendChild(crear("line", {
        class: "interactive-axis",
        x1: margen.left,
        y1: margen.top + alto,
        x2: margen.left + ancho,
        y2: margen.top + alto
      }));
      svg.appendChild(crear("line", {
        class: "interactive-axis",
        x1: margen.left,
        y1: margen.top + alto,
        x2: margen.left,
        y2: margen.top
      }));

      if (hayMercado) {
        var puntosPie = [
          x(qM) + "," + y(pM),
          x(qC) + "," + y(e.c),
          x(qM) + "," + y(e.c)
        ].join(" ");
        svg.appendChild(crear("polygon", {
          class: "interactive-area-loss",
          points: puntosPie
        }));
      }

      svg.appendChild(crear("path", {
        class: "interactive-line-primary",
        d: pathLineal(demanda, qChoke)
      }));
      svg.appendChild(crear("path", {
        class: "interactive-line-muted",
        d: pathLineal(ingresoMarginal, qChoke / 2)
      }));
      svg.appendChild(crear("line", {
        class: "interactive-line-secondary",
        x1: margen.left,
        y1: y(e.c),
        x2: margen.left + ancho,
        y2: y(e.c)
      }));

      if (hayMercado) {
        svg.appendChild(crear("line", {
          class: "interactive-guide",
          x1: x(qM),
          y1: y(pM),
          x2: x(qM),
          y2: margen.top + alto
        }));
        svg.appendChild(crear("line", {
          class: "interactive-guide",
          x1: x(qC),
          y1: y(e.c),
          x2: x(qC),
          y2: margen.top + alto
        }));
        svg.appendChild(crear("line", {
          class: "interactive-guide",
          x1: margen.left,
          y1: y(pM),
          x2: x(qM),
          y2: y(pM)
        }));
        svg.appendChild(crear("circle", {
          class: "interactive-point",
          cx: x(qM),
          cy: y(pM),
          r: 5
        }));
        svg.appendChild(crear("circle", {
          class: "interactive-point-secondary",
          cx: x(qC),
          cy: y(e.c),
          r: 5
        }));
        svg.appendChild(crear("text", { class: "interactive-label", x: x(qM) - 16, y: margen.top + alto + 34 }, "Qm"));
        svg.appendChild(crear("text", { class: "interactive-label", x: x(qC) - 16, y: margen.top + alto + 34 }, "Qc"));
      }

      svg.appendChild(crear("text", { class: "interactive-label", x: x(qChoke) - 28, y: margen.top + alto - 10 }, "D"));
      svg.appendChild(crear("text", { class: "interactive-label", x: x(qChoke / 2) + 8, y: margen.top + alto - 10 }, "IMg"));
      svg.appendChild(crear("text", { class: "interactive-label", x: margen.left + ancho - 48, y: y(e.c) - 8 }, "CMg"));
      svg.appendChild(crear("text", { class: "interactive-label", x: margen.left + ancho - 18, y: margen.top + alto + 34 }, "Q"));
      svg.appendChild(crear("text", { class: "interactive-label", x: 34, y: margen.top + 8 }, "P"));

      var decision = hayMercado
        ? "El monopolio produce donde IMg=CMg."
        : "No hay producción positiva: a no supera al costo marginal.";

      resultados.innerHTML = [
        '<div class="result-pill"><span>Demanda</span><strong>P = ' + formato(e.a) + " - " + formato(e.b) + "Q</strong></div>",
        '<div class="result-pill"><span>IMg</span><strong>' + formato(e.a) + " - " + formato(2 * e.b) + "Q</strong></div>",
        '<div class="result-pill"><span>Qm</span><strong>' + formato(qM) + "</strong></div>",
        '<div class="result-pill"><span>Pm</span><strong>' + (hayMercado ? formato(pM) : "n/a") + "</strong></div>",
        '<div class="result-pill"><span>Qc</span><strong>' + formato(qC) + "</strong></div>",
        '<div class="result-pill"><span>PIE</span><strong>' + formato(pie) + "</strong></div>",
        '<div class="result-pill result-wide"><span>Lectura</span><strong>' + decision + "</strong></div>"
      ].join("");
    }

    Object.keys(inputs).forEach(function (key) {
      inputs[key].addEventListener("input", dibujar);
      inputs[key].addEventListener("change", dibujar);
    });

    dibujar();
  }

  function iniciar() {
    montarMonopolio();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }

  window.microeconomiaMonopolio = window.microeconomiaMonopolio || {};
  window.microeconomiaMonopolio.montar = montarMonopolio;
})();
