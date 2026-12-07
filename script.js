
import { PALAVRAS_RUINS } from "./palavrasRuins.js";

const botaoMostraPalavras = document.querySelector("#botao-palavrachave");

botaoMostraPalavras.addEventListener("click", mostraPalavrasChave);

function mostraPalavrasChave() {
    const texto = document.querySelector("#entrada-de-texto").value;
    const campoResultado = document.querySelector("#resultado-palavrachave");

    if (!texto.trim()) {
        campoResultado.textContent = "Digite ou cole as respostas da planilha.";
        return;
    }

    const palavrasChave = processaTexto(texto);

    campoResultado.textContent = palavrasChave.length
        ? palavrasChave.join(", ")
        : "Nenhuma palavra-chave encontrada.";
}

function processaTexto(texto) {
    const palavras = texto
        .toLowerCase()
        .normalize("NFC")
        .split(/[^\p{L}]+/u)
        .filter(palavra =>
            palavra.length > 2 && !PALAVRAS_RUINS.has(palavra)
        );

    const frequencias = contaFrequencias(palavras);

    return Object.keys(frequencias)
        .sort((a, b) => frequencias[b] - frequencias[a])
        .slice(0, 10);
}

function contaFrequencias(palavras) {
    const frequencias = {};

    for (const palavra of palavras) {
        frequencias[palavra] = (frequencias[palavra] || 0) + 1;
    }

    return frequencias;
}
