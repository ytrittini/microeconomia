# Instrucciones globales para Codex — Sitio Microeconomía en Quarto

Actúa como desarrollador experto en Quarto, sitios educativos estáticos, HTML/CSS/JS responsive, visualizaciones pedagógicas y control de versiones con Git.

## Contexto del proyecto

Estoy construyendo una web local de estudio de Microeconomía con Quarto. La web tendrá cuatro páginas principales:

- `index.qmd`
- `aspectos-teoricos.qmd`
- `fundamentos-matematicos.qmd`
- `glosario.qmd`

Los contenidos por etapa ya están en:

```text
temp_etapas/CONTENIDOS_ETAPA_X.md
```

Además, existe una carpeta:

```text
Material de estudio/
```

Esa carpeta contiene las fuentes oficiales del curso: guías, controles, repaso y material matemático. Debes tratar esa carpeta como la fuente principal de verdad.

## Jerarquía obligatoria de fuentes

Cuando implementes una etapa, usa esta jerarquía:

1. **Material de estudio/**: fuente oficial principal.
2. **temp_etapas/CONTENIDOS_ETAPA_X.md**: guía de implementación y contenido preparado.
3. **Fuentes confiables en internet**, solo para resolver dudas, complementar o verificar:
   - documentación oficial de Quarto;
   - documentación oficial de MathJax/JavaScript cuando corresponda;
   - fuentes académicas, universitarias o institucionales verificables.

Si hay incoherencias entre `CONTENIDOS_ETAPA_X.md` y `Material de estudio/`, debe prevalecer `Material de estudio/`. Si no puedes resolver una contradicción, no inventes: deja una nota breve en el informe final de la etapa indicando la inconsistencia detectada.

## Reglas de contenido

- No inventes definiciones, ejercicios ni resultados.
- Mantén explicaciones breves, pedagógicas y matemáticamente rigurosas.
- Usa fórmulas en LaTeX/MathJax.
- Enlaza términos clave al glosario solo cuando aporte valor.
- Evita enlazar la misma palabra muchas veces en una misma página.
- Las respuestas de ejercicios deben estar ocultas con `<details>` y `<summary>`.
- Si agregas fuentes externas, deben quedar explícitamente citadas al final de la página correspondiente.

## Interactividad y visualizaciones

Cuando sea pedagógicamente útil, agrega visualizaciones o interacciones simples, livianas y mantenibles. Prioriza:

- curvas de costo;
- relación entre `CMg`, `CTMe` y `CVMe`;
- condición de cierre;
- demanda, ingreso marginal y costo marginal en monopolio;
- comparación visual entre competencia perfecta y monopolio;
- tarjetas interactivas o acordeones para preguntas y respuestas.

Evita dependencias pesadas salvo justificación clara. Prefiere JavaScript simple, HTML y CSS.

## Diseño y responsive

La web debe verse bien en teléfonos celulares. Revisa especialmente:

- navbar;
- cards;
- tablas;
- fórmulas largas;
- gráficos;
- botones;
- bloques `<details>`;
- ancho máximo de contenido.

No uses CSS rígido que rompa la vista móvil. Mantén un estilo sobrio, académico y moderno.

## Git y validación

En cada etapa:

1. Ejecuta `quarto render`.
2. Revisa errores de consola.
3. Ejecuta `git status`.
4. Haz `git add .`.
5. Haz un commit con el mensaje indicado en el prompt.
6. Entrega un resumen breve:
   - archivos modificados;
   - validaciones realizadas;
   - problemas detectados;
   - si hubo uso de fuentes externas, lista cuáles y por qué.

No hagas cambios fuera del alcance de la etapa salvo que sean necesarios para corregir errores.
