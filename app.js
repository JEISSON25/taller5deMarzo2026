let salir = false
let nombrePersona;
const marcas = ["Yamaha", "Honda", "Suzuki"]

function despedirse() {
    alert("¡Hasta luego, " + nombrePersona + "!")
    salir = true
}

function mostrarMarcas() {
    marcas.forEach((marca, index) => {
        alert((index + 1) + ". " + marca)
    })
    return prompt("Escribe el número de la marca que crees que es:")
}

function responderEleccion(eleccion) {
    switch(eleccion) {
        case "1":
            alert("¡Incorrecto! La marca correcta es Suzuki.")
            break
        case "2":
            alert("¡Incorrecto! La marca correcta es Suzuki.")
            break
        case "3":
            alert("¡Correcto! El amor lo encontre en Suzuki.")
            break
        default:
            alert("¡Opción no válida! La marca correcta es Suxuki.")
    }
}

while(!salir) {
    alert("¡Hola! Bienvenido a mi historia.")
    nombrePersona = prompt("¿Cuál es tu nombre?")
    alert("¡Encantado de conocerte, " + nombrePersona + "!")
    if (confirm("¿Quieres escuchar mi historia?")) {
        alert("Quiero contarte la historia de cuando conoci el amor :)")
        alert("Era un dia comun y corriente en mi trabajo, empece a revisar paginas web de marcas de motociclestas, hasta que vi una la cual me cautivo <3.")
        alert(`¿${nombrePersona}, que marca crees que es? te dire algunas opciones:`)
        let eleccion = mostrarMarcas()
        responderEleccion(eleccion)
        alert("Nos conocimos en el consecionario y luego de 3 dias ya era mia:")
        alert("++++ Mi gixxer 250 color negro Mate ++++")
        alert("Desde ese dia no nos separamos, es mi compañera de aventuras y esta conmigo en buenas y malas <3.")
        alert("Gracias por escuchar mi historia")
        despedirse()
    } else {
        despedirse()
    }
}