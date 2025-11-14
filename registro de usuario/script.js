document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("contacto-form");
  const mensaje = document.getElementById("confirmacion");

  formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const datos = new FormData(formulario);

    fetch(formulario.action, {
      method: "POST",
      body: datos,
      headers: {
        Accept: "application/json",
      },
    })
      .then((response) => {
        if (response.ok) {
          formulario.reset();
          formulario.style.display = "none";
          mensaje.style.display = "block";

          setTimeout(() => {
            formulario.style.display = "block";
            mensaje.style.display = "none";
          }, 5000);
        } else {
          alert("Hubo un error al enviar el formulario.");
        }
      })
      .catch(() => {
        alert("No se pudo enviar el mensaje. Intenta más tarde.");
      });
  });
});