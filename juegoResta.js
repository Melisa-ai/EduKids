let puntos = 0;
function generarFraccion() {
  const numerador = Math.floor(Math.random() * 6) + 1; // 1 a 6
  const denominador = Math.floor(Math.random() * 5) + 2; // 2 a 6
  return [numerador, denominador];
}

function simplificarFraccion(n, d) {
  function mcd(a, b) {
    return b === 0 ? a : mcd(b, a % b);
  }
  const divisor = mcd(n, d);
  return [n / divisor, d / divisor];
}

function restarFracciones(a, b) {
  const [n1, d1] = a;
  const [n2, d2] = b;
  const denominador = d1 * d2;
  const numerador = n1 * d2 - n2 * d1;
  return simplificarFraccion(numerador, denominador);
}

function fraccionToString([n, d]) {
  if (d === 1) return `${n}`;
  if (n === 0) return "0";
  return `${n}/${d}`;
}

function generarProblema() {
  const f1 = generarFraccion();
  const f2 = generarFraccion();

  let resultado = restarFracciones(f1, f2);
  while (resultado[0] < 0) {
    f1[0]++;
    resultado = restarFracciones(f1, f2);
  }

  const correcta = fraccionToString(resultado);
  document.getElementById("problema").textContent = `${fraccionToString(
    f1
  )} - ${fraccionToString(f2)} = ?`;

  const opciones = new Set([correcta]);
  while (opciones.size < 4) {
    const randomOffset = Math.floor(Math.random() * 3) + 1;
    const distractor = restarFracciones(f1, [f2[0] + randomOffset, f2[1]]);
    opciones.add(fraccionToString(distractor));
  }

  const opcionesArray = Array.from(opciones).sort(() => Math.random() - 0.5);
  const contenedor = document.getElementById("opciones");
  contenedor.innerHTML = "";

  opcionesArray.forEach((op, index) => {
    const hoja = document.createElement("div");
    hoja.className = "hoja";
    hoja.textContent = op;
    hoja.onclick = () => {
      moverRanaA(index);
      validarRespuesta(op, correcta);
    };
    contenedor.appendChild(hoja);
  });

  document.getElementById("mensaje").textContent = "";
  posicionarRana(0); // al centro
}

function validarRespuesta(seleccion, correcta) {
  const mensaje = document.getElementById("mensaje");
  if (seleccion === correcta) {
    mensaje.textContent = "¡Correcto! 🎉🐸";
    puntos +=1;
    actualizarPuntos();
  } else {
    mensaje.textContent = "¡Intenta de nuevo! ❌";
  }
}
function actualizarPuntos() {
    document.getElementById("puntos").textContent = `Puntos: ${puntos}`;
}
function moverRanaA(index) {
  const hojas = document.querySelectorAll(".hoja");
  const hoja = hojas[index];
  const hojaRect = hoja.getBoundingClientRect();
  const contenedorRect = document.querySelector("#contenedor").getBoundingClientRect();
  const rana = document.getElementById("rana");

  const offsetX = hojaRect.left - contenedorRect.left + hojaRect.width / 2;
  rana.style.left = `${offsetX}px`;
}

function posicionarRana(index) {
  const hojas = document.querySelectorAll(".hoja");
  if (hojas.length === 0) return;
  const hoja = hojas[index];
  const hojaRect = hoja.getBoundingClientRect();
  const contenedorRect = document.querySelector("#contenedor").getBoundingClientRect();
  const rana = document.getElementById("rana");

  const offsetX = hojaRect.left - contenedorRect.left + hojaRect.width / 2;
  rana.style.left = `${offsetX}px`;
}

window.onload = generarProblema;
