function escribir(texto){
    document.getElementById("historia").innerHTML += texto + "<br><br>";
}

function inicioHistoria(){
    escribir("Mi nombre es Linay tengo 22 años y lo mas lindo de mi vida ha sido mi enfermedad Schwannomatosis Una enfermedad poco comun, que afecta a aproximadamente 1 persona de 70.000.");
    escribir("Se preguntara usted, que la hace lo mas lindo de su vida? y mi respuesta es tan sencilla como que me enseño a VIVIR, darte cuenta de una enfermedad que jamas paso por tu cabeza tener es una mezcla de emociones");
    escribir("que no cualquiera entenderia y que muchos se darian por vencidos muy facil, pero despertar todos los dias y sentir tener un compromiso con tu felicidad fue el reto mas grande");
    escribir("empece a sentirme como un ratoncito de laboratorio, porque empezaron las mil maneras de enter el porque dio? pero lo mas lindo no es el porque es entender tu el para que y que proposito tiene en tu vida");
}

function mostrarEspecialistas(){
    let especialistas = ["Mi Neurologo, que lo visito cada 6 meses", "Oncologo", "Genetista", "Neurofotalmologa y muchos mas"];

    escribir("En mi camino encontre mil angeles que me enseñaron que solo era algo mas con lo que tendria que aprender a vivir y que no cambiaria nada en mi vida, sin saber que lo cambiaron todo:");

    for(let i = 0; i < especialistas.length; i++){
        escribir("Esos Angeles Fueron: " + especialistas[i]);
    }
}

function seguirAdelante(creer){
    if(creer){
        escribir("A pesar de mis mil temores y los de mi familia, la resiliencia y las ganas de vivir jamas me han detenido.");
        escribir("Cada día empece a entenderme, quererme, y valorar cada persona y momento de la vida.");
    }else{
        escribir("Han habido momentos  muy difíciles, pero siempre encuentor mil razones para continuar.");
    }
}

function procesoBonito(){
    escribir("desde el 2022 que ella llego a mi, el tiempo ha ido pasando y he tenido dos cirugias donde la segunda me enseño hasta el valor de cuidar mi cabello");

    for(let cirugia = 1; cirugia <= 2; cirugia++){
        escribir("Cirugia " + cirugia + ": solo me han enseñado a ser plenamente feliz.");
    }

    escribir("Linay ha entendido que todo en  la vida se vive y se afronta como desees darle cara, se positivo y nadie se dara cuenta que estas enfermo, .");
    escribir("Schwannomatosis es una enfermedad que genera tumores benignos la mayoria de veces en los nervios, y en este momento tengo mas de 16.");
    escribir("Pero eso es solo un numero porque tu valentia la define tu resiliencia y lo linda que ves la vida asi tengas un amiguito escondido dentro de ti.");

}

function contarHistoria(){

    document.getElementById("historia").innerHTML = "";

    inicioHistoria();
    mostrarEspecialistas();
    seguirAdelante(true);
    procesoBonito();
}