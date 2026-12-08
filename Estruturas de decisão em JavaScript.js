// Estruturas de decisão em JavaScript

// 1. Uma variável em que x é um número par
var x = 2;
if (x % 2 == 0) {
    console.log("a variável x é um número par!")
}

// 2. Uma variável em que y é um número ímpar
var y = 1;
if (y % 2 == 1) {
    console.log("a variável y é um número ímpar!")
}

// 3. Estrutura condicional IF e operadores lógicos
var x = 5; 
var y = 3;

if((x < y)||(x % 2 == 1)){
    console.log("x é maior que y OU x é um número ímpar")
}

// 4. Estrutura condicional IF e ELSE com uma variável
    var x = 1;

    if(x % 2 == 0){
        console.log(x, "é par")
    }
    else{
        console.log(x, "é ímpar")
    }

// 5. Estrutura condicional IF e ELSE com duas variáveis
    var x = 37;
    var y = 25;

    if((x > y) && (x % 2 ==0)){
        console.log(x, "x é maior que y e x é par")
    }
    else{
        console.log(x, "x é menor que y")
        console.log(x, "x é ímpar")
    }

// 6. Estrutura condicional IF e ELSE IF
var x = 4;
var y = 9;

if (x > y) {
    // executa se condição 1 for verdadeira
} else if (x < y) {
    // executa se condição 2 for verdadeira
} else {
    // executa se nenhuma das anteriores for verdadeira
}
