

import { PALAVRAS_RUINS } from "./palavrasRuins.js";

const botaoMostraPalavras = document.querySelector("#botao-palavrachave");

botaoMostraPalavras.addEventListener("click", mostraPalavrasChave);

function mostraPalavrasChave() {
    const texto = document.querySelector("#entrada-de-texto").value;
    const campoResultado = document.querySelector("#resultado-palavrachave");

    const palavrasChave = processaTexto(texto);

    campoResultado.textContent = palavrasChave.join(", ");
}

function processaTexto(texto) {
    let palavras = texto.toLowerCase().split(/\P{L}+/u);

    palavras = palavras.filter(palavra =>
        palavra.length > 2 && !PALAVRAS_RUINS.has(palavra)
    );

    const frequencias = contaFrequencias(palavras);

    return Object.keys(frequencias)
        .sort((p1, p2) => frequencias[p2] - frequencias[p1])
        .slice(0, 10);
}

function contaFrequencias(palavras) {
    const frequencias = {};

    for (let palavra of palavras) {
        frequencias[palavra] = (frequencias[palavra] || 0) + 1;
    }

    return frequencias;
}
