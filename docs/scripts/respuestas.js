(function () {
  "use strict";

  function prepararRespuestas() {
    document.querySelectorAll("details.respuesta").forEach(function (details, index) {
      var summary = details.querySelector("summary");

      if (!summary) {
        return;
      }

      if (!details.id) {
        details.id = "respuesta-" + String(index + 1);
      }

      details.dataset.respuestaReady = "true";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", prepararRespuestas);
  } else {
    prepararRespuestas();
  }

  window.microeconomiaRespuestas = window.microeconomiaRespuestas || {};
  window.microeconomiaRespuestas.preparar = prepararRespuestas;
})();
