registrar({
  id: "fraccions",
  nom: { ca: "Fraccions", es: "Fracciones" },
  descripcio: { ca: "Exemple de pestanya. Pots escriure fraccions (3/4) o decimals (0,75).", es: "Pestaña de ejemplo. Puedes escribir fracciones (3/4) o decimales (0,75)." },
  exercicis: [
    { enunciat: { ca: "Calcula $\frac{1}{2}+\frac{1}{3}$.", es: "Calcula $\frac{1}{2}+\frac{1}{3}$." }, resposta: "5/6",
      pistes: [{ ca: "Redueix a denominador comú: 6.", es: "Reduce a denominador común: 6." }, { ca: "$\frac{3}{6}+\frac{2}{6}$", es: "$\frac{3}{6}+\frac{2}{6}$" }],
      solucio: "$\frac{3}{6}+\frac{2}{6}=\frac{5}{6}$" },
    { enunciat: { ca: "Calcula $\frac{3}{4}\cdot\frac{2}{9}$ (resposta simplificada o decimal).", es: "Calcula $\frac{3}{4}\cdot\frac{2}{9}$ (respuesta simplificada o decimal)." }, resposta: "1/6", solucio: "$\frac{6}{36}=\frac{1}{6}$" },
    { enunciat: { ca: "Quin és el valor decimal de $\frac{7}{8}$?", es: "¿Cuál es el valor decimal de $\frac{7}{8}$?" }, resposta: 0.875 },
    { enunciat: { ca: "Quina d'aquestes fraccions és la més gran?", es: "¿Cuál de estas fracciones es la mayor?" }, tipus: "opcions", opcions: ["$\frac{2}{3}$", "$\frac{3}{5}$", "$\frac{5}{8}$"], resposta: 0 },
  ],
});
