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

  function pathDesdePuntos(puntos) {
    return puntos
      .map(function (punto, index) {
        return (index === 0 ? "M" : "L") + punto[0].toFixed(2) + " " + punto[1].toFixed(2);
      })
      .join(" ");
  }

  function montarCostos(root) {
    var contenedor = root || document.getElementById("costos-interactivo");

    if (!contenedor || contenedor.dataset.ready === "true") {
      return;
    }

    contenedor.dataset.ready = "true";
    contenedor.innerHTML = [
      '<p class="interactive-kicker">Costos de la firma</p>',
      "<h3>CT(q)=F+cq+dq²</h3>",
      '<div class="interactive-controls" aria-label="Parámetros de costos">',
      '<label class="control-field" for="costos-f"><span>F</span><input id="costos-f" type="number" min="0" max="300" step="1" value="20"></label>',
      '<label class="control-field" for="costos-c"><span>c</span><input id="costos-c" type="number" min="0" max="80" step="1" value="2"></label>',
      '<label class="control-field" for="costos-d"><span>d</span><input id="costos-d" type="number" min="0.1" max="20" step="0.1" value="1"></label>',
      '<label class="control-field" for="costos-p"><span>P</span><input id="costos-p" type="number" min="0" max="200" step="1" value="15"></label>',
      "</div>",
      '<div class="interactive-results" id="costos-resultados" aria-live="polite"></div>',
      '<div class="interactive-figure">',
      '<svg class="interactive-svg" viewBox="0 0 640 400" role="img" aria-label="Curvas de costo marginal, costo total medio y costo variable medio"></svg>',
      "</div>"
    ].join("");

    var inputs = {
      f: contenedor.querySelector("#costos-f"),
      c: contenedor.querySelector("#costos-c"),
      d: contenedor.querySelector("#costos-d"),
      p: contenedor.querySelector("#costos-p")
    };
    var resultados = contenedor.querySelector("#costos-resultados");
    var svg = contenedor.querySelector("svg");

    function estado() {
      return {
        f: acotar(numero(inputs.f.value, 20), 0, 300),
        c: acotar(numero(inputs.c.value, 2), 0, 80),
        d: acotar(numero(inputs.d.value, 1), 0.1, 20),
        p: acotar(numero(inputs.p.value, 15), 0, 200)
      };
    }

    function dibujar() {
      var e = estado();
      var minCvme = e.c;
      var produce = e.p >= minCvme;
      var qOptimo = produce ? Math.max(0, (e.p - e.c) / (2 * e.d)) : 0;
      var qCtmeMin = Math.sqrt(e.f / e.d);
      var qMax = Math.max(10, qOptimo * 2.2, qCtmeMin * 2.4, (e.p - e.c) / e.d);
      qMax = Math.min(Math.max(qMax, 8), 80);
      var qInicio = Math.max(0.2, qMax * 0.04);

      function cmg(q) {
        return e.c + 2 * e.d * q;
      }

      function cvme(q) {
        return e.c + e.d * q;
      }

      function ctme(q) {
        return e.f / q + e.c + e.d * q;
      }

      var valoresY = [e.p, e.c, cmg(qMax), cvme(qMax), ctme(qInicio), ctme(qCtmeMin || qInicio), ctme(qMax)];
      var yMax = Math.max.apply(null, valoresY.filter(Number.isFinite)) * 1.12;
      yMax = Math.max(yMax, 10);

      var margen = { top: 28, right: 28, bottom: 58, left: 72 };
      var ancho = 640 - margen.left - margen.right;
      var alto = 400 - margen.top - margen.bottom;

      function x(q) {
        return margen.left + (q / qMax) * ancho;
      }

      function y(valor) {
        return margen.top + alto - (valor / yMax) * alto;
      }

      function serie(fn, desde) {
        var puntos = [];
        var pasos = 90;
        for (var i = 0; i <= pasos; i += 1) {
          var q = desde + ((qMax - desde) * i) / pasos;
          puntos.push([x(q), y(fn(q))]);
        }
        return puntos;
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

      svg.appendChild(crear("path", {
        class: "interactive-line-primary",
        d: pathDesdePuntos(serie(cmg, 0))
      }));
      svg.appendChild(crear("path", {
        class: "interactive-line-secondary",
        d: pathDesdePuntos(serie(ctme, qInicio))
      }));
      svg.appendChild(crear("path", {
        class: "interactive-line-muted",
        d: pathDesdePuntos(serie(cvme, 0))
      }));

      if (e.p <= yMax) {
        svg.appendChild(crear("line", {
          class: "interactive-line-price",
          x1: margen.left,
          y1: y(e.p),
          x2: margen.left + ancho,
          y2: y(e.p)
        }));
      }

      if (produce && qOptimo > 0 && qOptimo <= qMax) {
        svg.appendChild(crear("line", {
          class: "interactive-guide",
          x1: x(qOptimo),
          y1: y(e.p),
          x2: x(qOptimo),
          y2: margen.top + alto
        }));
        svg.appendChild(crear("circle", {
          class: "interactive-point",
          cx: x(qOptimo),
          cy: y(e.p),
          r: 5
        }));
      }

      svg.appendChild(crear("text", { class: "interactive-label", x: margen.left + ancho - 55, y: y(cmg(qMax)) - 8 }, "CMg"));
      svg.appendChild(crear("text", { class: "interactive-label", x: margen.left + ancho - 62, y: y(ctme(qMax)) - 8 }, "CTMe"));
      svg.appendChild(crear("text", { class: "interactive-label", x: margen.left + ancho - 62, y: y(cvme(qMax)) + 18 }, "CVMe"));
      svg.appendChild(crear("text", { class: "interactive-label", x: margen.left + ancho - 18, y: margen.top + alto + 34 }, "q"));
      svg.appendChild(crear("text", { class: "interactive-label", x: 22, y: margen.top + 8 }, "Costo"));

      if (e.p <= yMax) {
        svg.appendChild(crear("text", { class: "interactive-label", x: margen.left + 8, y: y(e.p) - 8 }, "P"));
      }

      var decision = produce
        ? "Opera: P cubre el mínimo CVMe."
        : "Cierra: P está bajo el mínimo CVMe.";
      var qMostrar = produce ? formato(qOptimo) : "0";

      resultados.innerHTML = [
        '<div class="result-pill"><span>CMg(q)</span><strong>' + formato(e.c) + " + " + formato(2 * e.d) + "q</strong></div>",
        '<div class="result-pill"><span>CTMe(q)</span><strong>' + formato(e.f) + "/q + " + formato(e.c) + " + " + formato(e.d) + "q</strong></div>",
        '<div class="result-pill"><span>CVMe(q)</span><strong>' + formato(e.c) + " + " + formato(e.d) + "q</strong></div>",
        '<div class="result-pill"><span>min CVMe</span><strong>' + formato(minCvme) + "</strong></div>",
        '<div class="result-pill result-wide"><span>Decisión</span><strong>' + decision + " q* = " + qMostrar + "</strong></div>"
      ].join("");
    }

    Object.keys(inputs).forEach(function (key) {
      inputs[key].addEventListener("input", dibujar);
      inputs[key].addEventListener("change", dibujar);
    });

    dibujar();
  }

  function iniciar() {
    montarCostos();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }

  window.microeconomiaCostos = window.microeconomiaCostos || {};
  window.microeconomiaCostos.montar = montarCostos;
})();
