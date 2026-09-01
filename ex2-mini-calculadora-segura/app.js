$(document).ready(function() {
    let historial = []

    $("#action").click(() => {
        let n1 = parseFloat($("#n1").val())
        let n2 = parseFloat($("#n2").val())
        let operador = $("#operator").val()

        const entrada = { n1, n2, operador }
        const { n1: a, n2: b, operador: op } = entrada
        console.log(`Operación solicitada: ${a} ${op} ${b}`)

        if (isNaN(n1) || isNaN(n2)) {
            $("#resultado").html("Ingresa números válidos")
            console.log("Error: entradas inválidas")
            return
        }

        if (operador === "/" && n2 === 0) {
            $("#resultado").html("No se puede dividir entre cero")
            console.log("Error: división por cero")
            return
        }

        let resultado
        if (operador === "+") resultado = n1 + n2
        else if (operador === "-") resultado = n1 - n2
        else if (operador === "*") resultado = n1 * n2
        else if (operador === "/") resultado = n1 / n2

        console.log(`Resultado: ${resultado}`)

        historial.unshift(`${n1} ${operador} ${n2} = ${resultado}`)
        console.log("Estado del historial:", historial)

        $("#resultado").html(resultado)

        let items = ""
        historial.forEach(op => {
            items += `<li>${op}</li>`
        })
        $("#historial").html(items)
    })
})