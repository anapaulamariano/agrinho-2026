function calcular() {

    let litros = Number(document.getElementById("agua").value);

    let economia = litros * 0.3;

    document.getElementById("resultado").innerHTML =
        `Você pode economizar aproximadamente ${economia.toFixed(1)} litros de água por dia utilizando técnicas sustentáveis.`;
}