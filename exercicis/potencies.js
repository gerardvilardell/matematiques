/* Pestanya «Potències» / «Potencias» — adaptació curricular (ACI), objectiu 6.
   Font: Dept. de Matemàtiques, IES Bovalar (Castelló de la Plana).
   Tots els textos són {ca, es}. */
(function () {
  const B = (ca, es) => ({ ca, es });
  const pot = (a, n) => `$${a}^{${n}}$`;
  const prod = (a, n) => Array(n).fill(a).join(" \\cdot ");
  const AVIS = B(
    "Recorda: $a^n$ vol dir multiplicar $a$ per ella mateixa $n$ vegades.",
    "Recuerda: $a^n$ significa multiplicar $a$ por sí misma $n$ veces."
  );

  // Pistes pas a pas per calcular a^n
  function pistesCalc(a, n) {
    const p = [B(
      `${AVIS.ca} Aquí la base és $${a}$ i l'exponent és $${n}$.`,
      `${AVIS.es} Aquí la base es $${a}$ y el exponente es $${n}$.`
    )];
    if (n === 0) return [...p, B("Tot nombre (diferent de 0) elevat a 0 val 1.", "Todo número (distinto de 0) elevado a 0 vale 1.")];
    if (n === 1) return [...p, B("Un nombre elevat a 1 és el mateix nombre.", "Un número elevado a 1 es el mismo número.")];
    p.push(B(
      `Escriu-ho com a producte: $${a}^{${n}} = ${prod(a, n)}$.`,
      `Escríbelo como producto: $${a}^{${n}} = ${prod(a, n)}$.`
    ));
    let acum = a;
    for (let i = 2; i <= n; i++) {
      const t = `$${acum} \\cdot ${a} = ${acum * a}$`;
      p.push(B(`Multiplica pas a pas: ${t}.`, `Multiplica paso a paso: ${t}.`));
      acum *= a;
    }
    return p;
  }

  const pistesGrup = [
    AVIS,
    B("Escriu cada potència com a producte. Per exemple: $4^3 = 4 \\cdot 4 \\cdot 4$.",
      "Escribe cada potencia como producto. Por ejemplo: $4^3 = 4 \\cdot 4 \\cdot 4$."),
    B("Multiplica de dos en dos: $4 \\cdot 4 = 16$ i després $16 \\cdot 4 = 64$. Per tant $4^3 = 64$.",
      "Multiplica de dos en dos: $4 \\cdot 4 = 16$ y después $16 \\cdot 4 = 64$. Por tanto $4^3 = 64$."),
    B("Casos especials: qualsevol nombre elevat a 1 és ell mateix, i elevat a 0 val 1.",
      "Casos especiales: cualquier número elevado a 1 es él mismo, y elevado a 0 vale 1."),
  ];

  const ex = [];

  /* 1–4. Taules */
  function taula(num, enunciat, items, pistes) {
    ex.push({
      num, enunciat,
      camps: items.map(([a, n]) => ({ etiqueta: pot(a, n) + " =", tipus: "numero", resposta: Math.pow(a, n), ample: "5.5rem" })),
      pistes,
    });
  }
  const exps = (a, nMax) => Array.from({ length: nMax + 1 }, (_, n) => [a, n]);
  taula(1, B("Completa la taula de les potències de base 2.", "Completa la tabla de las potencias de base 2."), exps(2, 7), [
    AVIS,
    B("$2^0 = 1$ i $2^1 = 2$.", "$2^0 = 1$ y $2^1 = 2$."),
    B("Cada resultat és el doble de l'anterior: $2^2 = 2 \\cdot 2 = 4$, $2^3 = 4 \\cdot 2 = 8$…",
      "Cada resultado es el doble del anterior: $2^2 = 2 \\cdot 2 = 4$, $2^3 = 4 \\cdot 2 = 8$…"),
  ]);
  taula(2, B("Completa la taula de les potències de base 3.", "Completa la tabla de las potencias de base 3."), exps(3, 7), [
    AVIS,
    B("$3^0 = 1$ i $3^1 = 3$.", "$3^0 = 1$ y $3^1 = 3$."),
    B("Cada resultat és el triple de l'anterior: $3^2 = 3 \\cdot 3 = 9$, $3^3 = 9 \\cdot 3 = 27$…",
      "Cada resultado es el triple del anterior: $3^2 = 3 \\cdot 3 = 9$, $3^3 = 9 \\cdot 3 = 27$…"),
  ]);
  taula(3, B("Completa la taula dels primers «quadrats» (base elevada a 2).", "Completa la tabla de los primeros «cuadrados» (base elevada a 2)."),
    Array.from({ length: 11 }, (_, b) => [b, 2]), [
      B("Elevar al quadrat és multiplicar el nombre per ell mateix: $b^2 = b \\cdot b$.",
        "Elevar al cuadrado es multiplicar el número por sí mismo: $b^2 = b \\cdot b$."),
      B("Per exemple: $5^2 = 5 \\cdot 5 = 25$.", "Por ejemplo: $5^2 = 5 \\cdot 5 = 25$."),
    ]);
  taula(4, B("Completa la taula dels primers «cubs» (base elevada a 3).", "Completa la tabla de los primeros «cubos» (base elevada a 3)."),
    Array.from({ length: 8 }, (_, b) => [b, 3]), [
      B("Elevar al cub és multiplicar el nombre per ell mateix tres vegades: $b^3 = b \\cdot b \\cdot b$.",
        "Elevar al cubo es multiplicar el número por sí mismo tres veces: $b^3 = b \\cdot b \\cdot b$."),
      B("Per exemple: $3^3 = 3 \\cdot 3 \\cdot 3 = 9 \\cdot 3 = 27$.", "Por ejemplo: $3^3 = 3 \\cdot 3 \\cdot 3 = 9 \\cdot 3 = 27$."),
    ]);

  /* 5. Calcula i digues la base i l'exponent */
  [[6, 2, "a"], [7, 3, "b"], [4, 4, "c"], [9, 3, "d"], [3, 4, "e"], [8, 2, "f"], [10, 2, "g"], [4, 3, "h"]].forEach(([a, n, l]) => {
    ex.push({
      num: "5" + l,
      enunciat: B(`Calcula ${pot(a, n)} i digues quina és la base i quin és l'exponent.`,
                  `Calcula ${pot(a, n)} y di cuál es la base y cuál es el exponente.`),
      camps: [
        { etiqueta: B("Base:", "Base:"), tipus: "numero", resposta: a, ample: "4.5rem" },
        { etiqueta: B("Exponent:", "Exponente:"), tipus: "numero", resposta: n, ample: "4.5rem" },
        { etiqueta: `${pot(a, n)} =`, tipus: "numero", resposta: Math.pow(a, n), ample: "6rem" },
      ],
      pistes: [
        B("En $a^n$, la <b>base</b> $a$ és el nombre gran (el que es repeteix) i l'<b>exponent</b> $n$ és el nombre petit de dalt (les vegades que es repeteix).",
          "En $a^n$, la <b>base</b> $a$ es el número grande (el que se repite) y el <b>exponente</b> $n$ es el número pequeño de arriba (las veces que se repite)."),
        ...pistesCalc(a, n).slice(1),
      ],
    });
  });

  /* 6. Escriu en forma de potència */
  [[5, 6, "a"], [6, 3, "b"], [7, 4, "c"], [8, 2, "d"], [9, 8, "e"], [4, 4, "f"], [3, 5, "g"]].forEach(([a, n, l]) => {
    ex.push({
      num: "6" + l,
      enunciat: B(`Escriu en forma de potència: $${prod(a, n)}$`, `Escribe en forma de potencia: $${prod(a, n)}$`),
      camps: [{ etiqueta: "=", tipus: "text", resposta: [`${a}^${n}`, `(${a})^${n}`], pista_camp: B("p. ex. 3^4", "p. ej. 3^4"), ample: "8rem" }],
      pistes: [
        B("Escriu la potència amb el símbol ^ . Per exemple, $2 \\cdot 2 \\cdot 2$ s'escriu <b>2^3</b>.",
          "Escribe la potencia con el símbolo ^ . Por ejemplo, $2 \\cdot 2 \\cdot 2$ se escribe <b>2^3</b>."),
        B(`Compta quantes vegades apareix el nombre $${a}$ (aquest és l'exponent): ${n} vegades.`,
          `Cuenta cuántas veces aparece el número $${a}$ (ese es el exponente): ${n} veces.`),
        B(`La base és $${a}$ i l'exponent és $${n}$: <b>${a}^${n}</b>.`,
          `La base es $${a}$ y el exponente es $${n}$: <b>${a}^${n}</b>.`),
      ],
    });
  });

  /* 7. Expressa, si es pot, en forma de potència */
  const p7 = (l, a, n) => ({
    num: "7" + l,
    enunciat: B(`Expressa en forma de potència i digues quina és la base i l'exponent: $${prod(a, n)}$`,
                `Expresa en forma de potencia y di cuál es la base y el exponente: $${prod(a, n)}$`),
    camps: [
      { etiqueta: B("Potència:", "Potencia:"), tipus: "text", resposta: [`${a}^${n}`], pista_camp: B("p. ex. 3^4", "p. ej. 3^4"), ample: "7rem" },
      { etiqueta: B("Base:", "Base:"), tipus: "numero", resposta: a, ample: "4.5rem" },
      { etiqueta: B("Exponent:", "Exponente:"), tipus: "numero", resposta: n, ample: "4.5rem" },
    ],
    pistes: [
      B("Mira si tots els factors són iguals. Si ho són, es pot escriure com a potència.",
        "Mira si todos los factores son iguales. Si lo son, se puede escribir como potencia."),
      B(`El factor que es repeteix és $${a}$ (la base) i apareix ${n} vegades (l'exponent).`,
        `El factor que se repite es $${a}$ (la base) y aparece ${n} veces (el exponente).`),
      B(`Resposta: <b>${a}^${n}</b>.`, `Respuesta: <b>${a}^${n}</b>.`),
    ],
  });
  ex.push(p7("a", 6, 4), p7("b", 5, 3), p7("c", 2, 6));
  ex.push(p7("d", 23, 4));
  ex.push(p7("e", 7, 3));
  ex.push({
    num: "7f",
    enunciat: B("Es pot expressar en forma de potència $4 \\cdot 4 \\cdot 3$? Escriu «sí» o «no».",
                "¿Se puede expresar en forma de potencia $4 \\cdot 4 \\cdot 3$? Escribe «sí» o «no»."),
    camps: [{ tipus: "text", resposta: ["no"], ample: "5rem" }],
    pistes: [
      B("Per ser una potència, tots els factors han de ser iguals.", "Para ser una potencia, todos los factores deben ser iguales."),
      B("Aquí hi ha un 3 entre els 4: els factors no són tots iguals.", "Aquí hay un 3 entre los 4: los factores no son todos iguales."),
    ],
  });
  ex.push({
    num: "7g",
    enunciat: B("Es pot expressar en forma de potència $4 \\cdot 4 \\cdot 4 \\cdot 4 \\cdot 4 \\cdot 1$? Si no, escriu «no»; si sí, escriu la potència.",
                "¿Se puede expresar en forma de potencia $4 \\cdot 4 \\cdot 4 \\cdot 4 \\cdot 4 \\cdot 1$? Si no, escribe «no»; si sí, escribe la potencia."),
    camps: [{ tipus: "text", resposta: ["no", "4^5", "4^5*1", "(4^5)*1"], ample: "7rem" }],
    pistes: [
      B("Compta els factors iguals a 4.", "Cuenta los factores iguales a 4."),
      B("Hi ha 5 quatres, i després un 1 que no canvia el resultat: $4^5 \\cdot 1$.",
        "Hay 5 cuatros, y después un 1 que no cambia el resultado: $4^5 \\cdot 1$."),
    ],
  });
  ex.push(p7("h", 8, 7), p7("i", 10, 4));

  /* 8. Escriu en forma de producte i calcula */
  const llista8 = [[4, 2], [5, 3], [6, 4], [3, 6], [7, 2], [9, 3], [2, 5], [1, 7], [10, 2], [11, 2], [6, 3], [2, 7], [4, 5], [3, 6], [1, 9], [10, 4], [10, 8], [8, 3]];
  for (let g = 0; g < llista8.length; g += 6) {
    const grup = llista8.slice(g, g + 6);
    ex.push({
      num: "8." + (g / 6 + 1),
      enunciat: B(
        "Escriu en forma de producte i calcula el seu valor. Exemple: $8^3 = 8 \\cdot 8 \\cdot 8 = 512$. (Escriu el producte amb * o ·, p. ex. 8*8*8.)",
        "Escribe en forma de producto y calcula su valor. Ejemplo: $8^3 = 8 \\cdot 8 \\cdot 8 = 512$. (Escribe el producto con * o ·, p. ej. 8*8*8.)"),
      camps: grup.flatMap(([a, n]) => [
        { etiqueta: `${pot(a, n)} =`, tipus: "producte", resposta: [a, n], pista_camp: B("producte", "producto"), ample: "9rem" },
        { etiqueta: "=", tipus: "numero", resposta: Math.pow(a, n), pista_camp: B("resultat", "resultado"), ample: "6.5rem" },
      ]),
      pistes: [
        AVIS,
        B("El producte té tants factors com indica l'exponent. Per exemple, $4^2 = 4 \\cdot 4$ (2 factors).",
          "El producto tiene tantos factores como indica el exponente. Por ejemplo, $4^2 = 4 \\cdot 4$ (2 factores)."),
        B("Per calcular-ho, multiplica de dos en dos: $4 \\cdot 4 \\cdot 4 = 16 \\cdot 4 = 64$.",
          "Para calcularlo, multiplica de dos en dos: $4 \\cdot 4 \\cdot 4 = 16 \\cdot 4 = 64$."),
      ],
    });
  }

  /* 9. Calcula */
  const llista9 = [[4, 5], [6, 3], [7, 2], [8, 2], [3, 2], [4, 2], [5, 2], [6, 2], [8, 3], [7, 3], [9, 2], [4, 4]];
  ex.push({
    num: 9,
    enunciat: B("Calcula.", "Calcula."),
    camps: llista9.map(([a, n]) => ({ etiqueta: `${pot(a, n)} =`, tipus: "numero", resposta: Math.pow(a, n), ample: "6rem" })),
    pistes: pistesGrup,
  });

  /* 10. Escriu com a potència */
  const p10 = (l, enunciat, resp, pistes) => ex.push({
    num: "10" + l,
    enunciat: B(`Escriu com a potència: ${enunciat}`, `Escribe como potencia: ${enunciat}`),
    camps: [{ etiqueta: "=", tipus: "text", resposta: resp, pista_camp: B("p. ex. (-3)^4", "p. ej. (-3)^4"), ample: "9rem" }],
    pistes,
  });
  p10("a", "$(-7)(-7)(-7)(-7)(-7)(-7)(-7)(-7)(-7)$", ["(-7)^9"], [
    B("El factor que es repeteix és $-7$. Quan la base és negativa, s'escriu entre parèntesis.",
      "El factor que se repite es $-7$. Cuando la base es negativa, se escribe entre paréntesis."),
    B("Compta'ls: hi ha 9 factors. Resposta: <b>(-7)^9</b>.", "Cuéntalos: hay 9 factores. Respuesta: <b>(-7)^9</b>."),
  ]);
  p10("b", "$(-1)(-1)(-1)(-1)(-1)$", ["(-1)^5"], [
    B("El factor que es repeteix és $-1$ (base negativa → entre parèntesis).", "El factor que se repite es $-1$ (base negativa → entre paréntesis)."),
    B("Hi ha 5 factors. Resposta: <b>(-1)^5</b>.", "Hay 5 factores. Respuesta: <b>(-1)^5</b>."),
  ]);
  p10("c", "$\\frac{2}{3}\\cdot\\frac{2}{3}\\cdot\\frac{2}{3}\\cdot\\frac{2}{3}\\cdot\\frac{2}{3}\\cdot\\frac{2}{3}\\cdot\\frac{2}{3}\\cdot\\frac{2}{3}$", ["(2/3)^8"], [
    B("La base és la fracció $\\frac{2}{3}$, que s'escriu entre parèntesis: (2/3).", "La base es la fracción $\\frac{2}{3}$, que se escribe entre paréntesis: (2/3)."),
    B("Hi ha 8 factors. Resposta: <b>(2/3)^8</b>.", "Hay 8 factores. Respuesta: <b>(2/3)^8</b>."),
  ]);
  p10("d", "$\\frac{5}{4 \\cdot 4 \\cdot 4 \\cdot 4 \\cdot 4 \\cdot 4 \\cdot 4 \\cdot 4}$", ["5/4^8", "5/(4^8)"], [
    B("El numerador és 5 i no canvia. Mira el denominador: $4 \\cdot 4 \\cdots 4$.", "El numerador es 5 y no cambia. Mira el denominador: $4 \\cdot 4 \\cdots 4$."),
    B("Al denominador hi ha 8 quatres: $4^8$. Resposta: <b>5/4^8</b>.", "En el denominador hay 8 cuatros: $4^8$. Respuesta: <b>5/4^8</b>."),
  ]);
  p10("e", "$(4+x)(4+x)(4+x)$", ["(4+x)^3", "(x+4)^3"], [
    B("El factor que es repeteix és el parèntesi $(4+x)$: aquesta és la base.", "El factor que se repite es el paréntesis $(4+x)$: esa es la base."),
    B("Hi ha 3 factors. Resposta: <b>(4+x)^3</b>.", "Hay 3 factores. Respuesta: <b>(4+x)^3</b>."),
  ]);

  /* 11. Calcula mentalment */
  ex.push({
    num: 11,
    enunciat: B("Calcula mentalment aquestes potències i realitza les operacions.", "Calcula mentalmente estas potencias y realiza las operaciones."),
    camps: [
      { etiqueta: "$23^{1} =$", resposta: 23 }, { etiqueta: "$(-5)^{0} =$", resposta: 1 },
      { etiqueta: "$(-27)^{1} =$", resposta: -27 }, { etiqueta: "$43^{0} =$", resposta: 1 },
      { etiqueta: "$1^{26} =$", resposta: 1 }, { etiqueta: "$0^{65} =$", resposta: 0 },
      { etiqueta: "$32^{1} =$", resposta: 32 }, { etiqueta: "$17^{0} + 85^{1} =$", resposta: 86 },
      { etiqueta: "$14^{1} - 22^{0} =$", resposta: 13 }, { etiqueta: "$4^{0} - 0^{4} =$", resposta: 1 },
    ].map((c) => ({ tipus: "numero", ample: "6rem", ...c })),
    pistes: [
      B("Exponent 1: qualsevol nombre elevat a 1 és ell mateix. Per exemple, $9^1 = 9$.", "Exponente 1: cualquier número elevado a 1 es él mismo. Por ejemplo, $9^1 = 9$."),
      B("Exponent 0: qualsevol nombre (diferent de 0) elevat a 0 val 1. Per exemple, $9^0 = 1$.", "Exponente 0: cualquier número (distinto de 0) elevado a 0 vale 1. Por ejemplo, $9^0 = 1$."),
      B("Base 1 o base 0: $1^n = 1$ sempre, i $0^n = 0$ (si $n$ no és 0).", "Base 1 o base 0: $1^n = 1$ siempre, y $0^n = 0$ (si $n$ no es 0)."),
      B("En les operacions, calcula primer cada potència i després suma o resta. Per exemple, $17^0 + 85^1 = 1 + 85$.", "En las operaciones, calcula primero cada potencia y después suma o resta. Por ejemplo, $17^0 + 85^1 = 1 + 85$."),
    ],
  });

  registrar({
    id: "potencies",
    nom: B("Potències", "Potencias"),
    descripcio: B(
      "Entendre la potència com a producte de factors iguals: $a^n = a \\cdot a \\cdots a$ ($n$ vegades). Pots escriure l'exponent amb ^ (p. ex. 2^3). Si et tranques, prem «Pista».",
      "Entender la potencia como producto de factores iguales: $a^n = a \\cdot a \\cdots a$ ($n$ veces). Puedes escribir el exponente con ^ (p. ej. 2^3). Si te atascas, pulsa «Pista»."),
    exercicis: ex,
  });
})();
