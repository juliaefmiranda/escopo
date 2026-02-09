for (var i = 0; i < 5; i++) {
    // processando...
}
console.log("O valor final de i é: " + i);

/*Tarefa: No código abaixo, a variável i "vaza" para fora do loop?
Como você alteraria o código para garantir que o contador i só exista dentro do laço for? */ 

// Sim, ela vaza pois o var não respeita escopo de bloco, e o for não cria um escopo para var, por isso o i ainda existe fora do loop.