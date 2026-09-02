let historial = [];

$("#formulario").submit(async (event) => {

    event.preventDefault();

    const numero1 = Number($("#numero1").val());
    const numero2 = Number($("#numero2").val());
    const operacion = $("#operacion").val();

    if ($("#numero1").val() == "" || $("#numero2").val() == "") {

        $("#resultado").text("Escribe los dos numeros");

        console.log("Error: faltan numeros");

        return;
    }

    if (operacion == "") {

        $("#resultado").text("Selecciona una operacion");

        console.log("Error: falta operacion");

        return;
    }

    if (operacion == "division" && numero2 == 0) {

        $("#resultado").text("No se puede dividir entre cero");

        console.log("Error: division entre cero");

        return;
    }

    const [a, b] = [numero1, numero2];

    let resultado;
    let simbolo;


    if (operacion == "suma") {

        resultado = a + b;
        simbolo = "+";

    } else if (operacion == "resta") {

        resultado = a - b;
        simbolo = "-";

    } else if (operacion == "multiplicacion") {

        resultado = a * b;
        simbolo = "×";

    } else {

        resultado = a / b;
        simbolo = "÷";
    }

    $("#resultado").text(`Resultado: ${resultado}`);

    const texto = `${a} ${simbolo} ${b} = ${resultado}`;

    historial.unshift(texto);

    $("#historial").html("");

    historial.forEach((item) => {

        $("#historial").append(`<li>${item}</li>`);

    });


    console.log("Operación:", operacion);
    console.log("Número 1:", a);
    console.log("Número 2:", b);
    console.log("Resultado:", resultado);
    console.log("Historial:", historial);


    try {

        await axios.get("https://jsonplaceholder.typicode.com/todos/1");

        console.log("Axios funciona");

    } catch (error) {

        console.log("Error con Axios");

    }

});
