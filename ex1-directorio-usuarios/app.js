const urlUsuarios = "https://jsonplaceholder.typicode.com/users";
let listaCompleta = [];

const pintarFilas = (arr) => {
  const cuerpo = $("#tablaUsuarios tbody");
  cuerpo.html("");

  if (arr.length === 0) {
    $("#sinResultados").show();
    return;
  }
  $("#sinResultados").hide();

  for (const u of arr) {
    const fila = `<tr data-uid="${u.id}">
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td>${u.company.name}</td>
    </tr>`;
    cuerpo.append(fila);
  }
};

const traerUsuarios = async () => {
  try {
    const resp = await axios.get(urlUsuarios);
    listaCompleta = resp.data;
    pintarFilas(listaCompleta);

    console.log("Total usuarios:", listaCompleta.length);
    console.log("Primer usuario:", listaCompleta[0]);
  } catch (err) {
    console.log("Fallo la carga de usuarios ->", err.message);
    $("#tablaUsuarios tbody").html("<tr><td colspan='3'>No se pudieron cargar los usuarios</td></tr>");
  }
};

$("#buscar").on("keyup", function () {
  const texto = $(this).val().toLowerCase();
  const filtrados = listaCompleta.filter((u) => u.name.toLowerCase().indexOf(texto) !== -1);

  pintarFilas(filtrados);
  console.log(`Buscando "${texto}" -> ${filtrados.length} resultado(s)`);
});

$("#tablaUsuarios tbody").on("click", "tr", function () {
  const id = $(this).data("uid");
  const usuario = listaCompleta.find((u) => u.id === id);
  if (!usuario) return;

  const { name, phone, address } = usuario;
  const dirCompleta = address.street + ", " + address.suite + ", " + address.city;

  $("#dNombre").text(name);
  $("#dTelefono").text(phone);
  $("#dDireccion").text(dirCompleta);
  $("#panelDetalle").removeClass("oculto");

  console.log("Usuario seleccionado:", name, "-", dirCompleta);
});

$("#cerrarPanel").on("click", () => {
  $("#panelDetalle").addClass("oculto");
});

traerUsuarios();
