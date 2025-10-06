const formulario = document.getElementById("miFormulario");
const infoBox = document.getElementById("infoBox");
const datos = document.getElementById("datos");
const cerrarBtn = document.getElementById("cerrarBtn");
const nombreInput = document.getElementById("nombre");

// Validar y mostrar
formulario.addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const apellidos = document.getElementById("apellidos").value.trim();
  const edad = parseInt(document.getElementById("edad").value.trim());

  if (nombre === "" || apellidos === "" || isNaN(edad) || edad <= 0) {
    alert("Por favor, ingresa un nombre, apellidos y una edad válida (mayor a 0).");
    return;
  }

  datos.innerHTML = `
    <strong>Nombre:</strong> ${nombre}<br>
    <strong>Apellidos:</strong> ${apellidos}<br>
    <strong>Edad:</strong> ${edad}
  `;

  infoBox.style.display = "block";
});

// Cerrar y resetear
cerrarBtn.addEventListener("click", function() {
  infoBox.style.display = "none";
  formulario.reset();
  nombreInput.focus();
});
