/* Pestanya «Suma de nombres enters» — ACI (sumes i restes d'enters).
   Font: Dept. de Matemàtiques, IES Bovalar (Castelló de la Plana). */
(function () {
  const B = (ca, es) => ({ ca, es });
  const llista = [
    "4-6", "7-1", "8-9", "10-20", "100-200", "-5+8", "-1+2", "-3-2", "-6-6", "-5+10", "7-13",
    "2-5+3", "-2-2+3", "-2-3-4", "5+4-1", "-3+5+2-4+1", "-7-2-1+12-2+10", "-5+12-5",
    "4+6-2-5+3-2", "10+10-2-7+2-15", "2+3-6+2+1", "7-8+9-8+1", "-7+7-6+6-5+5", "12+58+95-12-58-94",
    "5-(-2)", "-(-4)+(-6)-(-3)", "5-(-2)+4-2-8", "7+8-16-1", "1+2+3-3-2-1", "8-7+5-6", "2-(-3)",
    "5+2-9+1-6-2+4",
  ];
  const etiq = (i) => (i < 26 ? String.fromCharCode(97 + i) : "a" + String.fromCharCode(97 + i - 26));
  const camps = (ini, fi) => llista.slice(ini, fi).map((e, k) => ({
    etiqueta: `${etiq(ini + k)}) $${e} =$`, tipus: "numero", resposta: valor(e), ample: "5.5rem",
  }));

  const H1 = B("Una resta és una suma amb un enter negatiu: $4 - 6 = 4 + (-6)$.",
               "Una resta es una suma con un entero negativo: $4 - 6 = 4 + (-6)$.");
  const H2 = B("Si els signes són <b>diferents</b>, resta els valors sense signe (el gran menys el petit) i posa el signe del nombre més gran. Exemple: $-5 + 8 \\to 8 - 5 = 3$, i el 8 és positiu, per tant $+3$.",
               "Si los signos son <b>distintos</b>, resta los valores sin signo (el grande menos el pequeño) y pon el signo del número mayor. Ejemplo: $-5 + 8 \\to 8 - 5 = 3$, y el 8 es positivo, por tanto $+3$.");
  const H3 = B("Si els signes són <b>iguals</b>, suma els valors i conserva el signe: $-3 - 2 = -5$.",
               "Si los signos son <b>iguales</b>, suma los valores y conserva el signo: $-3 - 2 = -5$.");
  const H4 = B("Si hi ha més de dos nombres, ves d'esquerra a dreta, o junta els positius d'una banda i els negatius de l'altra: $2 - 5 + 3 = (2 + 3) - 5 = 0$.",
               "Si hay más de dos números, ve de izquierda a derecha, o junta los positivos por un lado y los negativos por otro: $2 - 5 + 3 = (2 + 3) - 5 = 0$.");
  const H5 = B("Treu els parèntesis: <b>menys davant d'un parèntesi negatiu</b> → es converteix en suma: $5 - (-2) = 5 + 2 = 7$. I $+(-6)$ és el mateix que $-6$.",
               "Quita los paréntesis: <b>menos delante de un paréntesis negativo</b> → se convierte en suma: $5 - (-2) = 5 + 2 = 7$. Y $+(-6)$ es lo mismo que $-6$.");

  const enun = B("Calcula les següents sumes i restes (una resta no és més que una suma amb un enter negatiu).",
                 "Calcula las siguientes sumas y restas (una resta no es más que una suma con un entero negativo).");
  registrar({
    id: "suma-enters",
    nom: B("Suma de nombres enters", "Suma de números enteros"),
    descripcio: B("Sumes i restes de nombres enters. Escriu el resultat amb el seu signe (p. ex. -2).",
                  "Sumas y restas de números enteros. Escribe el resultado con su signo (p. ej. -2)."),
    exercicis: [
      { num: "1 (a–k)", enunciat: enun, camps: camps(0, 11), pistes: [H1, H2, H3] },
      { num: "2 (l–x)", enunciat: enun, camps: camps(11, 24), pistes: [H1, H4, H2, H3] },
      { num: "3 (y–ff)", enunciat: enun, camps: camps(24, 32), pistes: [H5, H1, H4] },
    ],
  });
})();
