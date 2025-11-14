document.addEventListener("DOMContentLoaded", () => {
  console.log("¡Página cargada correctamente!");
});

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("login-form");
  const mensajeError = document.getElementById("mensaje-error");

  formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const clave = document.getElementById("clave").value;

    // Usuario y contraseña válidos (puedes cambiarlos)
    const usuarioValido = "jorge garcia";
    const claveValida = "1234";

    if (usuario === usuarioValido && clave === claveValida) {
      // Redirige a otra página (por ejemplo, dashboard.html)
      window.location.href = "dashboard.html";
    } else {
      mensajeError.style.display = "block";
    }
  });
});