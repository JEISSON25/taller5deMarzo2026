/*Taller Desarrollo web*/

/*Realice un programa en javaScript que cuente una historia bonita de su vida*/
/*Debe tener funciones, condiciones y ciclos.
Hacer el pull request*/

const historia = () => {
    let contar;

    do {
        contar = prompt("¿Quieres que te cuente una historia de mi vida? (y/n)");

        if (contar.toLowerCase() === "y") {
            alert(`Noah es mi perrito y literalmente es mi compañero de vida. Somos inseparables. Desde que llegó a mi vida todo cambió, porque siempre está conmigo en cada momento del día. 

Noah duerme conmigo todas las noches; tiene su propio lado de la cama y hasta su propia almohada. A veces nos abrazamos mientras dormimos y es uno de esos momentos simples que hacen que el día se sienta perfecto.

En la mañana también compartimos tiempo juntos. Desayunamos cerca, él a mi lado, como si fuera parte de la rutina más importante del día. Siempre está pendiente de lo que hago y yo de él.

A Noah le encantan las pelotas. Tiene muchísimas, de todos los colores, y podría pasar horas corriendo detrás de ellas. 

Su comida favorita es la sopa de pollo o la sopa de verduras con carne. Cuando huele eso en la cocina se emociona demasiado.

También tiene muchos apodos porque es imposible no consentirlo. A veces le digo Pochoclo y otras veces Pancito de leche. Noah no es solo una mascota, es parte de mi familia y uno de los seres que más alegría me da todos los días.`);
        } 
        else if (contar.toLowerCase() === "n") {
            alert("¡Está bien, será en otra ocasión!");
        } 
        else {
            alert("Por favor escribe 'y' para sí o 'n' para no.");
        }

    } while (contar.toLowerCase() !== "y" && contar.toLowerCase() !== "n");
}

historia();