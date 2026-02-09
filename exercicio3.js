/* Tarefa: Corrija o código abaixo para que ele funcione sem erros:

function verificarClima(temp) {
    if (temp > 30) {
        let mensagem = "Alerta: Temperatura Alta!";
    } else {
        let mensagem = "Temperatura Normal.";
    }
    console.log(mensagem); // Erro aqui!
}
verificarClima(32); */

let mensagem = '';

function verificarClima(temp) {
    if (temp > 30) {
        mensagem = 'Alerta: Temperatura Alta!'
    } else {
        mensagem = 'Temperatura Normal.';
    }

    console.log(mensagem);
}
verificarClima(32);