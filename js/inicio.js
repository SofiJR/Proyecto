const bienvenida = document.querySelector("#bienvenida");
const cerrarSesion = document.querySelector("#cerrarSesion");

const usuario = JSON.parse(
    localStorage.getItem("usuarioActivo")
);

if (!usuario) {
    window.location.href = "index.html";
} else {
    bienvenida.textContent = usuario.nombre;
}


cerrarSesion.addEventListener("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "index.html";
});



const formulario = document.querySelector("#formDatos");
const mensaje = document.querySelector("#mensaje");
const registros = document.querySelector("#registros");

function mostrarRegistros() {
    const datosGuardados = JSON.parse(localStorage.getItem("registros")) || [];

    registros.innerHTML = "";

    datosGuardados.forEach(function (dato) {
        const parrafo = document.createElement("p");
        parrafo.textContent = Object.values(dato).join(" | ");
        registros.appendChild(parrafo);
    });
}

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const datosFormulario = new FormData(formulario);
    const nuevoRegistro = {};

    for (const [campo, valor] of datosFormulario.entries()) {
        if (valor.trim() === "") {
            mensaje.textContent = "Todos los campos son obligatorios";
            return;
        }

        nuevoRegistro[campo] = valor;
    }

    const listaRegistros = JSON.parse(localStorage.getItem("registros")) || [];

    listaRegistros.push(nuevoRegistro);

    localStorage.setItem("registros", JSON.stringify(listaRegistros));

    mensaje.textContent = "Registro guardado correctamente";
    formulario.reset();

    mostrarRegistros();
});

mostrarRegistros();
