/* Pestanya «Operacions combinades amb nombres enters» — ACI, objectiu 25.
   Font: Dept. de Matemàtiques, IES Bovalar (Castelló de la Plana). */
(function () {
  const B = (ca, es) => ({ ca, es });
  const ORDRE = B(
    "Ordre de les operacions: 1r els <b>parèntesis</b>, 2n les <b>multiplicacions i divisions</b>, 3r les <b>sumes i restes</b>.",
    "Orden de las operaciones: 1.º los <b>paréntesis</b>, 2.º las <b>multiplicaciones y divisiones</b>, 3.º las <b>sumas y restas</b>.");
  const PAS = {
    par: B("Primer, el parèntesi:", "Primero, el paréntesis:"),
    md: B("Després, la multiplicació o divisió:", "Después, la multiplicación o división:"),
    sr: B("Finalment, la suma o resta:", "Finalmente, la suma o resta:"),
  };
  // [expressió, resultat, [[tipus, càlcul], ...]]
  const llista = [
    ["6 \\cdot (5 + 1)", 36, [["par", "6 \\cdot (5+1) = 6 \\cdot 6"], ["md", "6 \\cdot 6 = 36"]]],
    ["4 \\cdot 5 - 3", 17, [["md", "4 \\cdot 5 = 20 \\Rightarrow 20 - 3"], ["sr", "20 - 3 = 17"]]],
    ["18 - 4 \\cdot 4", 2, [["md", "4 \\cdot 4 = 16 \\Rightarrow 18 - 16"], ["sr", "18 - 16 = 2"]]],
    ["6 + 1 \\cdot 3", 9, [["md", "1 \\cdot 3 = 3 \\Rightarrow 6 + 3"], ["sr", "6 + 3 = 9"]]],
    ["-7 - 3 \\cdot 4", -19, [["md", "3 \\cdot 4 = 12 \\Rightarrow -7 - 12"], ["sr", "-7 - 12 = -19"]]],
    ["(6 - 2) : 2", 2, [["par", "6 - 2 = 4 \\Rightarrow 4 : 2"], ["md", "4 : 2 = 2"]]],
    ["(-8) : 2 - 6", -10, [["md", "(-8) : 2 = -4 \\Rightarrow -4 - 6"], ["sr", "-4 - 6 = -10"]]],
    ["14 - 10 : (-2)", 19, [["md", "10 : (-2) = -5 \\Rightarrow 14 - (-5) = 14 + 5"], ["sr", "14 + 5 = 19"]]],
    ["(4 - 1) \\cdot (9 - 3)", 18, [["par", "4 - 1 = 3 \\quad 9 - 3 = 6 \\Rightarrow 3 \\cdot 6"], ["md", "3 \\cdot 6 = 18"]]],
    ["(2 - 6) : (-1 - 1)", 2, [["par", "2 - 6 = -4 \\quad -1 - 1 = -2 \\Rightarrow (-4) : (-2)"], ["md", "(-4) : (-2) = 2"]]],
    ["7 + 25 : (-5)", 2, [["md", "25 : (-5) = -5 \\Rightarrow 7 + (-5)"], ["sr", "7 - 5 = 2"]]],
    ["(-12) : (7 - 3)", -3, [["par", "7 - 3 = 4 \\Rightarrow (-12) : 4"], ["md", "(-12) : 4 = -3"]]],
    ["7 \\cdot 4 - 10", 18, [["md", "7 \\cdot 4 = 28 \\Rightarrow 28 - 10"], ["sr", "28 - 10 = 18"]]],
    ["15 : 3 - 8", -3, [["md", "15 : 3 = 5 \\Rightarrow 5 - 8"], ["sr", "5 - 8 = -3"]]],
    ["3 + 5 \\cdot 2", 13, [["md", "5 \\cdot 2 = 10 \\Rightarrow 3 + 10"], ["sr", "3 + 10 = 13"]]],
    ["4 - 6 \\cdot 4", -20, [["md", "6 \\cdot 4 = 24 \\Rightarrow 4 - 24"], ["sr", "4 - 24 = -20"]]],
    ["8 - 4 : 2", 6, [["md", "4 : 2 = 2 \\Rightarrow 8 - 2"], ["sr", "8 - 2 = 6"]]],
    ["8 + 8 : 2", 12, [["md", "8 : 2 = 4 \\Rightarrow 8 + 4"], ["sr", "8 + 4 = 12"]]],
  ];
  registrar({
    id: "combinades-enters",
    nom: B("Operacions combinades amb nombres enters", "Operaciones combinadas con números enteros"),
    descripcio: B(
      "Segueix l'ordre: primer els parèntesis, després les multiplicacions i divisions, i al final les sumes i restes. Exemple: $4 \\cdot (2 - 10) = 4 \\cdot (-8) = -32$.",
      "Sigue el orden: primero los paréntesis, después las multiplicaciones y divisiones, y al final las sumas y restas. Ejemplo: $4 \\cdot (2 - 10) = 4 \\cdot (-8) = -32$."),
    exercicis: llista.map(([expr, res, pasos], i) => ({
      num: i + 1,
      enunciat: B(`Calcula: $${expr}$`, `Calcula: $${expr}$`),
      camps: [{ etiqueta: "=", tipus: "numero", resposta: res, ample: "6rem" }],
      pistes: [
        ORDRE,
        ...pasos.map(([t, calc]) => B(`${PAS[t].ca} $${calc}$`, `${PAS[t].es} $${calc}$`)),
      ],
    })),
  });
})();
