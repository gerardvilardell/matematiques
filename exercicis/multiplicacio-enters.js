/* Pestanya «Multiplicació de nombres enters» — ACI, objectiu 23.
   Font: Dept. de Matemàtiques, IES Bovalar (Castelló de la Plana). */
(function () {
  const B = (ca, es) => ({ ca, es });
  const f = (n) => (n < 0 ? `(${n})` : `${n}`);
  const llista = [
    [5, -3], [-4, -2], [-3, 4], [-1, -1], [5, -2], [3, 2], [-10, -8], [8, -2],
    [-7, 6], [-5, -5], [-2, 9], [6, -9], [-3, -2, 5], [6, -7, 2], [-2, -3, -4],
  ];
  const lletres = "abcdefghijklmnopqrstuvwxyz";
  registrar({
    id: "multiplicacio-enters",
    nom: B("Multiplicació de nombres enters", "Multiplicación de números enteros"),
    descripcio: B(
      "Regla dels signes: signes iguals → resultat positiu; signes diferents → resultat negatiu. Presta atenció al signe del resultat.",
      "Regla de los signos: signos iguales → resultado positivo; signos distintos → resultado negativo. Presta atención al signo del resultado."),
    exercicis: [{
      num: 1,
      enunciat: B("Calcula les següents multiplicacions (productes).", "Calcula las siguientes multiplicaciones (productos)."),
      camps: llista.map((fs, i) => ({
        etiqueta: `${lletres[i]}) $${fs.map(f).join(" \\cdot ")} =$`,
        tipus: "numero", resposta: fs.reduce((x, y) => x * y, 1), ample: "5.5rem",
      })),
      pistes: [
        B("Regla dels signes: <b>signes iguals → +</b>, <b>signes diferents → −</b>. Exemples: $(-3)\\cdot(-2) = 6$ i $(-3)\\cdot 2 = -6$.",
          "Regla de los signos: <b>signos iguales → +</b>, <b>signos distintos → −</b>. Ejemplos: $(-3)\\cdot(-2) = 6$ y $(-3)\\cdot 2 = -6$."),
        B("Primer decideix el signe del resultat i després multiplica els nombres sense signe. Per exemple, $(-3)\\cdot 4$: signes diferents → negatiu, i $3\\cdot 4 = 12$, per tant $-12$.",
          "Primero decide el signo del resultado y después multiplica los números sin signo. Por ejemplo, $(-3)\\cdot 4$: signos distintos → negativo, y $3\\cdot 4 = 12$, por tanto $-12$."),
        B("Si hi ha tres factors, multiplica de dos en dos: $(-2)\\cdot(-3)\\cdot(-4) = 6\\cdot(-4) = -24$.",
          "Si hay tres factores, multiplica de dos en dos: $(-2)\\cdot(-3)\\cdot(-4) = 6\\cdot(-4) = -24$."),
        B("Truc: si hi ha un nombre <b>parell</b> de factors negatius el resultat és positiu; si n'hi ha un nombre <b>senar</b>, és negatiu.",
          "Truco: si hay un número <b>par</b> de factores negativos el resultado es positivo; si hay un número <b>impar</b>, es negativo."),
      ],
    }],
  });
})();
