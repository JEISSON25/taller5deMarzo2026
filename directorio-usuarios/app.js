// URL de la API
const API_URL = "https://jsonplaceholder.typicode.com/users";

// Variable donde guardaremos los usuarios
let users = [];

// 
// CARGAR USUARIOS DESDE LA API
// 

const loadUsers = async () => {
    try {
        $("#message").text("Cargando usuarios...");

        // Petición a la API usando Axios y async/await
        const { data } = await axios.get(API_URL);

        users = data;

        // Logs de la carga
        console.log("===== USUARIOS CARGADOS =====");
        console.log(`Cantidad de usuarios: ${users.length}`);
        console.log("Primera fila:", users[0]);

        // Mostrar usuarios en la tabla
        renderUsers(users);

        $("#message").text(
            `${users.length} usuarios cargados correctamente.`
        );

    } catch (error) {

        console.error(
            "Error al cargar los usuarios:",
            error
        );

        $("#message")
            .text("No se pudieron cargar los usuarios.")
            .addClass("text-danger");
    }
};


// 
// MOSTRAR USUARIOS EN LA TABLA
// 

const renderUsers = (usersToRender) => {

    const $tbody = $("#usersTableBody");

    // Limpiar la tabla
    $tbody.empty();

    // Si no hay resultados
    if (usersToRender.length === 0) {

        $tbody.append(`
            <tr>
                <td colspan="3" class="text-center">
                    No se encontraron usuarios.
                </td>
            </tr>
        `);

        return;
    }

    // Recorrer los usuarios
    usersToRender.forEach((user) => {

        // Destructuring
        const {
            id,
            name,
            email,
            company
        } = user;

        // Crear fila
        const row = `
            <tr
                class="user-row"
                data-user-id="${id}"
            >
                <td>${name}</td>
                <td>${email}</td>
                <td>${company.name}</td>
            </tr>
        `;

        // Agregar fila a la tabla
        $tbody.append(row);
    });
};


// 
// FILTRAR USUARIOS
// 

const filterUsers = (searchTerm) => {

    // Convertir el texto a minúsculas
    const normalizedTerm = searchTerm
        .trim()
        .toLowerCase();

    // Filtrar por nombre
    const filteredUsers = users.filter(({ name }) =>
        name.toLowerCase().includes(normalizedTerm)
    );

    // Logs del filtro
    console.log("===== FILTRO =====");
    console.log(`Término utilizado: "${searchTerm}"`);
    console.log(
        `Cantidad de coincidencias: ${filteredUsers.length}`
    );

    // Actualizar tabla
    renderUsers(filteredUsers);
};


// 
// MOSTRAR DETALLE DEL USUARIO
// 

const showUserDetail = (user) => {

    // Destructuring
    const {
        name,
        email,
        phone,
        address,
        company
    } = user;

    // Crear dirección completa
    const addressText = `
        ${address.street},
        ${address.suite},
        ${address.city},
        ${address.zipcode}
    `;

    // Mostrar información
    $("#detailName").text(name);
    $("#detailEmail").text(email);
    $("#detailPhone").text(phone);
    $("#detailAddress").text(addressText);
    $("#detailCompany").text(company.name);

    // Mostrar tarjeta
    $("#userDetail").removeClass("d-none");

    // Log del usuario seleccionado
    console.log("===== USUARIO SELECCIONADO =====");
    console.log("Nombre:", name);
    console.log("Email:", email);
    console.log("Teléfono:", phone);
    console.log("Dirección:", addressText);
    console.log("Empresa:", company.name);
};


// 
// EVENTO DEL BUSCADOR
// 

$("#searchInput").on("input", (event) => {

    const searchTerm = event.target.value;

    filterUsers(searchTerm);
});


// 
// EVENTO AL HACER CLIC EN UN USUARIO
// 

$("#usersTableBody").on(
    "click",
    ".user-row",
    (event) => {

        // Obtener ID del usuario
        const userId = Number(
            $(event.currentTarget).data("user-id")
        );

        // Buscar usuario en el arreglo
        const selectedUser = users.find(
            ({ id }) => id === userId
        );

        // Mostrar detalle
        if (selectedUser) {
            showUserDetail(selectedUser);
        }
    }
);


// 
// CERRAR DETALLE
// 

$("#closeDetail").on("click", () => {

    $("#userDetail").addClass("d-none");

    console.log("Detalle del usuario cerrado.");
});


// 
// INICIAR APLICACIÓN
// 

$(document).ready(() => {

    console.log("===== DIRECTORIO DE USUARIOS =====");
    console.log("Aplicación iniciada.");

    loadUsers();
});