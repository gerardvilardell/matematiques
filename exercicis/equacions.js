registrar({
  id: "equacions",
  nom: "Equacions",
  descripcio: "Exemple de pestanya amb diferents tipus de resposta.",
  exercicis: [
    { enunciat: "Resol $2x+3=11$.", resposta: 4, solucio: "$2x=8 \\Rightarrow x=4$" },
    { enunciat: "Resol $x^2-5x+6=0$ (escriu les dues solucions separades per «;»).", tipus: "conjunt", resposta: [2, 3], pista: "Busca dos nombres que sumin 5 i multipliquin 6." },
    { enunciat: "Desenvolupa $(x+1)^2$.", tipus: "expressio", resposta: "x^2+2x+1" },
    { enunciat: "Un rectangle fa 5 cm de base i 3 cm d'alçada. Calcula:", camps: [
      { etiqueta: "Àrea =", tipus: "numero", resposta: 15, unitat: "cm²" },
      { etiqueta: "Perímetre =", tipus: "numero", resposta: 16, unitat: "cm" },
    ] },
    { enunciat: "Com es diu el valor de $x$ que fa certa una equació?", tipus: "text", resposta: ["solució", "solucio", "arrel"] },
  ],
});
