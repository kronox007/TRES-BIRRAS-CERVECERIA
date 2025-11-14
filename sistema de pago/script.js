document.addEventListener("DOMContentLoaded", () => {
  console.log("¡Página cargada correctamente!");
});
document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formulario-pedido");

  formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const producto = document.getElementById("producto").value;
    const cantidad = document.getElementById("cantidad").value;
    const direccion = document.getElementById("direccion").value;

    const mensaje = `Hola, soy ${nombre}. Quiero comprar ${cantidad} unidad(es) de "${producto}". Mi dirección es: ${direccion}.`;

    const numeroWhatsApp = "573175463857";
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");
  });
});