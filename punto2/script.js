$(document).ready(function () {
    
    $("#accion").click(function(){

        // Obtenemos los valores y los convertimos a números con parseFloat
        let operacion = $("#operacion").val();
        let numero1 = parseFloat($("#numero1").val());
        let numero2 = parseFloat($("#numero2").val());
        let resultado = 0;

        // Validamos que sean números válidos
        if (isNaN(numero1) || isNaN(numero2)) {
            $("#resultado").val("Ingresa números válidos");
            return;
        }

        // Evaluamos la operación
        if (operacion === '+') {
            resultado = numero1 + numero2;
        }
        else if (operacion === '-') {
            resultado = numero1 - numero2;
        }
        else if (operacion === '*') {
            resultado = numero1 * numero2;
        }
        else if (operacion === '/') {
            if (numero2 === 0) {
                resultado = "No se puede dividir entre 0";
            } else {
                resultado = numero1 / numero2;
            }
        }
        else {
            resultado = "Error: operación no válida";
        }

        // Pasamos el dato de vuelta a la vista (al input resultado)
        $("#resultado").val(resultado);
    });

});