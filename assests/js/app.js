let tablero = ["", "", "", "", "", "", "", "", ""];

const celdas = document.querySelectorAll(".celda");
const botonReiniciar = document.getElementById("reiniciar");
const textoResultado = document.getElementById("Resultado");
const turno = document.querySelector("p"); // tu HTML no tiene id="turno"

let jugadorActual = "X";

const combinacionesGanadoras = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Inicializar turnos
turno.textContent = `Turno: ${jugadorActual}`;

// Evento de clic en cada celda
celdas.forEach((celda, index) => {
    celda.addEventListener("click", () => manejarClick(index, celda));
});

function manejarClick(index, celda) {
    if (tablero[index] !== "" || textoResultado.textContent !== "") return;

    tablero[index] = jugadorActual;
    celda.textContent = jugadorActual;
    celda.classList.add(jugadorActual.toLowerCase());

    if (verificarGanador()) {
        textoResultado.textContent = `¡Jugador ${jugadorActual} gana!`;
        deshabilitarTablero();
        return;
    }

    if (verificarEmpate()) {
        textoResultado.textContent = "¡Empate!";
        return;
    }

    jugadorActual = jugadorActual === "X" ? "O" : "X";
    turno.textContent = `Turno: ${jugadorActual}`;
}

function verificarGanador() {
    return combinacionesGanadoras.some(combinacion =>
        combinacion.every(index => tablero[index] === jugadorActual)
    );
}

function verificarEmpate() {
    return tablero.every(celda => celda !== "");
}

function deshabilitarTablero() {
    celdas.forEach(celda => celda.style.pointerEvents = "none");
}

function reiniciarJuego() {
    tablero = ["", "", "", "", "", "", "", "", ""];
    jugadorActual = "X";
    turno.textContent = `Turno: ${jugadorActual}`;
    textoResultado.textContent = "";

    celdas.forEach(celda => {
        celda.textContent = "";
        celda.classList.remove("x", "o");
        celda.style.pointerEvents = "auto";
    });
}

botonReiniciar.addEventListener("click", reiniciarJuego);
