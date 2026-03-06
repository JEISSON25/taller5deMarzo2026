function iniciarHistoria(nombre) {
    console.log("Mi nombre es " + nombre + " y las 3 etapas mas bonitas que me ha marcado en mi vida son:");
}

function contarEtapas(etapas) {
    for (let i = 0; i < etapas.length; i++) {
        console.log("Etapa " + (i + 1) + ": " + etapas[i]);
    }
}

function momentoEspecial(anio, anioActual) {
    if (anioActual - anio > 5) {
        console.log("Ese momento tiene un par de años, pero todavía lo recuerdo con mucha alegría.");
    } else {
        console.log("Ese momento fue reciente, y me saca una sonrisa cada vez que lo recuerdo.");
    }
}

function finalHistoria() {
    console.log("La vida está llena de momentos lindos que quedan marcados para siempre, y cada dia hay nuevas historias por contar.");
}

let nombre = "Jhoyder Guerrero";
let etapas = [
    "Cuando me gradué del colegio y le entregué el diploma a mi abuela.",
    
    "Tambien cuando conocí mis primeros amigos en el TdeA que comparten la misma pasión por la tecnología.",
    
    "Y por ultimo cuando programé mi primer codigo.",
    
   
];

iniciarHistoria(nombre);
contarEtapas(etapas);
momentoEspecial(2022, 2025);
finalHistoria();
