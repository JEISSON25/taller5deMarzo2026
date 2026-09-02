let historial = [];


const renderizarHistorial = () => {

    $("#historial").empty();

    historial.forEach((operacion) => {

        $("#historial").append(
            `<li>${operacion}</li>`
        );

    });

};


$("#formCalculadora").on("submit", (event) => {

    event.preventDefault();


    const numero1 = parseFloat($("#numero1").val());

    const numero2 = parseFloat($("#numero2").val());

    const operacion = $("#operacion").val();


    // Destructuring
    const datos = {
        numero1,
        numero2,
        operacion
    };

    const {
        numero1: num1,
        numero2: num2,
        operacion: op
    } = datos;


    // Mostrar datos de entrada en consola
    console.log("Operación solicitada:", op);

    console.log("Datos de entrada:", {
        num1,
        num2
    });


    // Validar números
    if (isNaN(num1) || isNaN(num2)) {

        $("#resultado").text(
            "Debes ingresar números válidos"
        );

        console.error(
            "Error: números inválidos"
        );

        return;
    }


    // Validar división entre cero
    if (op === "/" && num2 === 0) {

        $("#resultado").text(
            "No se puede dividir entre cero"
        );

        console.error(
            "Error: división entre cero"
        );

        return;
    }


    // Realizar operación
    let resultado;


    switch (op) {

        case "+":
            resultado = num1 + num2;
            break;

        case "-":
            resultado = num1 - num2;
            break;

        case "*":
            resultado = num1 * num2;
            break;

        case "/":
            resultado = num1 / num2;
            break;

    }


    // Mostrar resultado
    $("#resultado").text(
        `Resultado: ${resultado}`
    );


    // Crear texto de la operación
    const textoOperacion =
        `${num1} ${op} ${num2} = ${resultado}`;


    // Agregar al inicio del historial
    historial.unshift(textoOperacion);


    // Mostrar historial
    renderizarHistorial();


    // Logs
    console.log("Resultado:", resultado);

    console.log(
        "Estado del historial:",
        historial
    );

});