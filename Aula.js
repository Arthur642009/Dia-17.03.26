const prompt = require("prompt-sync")();

// let Gasolina = 6.29;
// let Diesel = 6.18;
// let Etanol = 4.28;
// let GastoVeiculo = 8.0;
// let Distancia = 100;

// let Combustivel = prompt("Qual o Combustivel usado: ");
// if (Combustivel === "Gasolina")
//     {
//   let GastoViagem1 = Distancia / GastoVeiculo;
//   let ValorViagem1 = GastoViagem1 * Gasolina;
//   console.log(
//     "Foram gastos " + GastoViagem1.toFixed(2) + "Litros de Gasolina"
// );
//     console.log ("Na  viagem foi gasto " + ValorViagem1.toFixed(2) + "Reais")
//     }
// else if (Combustivel === "Etanol")
//     {
//   let GastoViagem2 = Distancia / GastoVeiculo;
//   let ValorViagem2 = GastoViagem2 * Etanol;
//     console.log(
//     "Foram gastos " + GastoViagem2.toFixed(2) + "Litros de Etanol"
// );
//     console.log ("Na  viagem foi gasto " + ValorViagem2.toFixed(2) + "Reais")
//     }
// else if (Combustivel === "Diesel"){
//      let GastoViagem3 = Distancia / GastoVeiculo;
//   let ValorViagem3 = GastoViagem3 * Diesel;
//     console.log(
//     "Foram gastos " + GastoViagem3.toFixed(2) + "Litros de Diesel"
// );
//     console.log ("Na  viagem foi gasto " + ValorViagem3.toFixed(2) + "Reais")
// }

//Exercicio 1 

let nota1 = Number(prompt("Coloque sua primeira nota do trimestre: "));
let nota2 = Number(prompt("Coloque sua segunda nota do trimestre:"));
let nota3 = Number(prompt("Coloque sua terceira nota do trimestre:"));

let media = (nota1 + nota2 + nota3) / 3;

if (media < 5) {
  console.log(
    "Sua média menor que 5, você está reprovado, valor da nota: " + media.toFixed(2)
  );
} else if (media >= 5 && media < 7) {
  console.log(
    "Sua média foi entre 5 e 7, você está de recuperação, valor da nota: " +
      media.toFixed(2)
  );
} else if (media >= 7 && media < 10) {
  console.log(
    "Sua Média foi acima de 7, passou de trimestre, valor da nota: " + media.toFixed(2)
  );
}

//Exercicio 2

let peso = Number(prompt("Coloque seu peso: "));
let altura = Number(prompt("Coloque sua altura: "));

let IMC = peso /(altura * altura);

if(IMC < 18.5){
    console.log("Você está abaixo do peso, IMC: " + IMC);
}
else if (IMC >= 18.5 && IMC < 25){
    console.log("Seu peso está normal, IMC: " + IMC);
}
else if (IMC >= 25 && IMC < 30){
    console.log("Você está acima do peso, IMC: " + IMC);
}
else if (IMC > 40){
    console.log("Você está obeso, IMC: " + IMC);
}

// Exercicio 3

let preco = Number(prompt("\nDigite o preço do produto: "));
let codigo = Number(prompt("\nEscolha a forma de pagamento:\n 1 - Débito (10% desconto)\n 2 - Dinheiro ou PIX (15% desconto)\n 3 - 2x sem juros \n 4 - Acima de 2x (10% juros)\n Digite o código: "));

let valorFinal;

if (codigo === 1) {
    valorFinal = preco * 0.90;
} else if (codigo === 2) {
    valorFinal = preco * 0.85;
} else if (codigo === 3) {
    valorFinal = preco / 2 ;

} else if (codigo === 4) {
    valorFinal = preco * 1.10;
} else {
    console.log("\n Código inválido!");
}

if (valorFinal) {
    console.log("Valor a pagar: R$: $" + valorFinal.toFixed(2));
}