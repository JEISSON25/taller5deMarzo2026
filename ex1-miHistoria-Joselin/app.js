// Definimos cada paso como una función individual
//Funciones con condiciones y bucles

function miHistoria1() {
    console.log("Parte 1: Erase una vez, una peque llamada Joselin Lisboa que vivia en un lugar de Suramerica llamado V E N E Z U E L A");
}

function miHistoria2() {
    console.log("Parte 2: Vivia muy feliz, tenia amigos, familia, muchas Metas");
}

function miHistoria3() {
    console.log("Parte 3: Inesperadamente situaciones externas a su control empezaron a suceder.");
}

function miHistoria4() {
    console.log("Parte 4: Su ciudad empezo a quedar sin luz sin agua y sin alimentos y las esperanzas de las personas se empezaron a desvanecer.");
}

function miHistoria5() {
    console.log("Parte 5: Asi que tuvo que emprender un nuevo camino, para encontrarse a si misma de nuevo y volver a ser feliz..");
}

function miHistoria6() {
    console.log("Parte 6: En su nueva aventura encontro el amor, formo una familia, consiguio una nueva meta por la que luchar y volvio a ser feliz.");
}

// Función principal que ejecuta toda la historia
function contarHistoria() {

    console.log("--- Iniciando historia ---");

    miHistoria1();
    miHistoria2();
    miHistoria3();
    miHistoria4();
    miHistoria5();
    miHistoria6();

    console.log("--- Espero te haya inspirado mi historia  ---");

}
const menuOpc = () => {
    let opc = confirm("Deseas leer mi historia?(la encontraras en la consola)");
    return opc;
}

contarHistoria();
// preguntamos si quiere volver a leer alguna parte
let opc = menuOpc();

while (opc) {
    let part = Number(prompt(
        "Que parte quieres volver a leer?\n\n1\n2\n3\n4\n5\n6"
    ));

    switch (part) {

        case 1:
            miHistoria1();
            break;

        case 2:
            miHistoria2();
            break;

        case 3:
            miHistoria3();
            break;

        case 4:
            miHistoria4();
            break;

        case 5:
            miHistoria5();
            break;

        case 6:
            miHistoria6();
            break;

        default:
            console.log("Parte no valida, elige un numero del 1 al 6");

    }
    opc = menuOpc();
}

alert("Hasta luego-- Happy Weekend.");