/* Tarefa:
1. Crie uma variável global unidade = "São Paulo".
2. Crie uma função chamada alterarUnidade.
3. Dentro da função, crie uma nova variável com o mesmo nome (unidade = "SBC") usando let.
4. Execute a função e, depois, dê um console.log na variável global. */

const unidade = 'São Paulo';

function alterarUnidade() {
    let unidade = 'SBC'
}

console.log(unidade);

//O valor global mudou? Explique o resultado.

/* O valor global não muda porque a variável criada dentro da função let tem escopo local. Ela não altera a variável global, mesmo tendo o mesmo nome.   */