const curiosidades = [
    "O Brasil está entre os maiores produtores de alimentos do mundo.",
    "O plantio direto ajuda a conservar o solo e reduzir a erosão.",
    "Drones podem monitorar grandes áreas agrícolas em poucos minutos.",
    "A agricultura de precisão reduz desperdícios de água e fertilizantes.",
    "A preservação das matas ciliares protege rios e nascentes."
];

function mostrarCuriosidade(){

    const numero = Math.floor(
        Math.random() * curiosidades.length
    );

    document.getElementById("curiosidade").innerHTML =
        curiosidades[numero];
}