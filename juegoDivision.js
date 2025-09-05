let selectedWorm = null;
let puntos = 0;
function startGame() {
  const totalWorms = parseInt(document.getElementById('totalWorms').value);
  const nestsCount = parseInt(document.getElementById('nestsCount').value);

  const game = document.getElementById('game');
  const wormArea = document.getElementById('wormArea');
  const message = document.getElementById('message');

  game.innerHTML = '';
  wormArea.innerHTML = '';
  message.textContent = '';

  // Crear nidos
  for (let i = 0; i < nestsCount; i++) {
    const nest = document.createElement('div');
    nest.className = 'nest';
    nest.dataset.count = 0;

    nest.addEventListener('dragover', (e) => e.preventDefault());
    nest.addEventListener('drop', () => {
      if (selectedWorm) {
        nest.appendChild(selectedWorm);
        selectedWorm.style.left = `${Math.random() * 60 + 20}px`;
        selectedWorm.style.top = `${Math.random() * 60 + 20}px`;
        selectedWorm = null;
        checkResult();
      }
    });

    game.appendChild(nest);
  }

  // Crear gusanos
  for (let i = 0; i < totalWorms; i++) {
    const worm = document.createElement('div');
    worm.className = 'worm';
    worm.draggable = true;
    worm.addEventListener('dragstart', () => {
      selectedWorm = worm;
    });
    wormArea.appendChild(worm);
  }
}

function checkResult() {
  const nests = document.querySelectorAll('.nest');
  const wormCounts = Array.from(nests).map((nest) => nest.children.length);
  const allEqual = wormCounts.every((count) => count === wormCounts[0]);

  if (wormCounts.reduce((a, b) => a + b, 0) === parseInt(document.getElementById('totalWorms').value)) {
    const message = document.getElementById('message');
    if (allEqual) {
      message.textContent = '¡Bien hecho! Los gusanos están repartidos equitativamente.';
      puntos +=1;
      actualizarPuntos();
    } else {
      message.textContent = 'Los gusanos no están distribuidos en partes iguales. ¡Intenta de nuevo!';
    }
  }
}
function actualizarPuntos() {
    document.getElementById("puntos").textContent = ` ${puntos}`;
}
