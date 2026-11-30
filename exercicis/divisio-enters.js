/* Pestanya «Divisió de nombres enters» — ACI, objectiu 24.
   Font: Dept. de Matemàtiques, IES Bovalar (Castelló de la Plana). */
(function () {
  const B = (ca, es) => ({ ca, es });
  const fraccions = [[8, 2], [-9, 3], [-6, -2], [10, -5], [36, -6], [-42, -7], [24, -3], [-24, -4], [4, 2], [81, -9]];
  const dividits = [[10, -2], [-63, -7], [8, 8], [-21, -7], [16, -4], [-100, 10], [64, -8], [36, -3], [-35, -5], [-54, 6]];
  const par = (n) => (n < 0 ? `(${n})` : `${n}`);
  const lletres = "abcdefghijklmnopqrst";
  const camps = [
    ...fraccions.map(([a, b], i) => ({ etiqueta: `${lletres[i]}) $\\dfrac{${a}}{${b}} =$`, resposta: a / b })),
    ...dividits.map(([a, b], i) => ({ etiqueta: `${lletres[i + 10]}) $${a < 0 ? par(a) : a} \\div ${par(b)} =$`, resposta: a / b })),
  ].map((c) => ({ tipus: "numero", ample: "5.5rem", ...c }));

  registrar({
    id: "divisio-enters",
    nom: B("Divisió de nombres enters", "División de números enteros"),
    descripcio: B(
      "La regla dels signes és la mateixa que en la multiplicació: signes iguals fan positiu, signes diferents donen negatiu. Una fracció és una divisió: $\\frac{8}{2} = 8 : 2$.",
      "La regla de los signos es la misma que en la multiplicación: signos iguales dan positivo, signos distintos dan negativo. Una fracción es una división: $\\frac{8}{2} = 8 : 2$."),
    exercicis: [{
      num: 1,
      enunciat: B("Calcula les següents divisions (quocients). Presta atenció al signe del resultat.",
                  "Calcula las siguientes divisiones (cocientes). Presta atención al signo del resultado."),
      camps,
      pistes: [
        B("Regla dels signes: <b>signes iguals → +</b>, <b>signes diferents → −</b>. Exemples: $(-6) : (-2) = 3$ i $(-6) : 2 = -3$.",
          "Regla de los signos: <b>signos iguales → +</b>, <b>signos distintos → −</b>. Ejemplos: $(-6) : (-2) = 3$ y $(-6) : 2 = -3$."),
        B("Primer decideix el signe i després divideix els nombres sense signe. Per exemple, $36 : (-6)$: signes diferents → negatiu, i $36 : 6 = 6$, per tant $-6$.",
          "Primero decide el signo y después divide los números sin signo. Por ejemplo, $36 : (-6)$: signos distintos → negativo, y $36 : 6 = 6$, por tanto $-6$."),
        B("Una fracció és una divisió: $\\frac{-9}{3}$ vol dir $(-9) : 3$.",
          "Una fracción es una división: $\\frac{-9}{3}$ significa $(-9) : 3$."),
        B("Si no et surten les taules, pensa-ho al revés: $36 : 6 = 6$ perquè $6 \\cdot 6 = 36$.",
          "Si no te salen las tablas, piénsalo al revés: $36 : 6 = 6$ porque $6 \\cdot 6 = 36$."),
      ],
    }],
  });
})();
