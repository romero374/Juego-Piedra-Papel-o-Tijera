const botones = document.querySelectorAll("button");
const resultado = document.getElementById("resultado");
const opciones = ["Piedra", "Papel", "Tijera"];

botones.forEach(boton => {
  boton.addEventListener("click", () => {
    const eleccionJugador = boton.textContent;
    const eleccionMaquina = opciones[Math.floor(Math.random() * 3)];
    let mensaje = `Tú: ${eleccionJugador} | Máquina: ${eleccionMaquina} → `;

    if (eleccionJugador === eleccionMaquina) {
      mensaje += "Empate 😐";
    } else if (
      (eleccionJugador === "Piedra" && eleccionMaquina === "Tijera") ||
      (eleccionJugador === "Papel" && eleccionMaquina === "Piedra") ||
      (eleccionJugador === "Tijera" && eleccionMaquina === "Papel")
    ) {
      mensaje += "¡Ganaste! 🎉";
    } else {
      mensaje += "Perdiste 😢";
    }

    resultado.textContent = mensaje;
  });
});
