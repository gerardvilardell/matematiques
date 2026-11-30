registrar({
  id: "equacions",
  nom: { ca: "Equacions", es: "Ecuaciones" },
  descripcio: { ca: "Exemple de pestanya amb diferents tipus de resposta.", es: "Pestaña de ejemplo con distintos tipos de respuesta." },
  exercicis: [
    { enunciat: { ca: "Resol $2x+3=11$.", es: "Resuelve $2x+3=11$." }, resposta: 4, solucio: "$2x=8 \Rightarrow x=4$" },
    { enunciat: { ca: "Resol $x^2-5x+6=0$ (escriu les dues solucions separades per «;»).", es: "Resuelve $x^2-5x+6=0$ (escribe las dos soluciones separadas por «;»)." }, tipus: "conjunt", resposta: [2, 3],
      pista: { ca: "Busca dos nombres que sumin 5 i multipliquin 6.", es: "Busca dos números que sumen 5 y multipliquen 6." } },
    { enunciat: { ca: "Desenvolupa $(x+1)^2$.", es: "Desarrolla $(x+1)^2$." }, tipus: "expressio", resposta: "x^2+2x+1" },
    { enunciat: { ca: "Un rectangle fa 5 cm de base i 3 cm d'alçada. Calcula:", es: "Un rectángulo mide 5 cm de base y 3 cm de altura. Calcula:" }, camps: [
      { etiqueta: { ca: "Àrea =", es: "Área =" }, tipus: "numero", resposta: 15, unitat: "cm²" },
      { etiqueta: { ca: "Perímetre =", es: "Perímetro =" }, tipus: "numero", resposta: 16, unitat: "cm" },
    ] },
    { enunciat: { ca: "Com es diu el valor de $x$ que fa certa una equació?", es: "¿Cómo se llama el valor de $x$ que hace cierta una ecuación?" }, tipus: "text", resposta: ["solució", "solución", "arrel", "raíz"] },
  ],
});
