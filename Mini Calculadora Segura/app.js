// 
// HISTORIAL DE OPERACIONES
// 

let history = [];


// 
// REALIZAR OPERACIÓN
// 

const calculate = (number1, number2, operation) => {

    switch (operation) {

        case "+":
            return number1 + number2;

        case "-":
            return number1 - number2;

        case "*":
            return number1 * number2;

        case "/":
            return number1 / number2;

        default:
            throw new Error("Operación no válida.");
    }
};


// 
// OBTENER SÍMBOLO DE LA OPERACIÓN
// 

const getOperationSymbol = (operation) => {

    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷"
    };

    return symbols[operation] || operation;
};


// 
// MOSTRAR RESULTADO
// 

const showResult = (message, isError = false) => {

    const $result = $("#result");

    $result
        .text(message)
        .removeClass("success error")
        .addClass(isError ? "error" : "success");
};


// 
// MOSTRAR HISTORIAL
// 

const renderHistory = () => {

    const $historyList = $("#historyList");

    // Limpiar historial anterior
    $historyList.empty();


    // Si no hay operaciones
    if (history.length === 0) {

        $("#emptyHistory").show();

        return;
    }


    $("#emptyHistory").hide();


    // Recorrer historial
    history.forEach((item) => {

        // DEStructuring
        const {
            number1,
            number2,
            operation,
            result,
            error
        } = item;


        const symbol = getOperationSymbol(operation);


        // Mostrar errores
        if (error) {

            $historyList.append(`
                <li class="list-group-item history-error">
                    ${number1} ${symbol} ${number2} =
                    <strong>${error}</strong>
                </li>
            `);

            return;
        }


        // Mostrar operación correcta
        $historyList.append(`
            <li class="list-group-item">
                ${number1} ${symbol} ${number2} =
                <strong>${result}</strong>
            </li>
        `);

    });
};


// 
// AGREGAR AL HISTORIAL
// 

const addToHistory = (operationData) => {

    // Agregar siempre al principio
    history.unshift(operationData);

    // Actualizar pantalla
    renderHistory();


    // Mostrar historial en consola
    console.log("===== ESTADO DEL HISTORIAL =====");
    console.log(history);
};


// 
// EVENTO DEL FORMULARIO
// 

$("#calculatorForm").on("submit", (event) => {

    // Evitar recarga de página
    event.preventDefault();


    // Obtener valores
    const number1Value = $("#number1").val();
    const number2Value = $("#number2").val();
    const operation = $("#operation").val();


    // Mostrar datos solicitados en consola
    console.log("===== OPERACIÓN SOLICITADA =====");

    console.log({
        number1: number1Value,
        number2: number2Value,
        operation
    });


    // 
    // VALIDAR CAMPOS VACÍOS
    // 

    if (
        number1Value === "" ||
        number2Value === ""
    ) {

        const errorMessage =
            "Debes ingresar los dos números.";


        showResult(errorMessage, true);


        console.error(
            "Resultado: error -",
            errorMessage
        );


        addToHistory({
            number1: number1Value || "—",
            number2: number2Value || "—",
            operation,
            result: null,
            error: errorMessage
        });


        return;
    }


    // Convertir valores a números
    const number1 = Number(number1Value);
    const number2 = Number(number2Value);


    // 
    // VALIDAR NÚMEROS
    // 

    if (
        !Number.isFinite(number1) ||
        !Number.isFinite(number2)
    ) {

        const errorMessage =
            "Los valores ingresados deben ser números válidos.";


        showResult(errorMessage, true);


        console.error(
            "Resultado: error -",
            errorMessage
        );


        addToHistory({
            number1: number1Value,
            number2: number2Value,
            operation,
            result: null,
            error: errorMessage
        });


        return;
    }


    // 
    // VALIDAR DIVISIÓN ENTRE CERO
    // 

    if (
        operation === "/" &&
        number2 === 0
    ) {

        const errorMessage =
            "No es posible dividir entre cero.";


        showResult(errorMessage, true);


        console.error(
            "Resultado: error -",
            errorMessage
        );


        addToHistory({
            number1,
            number2,
            operation,
            result: null,
            error: errorMessage
        });


        return;
    }


    // 
    // REALIZAR OPERACIÓN
    // 

    try {

        const result = calculate(
            number1,
            number2,
            operation
        );


        const symbol =
            getOperationSymbol(operation);


        const resultMessage =
            `${number1} ${symbol} ${number2} = ${result}`;


        // Mostrar resultado
        showResult(resultMessage);


        // Log del resultado
        console.log("===== RESULTADO =====");
        console.log(resultMessage);


        // Agregar al historial
        addToHistory({

            number1,
            number2,
            operation,
            result,
            error: null

        });


        // Limpiar inputs
        $("#number1").val("");
        $("#number2").val("");


    } catch (error) {

        // Mostrar error
        showResult(
            error.message,
            true
        );


        console.error(
            "Resultado: error -",
            error.message
        );


        // Guardar error en historial
        addToHistory({

            number1,
            number2,
            operation,
            result: null,
            error: error.message

        });
    }

});


// 
// INICIAR APLICACIÓN
// 

$(document).ready(() => {

    console.log(
        "===== MINI CALCULADORA SEGURA ====="
    );

    console.log(
        "Aplicación iniciada correctamente."
    );

    renderHistory();

});