registrar({
  id: "fraccions",
  nom: "Fraccions",
  descripcio: "Exemple de pestanya. Pots escriure fraccions (3/4) o decimals (0,75).",
  exercicis: [
    { enunciat: "Calcula $\\frac{1}{2}+\\frac{1}{3}$.", resposta: "5/6", pista: "Redueix a denominador comú: 6.", solucio: "$\\frac{3}{6}+\\frac{2}{6}=\\frac{5}{6}$" },
    { enunciat: "Calcula $\\frac{3}{4}\\cdot\\frac{2}{9}$ (resposta simplificada o decimal).", resposta: "1/6", solucio: "$\\frac{6}{36}=\\frac{1}{6}$" },
    { enunciat: "Quin és el valor decimal de $\\frac{7}{8}$?", resposta: 0.875 },
    { enunciat: "Quina d'aquestes fraccions és la més gran?", tipus: "opcions", opcions: ["$\\frac{2}{3}$", "$\\frac{3}{5}$", "$\\frac{5}{8}$"], resposta: 0 },
  ],
});
