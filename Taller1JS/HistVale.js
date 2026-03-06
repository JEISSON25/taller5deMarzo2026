//1.realice un programa en javascrip que cuente una historia bonita de su vida funciones,condiciones, ciclos

const HistMilife=() => {
    
    console.log("Hola, mi nombre es Valentina.");
    console.log("Hoy voy a contar una pequeña partede mi vida. :)");

}

const recordarInfancia=() => {

    let momentosFelices = ["jugar con mis amigos", "ir al parque", "comer helado","ver dibujos animados","Jugar con mi hermana menor"];
    for (let i = 0; i < momentosFelices.length; i++) {
        console.log((i + 1) + ". " + momentosFelices[i]);
    }
}



const Preguntas= () => {
    console.log("Ahora te haré unas preguntas para ver si recuerdas bien mis datos. :D");
    
    let edad = prompt("¿Cuál es tu edad?");

    if (edad ===21){
        console.log("Es correcto tienes 21 años y eres Valentina .;)");
    }
        else {
            console.log("Esa edad es Falsa no eres Valentina X(.");
        }

    let NomHijo= prompt("¿Cuál es tu nombre de tu hijo?");

    if (edad ==="Anthony"){
        console.log("Es correcto tu hijo se llama Anthony, eres Valentina .;)");
    }
        else {
            console.log("Eso es mentira , el nombre de tu hijo no es ese ,no eres Valentina X(.");
        }
    


}


const finMyLife=() => {

   
        console.log("Gracias por escuchar mi historia, espero que te haya gustado. :)");
    

    
}

HistMilife();
recordarInfancia();
Preguntas();
finMyLife();
