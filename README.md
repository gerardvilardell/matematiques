# Matemàtiques

Web d'exercicis interactius amb autocorrecció. Cada pestanya és un fitxer a `exercicis/` i s'ha d'afegir amb un `<script>` a `index.html`.

## Tipus de resposta
- `numero` (per defecte): accepta `3/4`, `0,75`, `2^3`, `sqrt(2)`, `x=5`…
- `expressio`: equivalència algebraica (`x^2+2x+1` = `(x+1)^2`)
- `conjunt`: diverses solucions separades per `;` (l'ordre no importa)
- `text`: llista de respostes admeses (sense distingir accents ni majúscules)
- `opcions`: opció múltiple, `resposta` és l'índex (0, 1, 2…)
- `camps`: diversos camps en un mateix exercici

Les fórmules s'escriuen en LaTeX entre `$...$`.

Publicació: GitHub Pages (Settings → Pages → branca `main`).
