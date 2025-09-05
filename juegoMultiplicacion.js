let puntos = 0;
const pregunta = document.getElementById("pregunta");
const dianas = document.querySelectorAll(".diana");
const puntosSpan = document.getElementById("puntos");

function generarPregunta() {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  const correcta = a * b;

  pregunta.textContent = `${a} x ${b} = ?`;

  const respuestas = new Set();
  respuestas.add(correcta);

  // Genera dos respuestas incorrectas
  while (respuestas.size < 3) {
    const incorrecta = Math.floor(Math.random() * 100);
    respuestas.add(incorrecta);
  }

  // Mezcla y asigna a las dianas
  const opciones = Array.from(respuestas).sort(() => Math.random() - 0.5);
  dianas.forEach((diana, i) => {
    diana.textContent = opciones[i];
    diana.dataset.valor = opciones[i];
    diana.dataset.correcta = correcta;
  });
}

function verificarRespuesta(elemento) {
  const seleccionada = parseInt(elemento.dataset.valor);
  const correcta = parseInt(elemento.dataset.correcta);

  if (seleccionada === correcta) {
    puntos++;
    alert("¡Correcto!");
  } else {
    alert("¡Incorrecto!");
  }

  puntosSpan.textContent = puntos;
  generarPregunta();
}

// Inicia el juego
generarPregunta();
