const URL_USUARIOS = "https://jsonplaceholder.typicode.com/users";

let usuarios = [];

// Esperar a que el HTML esté completamente cargado
$(document).ready(() => {

``
// Cargar usuarios
const cargarUsuarios = async () => {

    try {

        const respuesta = await axios.get(URL_USUARIOS);

        usuarios = respuesta.data.slice(0, 10);

        console.log("=== CARGA DE USUARIOS ===");
        console.log("Cantidad de usuarios cargados:", usuarios.length);
        console.log("Primera fila:", usuarios[0]);

        renderizarUsuarios(usuarios);

    } catch (error) {

        console.error("Error al cargar los usuarios:", error);

        $("#tablaUsuarios").html(`
            <tr>
                <td colspan="3">
                    Error al cargar los usuarios.
                </td>
            </tr>
        `);
    }
};


// Renderizar usuarios en la tabla
const renderizarUsuarios = (listaUsuarios) => {

    const tabla = $("#tablaUsuarios");

    tabla.empty();

    listaUsuarios.forEach((usuario) => {

        const fila = `
            <tr data-id="${usuario.id}">
                <td>${usuario.name}</td>
                <td>${usuario.email}</td>
                <td>${usuario.company.name}</td>
            </tr>
        `;

        tabla.append(fila);
    });
};


// Filtro en vivo
$("#filtro").on("input", (event) => {

    const termino = $(event.currentTarget)
        .val()
        .toLowerCase()
        .trim();

    const usuariosFiltrados = usuarios.filter((usuario) =>
        usuario.name.toLowerCase().includes(termino)
    );

    console.log("=== FILTRO ===");
    console.log("Término utilizado:", termino);
    console.log("Cantidad de coincidencias:", usuariosFiltrados.length);

    renderizarUsuarios(usuariosFiltrados);
});


// Seleccionar usuario
$("#tablaUsuarios").on("click", "tr", (event) => {

    const idUsuario = Number(
        $(event.currentTarget).data("id")
    );

    const usuarioSeleccionado = usuarios.find((usuario) =>
        usuario.id === idUsuario
    );

    if (!usuarioSeleccionado) {
        return;
    }

    console.log("=== USUARIO SELECCIONADO ===");
    console.log(usuarioSeleccionado);

    $("#telefonoUsuario").text(
        usuarioSeleccionado.phone
    );

    const direccion = `
        ${usuarioSeleccionado.address.street},
        ${usuarioSeleccionado.address.suite},
        ${usuarioSeleccionado.address.city}
    `;

    $("#direccionUsuario").text(direccion);

    $("#detalleUsuario").slideDown();
});


// Cerrar detalle
$("#cerrarDetalle").on("click", () => {

    $("#detalleUsuario").slideUp();

});


// Iniciar aplicación
cargarUsuarios();
``

});

