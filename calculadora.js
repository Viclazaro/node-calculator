console.log('Bem vindo a Calculadora');

// entrada usuario

const readline = require('node:readline');

const rl = readline.createInterface({
  input: process.stdin, // Define a entrada (teclado/terminal)
  output: process.stdout, // Define a saída (console)
});

function iniciarCalculadora() {

// Faz a pergunta e espera pela resposta do usuário

rl.question(` 1 - Multiplicação \n 2 - Divisão \n 3 - Soma \n 4 - Subtração \n`, opcaoEscolhida => {
  console.log(`Você selecionou a opção ${opcaoEscolhida}!`);



 //recebe primeiro numero
rl.question('Digite um número decimal \n Ps: use ponto \n' , (primeiroDigito) => {
  // Converte a string para float ou int com parseInt
  const primeiroNumero = parseFloat(primeiroDigito);
  


 //recebe segundo numero
rl.question('Digite outro número decimal \n Ps: use ponto \n' , (segundoDigito) => {
  // Converte a string para float ou int com parseInt
  const segundoNumero = parseFloat(segundoDigito);
    
switch(opcaoEscolhida){
    case '1':
        console.log(`Resultado: ${primeiroNumero * segundoNumero}`);
        break;

    case '2':
        divisao = primeiroNumero / segundoNumero;
        console.log(`Resultado: ${divisao}`); 
        break;

    case '3':
        soma = primeiroNumero + segundoNumero;
        console.log(`Resultado: ${soma}`);
        break;

    case '4':
        subtracao = primeiroNumero - segundoNumero;
        console.log(`Resultado: ${subtracao}`);
        break;

    default:
        console.log("Opção inválida");
}

console.log('\n-------------------\n');
iniciarCalculadora();

            });

        });

    });

}

iniciarCalculadora();