const API_URL = "https://jsonplaceholder.typicode.com/users";

let usuarios = [];

const obtenerUsuarios = async () => {
  const respuesta = await axios.get(API_URL);
  usuarios = respuesta.data;

  console.log(`Usuarios cargados: ${usuarios.length}`);
  console.log("Primera fila:", usuarios[0]);

  renderTabla(usuarios);
};

const renderTabla = (lista) => {
  const $tbody = $("#tbody-usuarios");
  $tbody.empty();

  lista.forEach((usuario) => {
    const fila = `
      <tr data-id="${usuario.id}">
        <td>${usuario.name}</td>
        <td>${usuario.email}</td>
        <td>${usuario.company.name}</td>
      </tr>
    `;
    $tbody.append(fila);
  });
};

const mostrarDetalle = (usuario) => {
  $("#detalle-nombre").text(usuario.name);
  $("#detalle-telefono").text(usuario.phone);
  $("#detalle-direccion").text(
    `${usuario.address.street}, ${usuario.address.city}`
  );
  $("#detalle").show();

  console.log("Detalle del usuario seleccionado:", usuario);
};

$(document).ready(function () {
  $("#obtener").click(() => {
    obtenerUsuarios();
  });

  // Filtro en vivo
  $("#filtro").on("input", function () {
    const termino = $(this).val().trim().toLowerCase();

    const coincidencias = usuarios.filter((usuario) =>
      usuario.name.toLowerCase().includes(termino)
    );

    renderTabla(coincidencias);

    console.log(`Filtro: "${termino}" -> ${coincidencias.length} coincidencia(s)`);
  });

  $("#tbody-usuarios").on("click", "tr", function () {
    const id = Number($(this).data("id"));
    const usuario = usuarios.find((u) => u.id === id);
    if (usuario) mostrarDetalle(usuario);
  });

  $("#cerrar-detalle").click(() => {
    $("#detalle").hide();
  });
});