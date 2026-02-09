/* Tarefa: Sem rodar no navegador primeiro, escreva o que aparecerá no console em cada linha e o porquê:*/

console.log(setor); //Aparecerá 'Manutenção', pois nesse caso o var tem escopo global e 'vaza' valor, assim não az diferença declara-la antes ou depois de utiliza-la.

console.log(maquina); //Será retornado erro, pois é preciso declarar ela antes de utiliza-la

/* Dica SENAI: No trabalho real, o Hoisting com var causa bugs difíceis de encontrar. O que acontece com o let nesse caso? */