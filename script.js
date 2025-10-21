// Coordenadas de los objetos
const coords = {
  1: [67,395,25],
  2: [373,356,25],
  3: [860,355,45],
  4: [324,633,35],
  5: [512,218,30],
};

let encontrados = 0;
const totalObjetos = 5;
let tiempo = 15;
let interval = null;
const timerElement = document.getElementById('timer');
const botonComenzar = document.getElementById('btnComenzar');
let juegoActivo = false;

// Agregar marca visual
function addMark(id) {
  const [x, y, r] = coords[id];
  const mark = document.createElement("div");
  mark.classList.add("mark");
  mark.style.width = mark.style.height = r * 2 + "px";
  mark.style.left = x - r + "px";
  mark.style.top = y - r + "px";
  document.getElementById("imagen-container").appendChild(mark);
}

// Al hacer clic en un área correcta
function diferencia_encontrada(event, id) {
  event.preventDefault();
  if (!juegoActivo) return; // Evita clicks antes de comenzar

  addMark(id);
  encontrados++;

  if (encontrados === totalObjetos) {
    clearInterval(interval);
    juegoActivo = false;
    alert("¡GANASTE!");
  }
}

// Al hacer clic en áreas erróneas
function click_erroneo() {
  if (!juegoActivo) return;
  alert("¡Eso no es un objeto!");
}

// Función para iniciar el juego
botonComenzar.addEventListener("click", () => {
  if (juegoActivo) return; // evita reiniciar si ya está activo

  juegoActivo = true;
  encontrados = 0;
  tiempo = 20;
  timerElement.textContent = "Tiempo: " + tiempo;

  // Borra marcas anteriores
  document.querySelectorAll(".mark").forEach(m => m.remove());

  interval = setInterval(() => {
    timerElement.textContent = "Tiempo: " + tiempo;
    tiempo--;

    if (tiempo < 0) {
      clearInterval(interval);
      juegoActivo = false;
      alert("¡SE TERMINÓ EL TIEMPO!");
    }
  }, 1000);
});
