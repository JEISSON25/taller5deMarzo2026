//Historia 
inicio();

function inicio() {
    const final = () => {
        alert("Y esta historia continuará. Proverbios 4:18 Reina-Valera 1960; 18 Mas la senda de los justos es como la luz de la aurora, Que va en aumento hasta que el día es perfecto.");
    };
    while (true) {
        alert("Deseas empezar a iniciar la historia?");
        let input = prompt("Coloca un (1) si estas de acuerdo, (2) no.");
        
        // prompt devuelve texto; lo paso a numero
        let answer = comenzar(Number(input));

        if (answer === 2) {
            break;
        } else if (answer === 1) {
            alert("Desde pequeno asistia a la iglesia, pero eso no me hacia alguien que en realidad le importara estar ahi...");
            alert("Pero en febrero de 2019 fui a un encuentro a una finca, desconectado de todo...");
            alert("Hubo un click que me hizo pensar en que no queria seguir como estaba siguiendo; vi una respuesta, la cual era Jesus.");
            alert("Desde ese tiempo lo acepte como mi Senor y Salvador; desde ese tiempo no he hallado mas que respuestas a mis vacios y necesidades; he encontrado el sentido de mi vida.");
        } else {
            continue;
        }

        final();
        break;
    }

    
}

function comenzar(input) {
    if (input === 1) {
        alert("Yo era una persona que no tenia identidad y no me llenaban muchas cosas; habia mucho desorden... (continuara)");
        return 1;
    } else if (input === 2) {
        alert("Salir");
        return 2;
    } else {
        alert("Error");
        return input;
    }
}

