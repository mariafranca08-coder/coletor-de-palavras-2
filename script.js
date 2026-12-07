
const PALAVRAS_RUINS = new Set([
    "para", "uma", "nós", "que", "como", "porque",
    "meu", "minha", "com", "das", "dos", "ser",
    "mas", "mim", "muito", "gosto", "e", "é",
    "de", "do", "da", "a", "o", "os", "as",
    "um", "em", "no", "na", "por", "quem",
    "precisa", "mais"
]);

const botao = document.querySelector("#botao-palavrachave");

botao.addEventListener("click", function() {

    const texto = document.querySelector("#entrada-de-texto").value;

    const resultado = document.querySelector("#resultado-palavrachave");

    const palavras = texto
        .toLowerCase()
        .match(/\p{L}+/gu) || [];

    const frequencias = {};

    for (const palavra of palavras) {

        if (palavra.length > 2 && !PALAVRAS_RUINS.has(palavra)) {

            frequencias[palavra] = (frequencias[palavra] || 0) + 1;

        }
    }

    const palavrasOrdenadas = Object.keys(frequencias)
        .sort((a, b) =>
            frequencias[b] - frequencias[a] ||
            a.localeCompare(b, "pt-BR")
        );

    resultado.textContent = palavrasOrdenadas.slice(0, 10).join(", ");

});

