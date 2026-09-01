let usuarios = []

const cargarUsuarios = async () => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/users")
    usuarios = res.data
    console.log(`Usuarios cargados: ${usuarios.length}`)
    console.log("Primera fila:", usuarios[0])
    renderTabla(usuarios)
}

const renderTabla = (lista) => {
    let filas = ""
    lista.forEach(u => {
        filas += `<tr class="fila" data-id="${u.id}">
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>${u.company.name}</td>
        </tr>`
    })
    $("#cuerpo").html(filas)

    $(".fila").click(function() {
        const id = parseInt($(this).data("id"))
        const usuario = usuarios.find(u => u.id === id)
        const { name, phone, address } = usuario
        console.log("Usuario seleccionado:", usuario)
        $("#detalle").html(`
            <p><strong>Nombre:</strong> ${name}</p>
            <p><strong>Teléfono:</strong> ${phone}</p>
            <p><strong>Dirección:</strong> ${address.street}, ${address.city}</p>
        `)
    })
}

$(document).ready(function() {
    cargarUsuarios()

    $("#filtro").on("input", function() {
        const termino = $(this).val().toLowerCase()
        const filtrados = usuarios.filter(u => u.name.toLowerCase().includes(termino))
        console.log(`Filtro: "${termino}" — ${filtrados.length} coincidencias`)
        renderTabla(filtrados)
    })
})