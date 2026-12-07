
const botaoMostraPalavras = document.querySelector("#botao-palavrachave");

botaoMostraPalavras.addEventListener("click", mostraPalavrasChave);

function mostraPalavrasChave() {
  const texto = `
    Depende muito do contexto, mas meu objetivo é atuar como programadora.
    É uma área que une três coisas importantes para mim: boa remuneração,
    flexibilidade de horários e a realização de trabalhar com o que eu amo.

    Médica, salvar pessoas.

    Gostaria de ser advogada, porque gosto de defender os direitos das pessoas,
    buscar justiça e ajudar quem precisa.

    Gostaria de ser professora, porque gosto de ensinar, ajudar as pessoas
    e compartilhar conhecimentos.
  `;

  const campoResultado = document.querySelector("#resultado-palavrachave");

  const palavrasChave = processaTexto(texto);

  campoResultado.textContent = palavrasChave.join(", ");
}

function processaTexto(texto) {
  let palavras = texto.split(/\P{L}+/u);

  for (let i in palavras) {
    palavras[i] = palavras[i].toLowerCase();
  }

  palavras = tiraPalavrasRuins(palavras);

  const frequencias = contaFrequencias(palavras);

  let ordenadas = Object.keys(frequencias).sort(ordenaPalavra);

  function ordenaPalavra(p1, p2) {
    return frequencias[p2] - frequencias[p1];
  }

  return ordenadas.slice(0, 10);
}

function contaFrequencias(palavras) {
  let frequencias = {};

  for (let i of palavras) {
    frequencias[i] = 0;

    for (let j of palavras) {
      if (i == j) {
        frequencias[i]++;
      }
    }
  }

  return frequencias;
}

function tiraPalavrasRuins(palavras) {
  const PALAVRAS_RUINS = new Set([
    "para", "uma", "nós", "que", "como", "porque",
    "meu", "minha", "com", "das", "dos", "ser",
    "e", "é", "mas", "mim", "muito"
  ]);

  const palavrasBoas = [];

  for (let palavra of palavras) {
    if (!PALAVRAS_RUINS.has(palavra) && palavra.length > 2) {
      palavrasBoas.push(palavra);
    }
  }

  return palavrasBoas;
}


