body {
    background-image: url('https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif'); /* Gato dançando */
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    font-family: 'Comic Sans MS', cursive; /* Fonte tosca */
    text-align: center;
    color: #00ff00; /* Verde limão */
    margin: 0;
    padding: 20px;
}
h1 {
    font-size: 3em;
    text-shadow: 3px 3px #000;
    margin-bottom: 20px;
}
.container {
    background-color: rgba(0, 0, 0, 0.7); /* Fundo preto semi-transparente */
    padding: 20px;
    border-radius: 10px;
    display: inline-block;
}
label {
    font-size: 1.5em;
    color: #ffff00; /* Amarelo gritante */
    display: block;
    margin: 10px 0;
}
input {
    font-size: 1.2em;
    padding: 10px;
    border: 2px solid #ff00ff; /* Borda rosa choque */
    border-radius: 5px;
    margin-bottom: 10px;
    width: 200px;
}
button {
    background-color: #ff0000; /* Vermelho berrante */
    color: white;
    font-size: 1.5em;
    padding: 15px 30px;
    border: none;
function calcularPeso() {
    const nome = document.getElementById("nome").value;
    const peso = document.getElementById("peso").value;
    const resultado = document.getElementById("resultado");

    if (nome === "" || peso === "") {
        resultado.innerText = "Tá de brincadeira? Coloca o nome e o peso direitinho!";
    } else if (isNaN(peso) || peso <= 0) {
        resultado.innerText = "Peso inválido, véi! Tenta um número maior que zero!";
    } else {
        resultado.innerText = `Olá, ${nome}, você tem ${peso} kg!`;
    }
}