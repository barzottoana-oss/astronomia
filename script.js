const facts = [
  "Uma colher de chá de uma estrela de nêutrons pesaria cerca de 6 bilhões de toneladas na Terra.",
  "Existe uma nuvem gigante de álcool no espaço, na constelação de Aquila, contendo bilhões de litros da substância.",
  "O maior vulcão conhecido no Sistema Solar é o Monte Olimpo, em Marte, com cerca de 22 km de altura (3 vezes o Everest).",
  "O Sol representa cerca de 99,86% de toda a massa do Sistema Solar.",
  "A luz do Sol leva aproximadamente 8 minutos e 20 segundos para chegar até a Terra.",
  "Estima-se que existam mais estrelas no universo observável do que grãos de areia em todas as praias da Terra."
];

const factDisplay = document.getElementById('fact-display');
const factBtn = document.getElementById('fact-btn');

factBtn.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * facts.length);
  factDisplay.textContent = facts[randomIndex];
});
