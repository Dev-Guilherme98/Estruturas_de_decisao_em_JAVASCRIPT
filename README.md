# Estruturas de decisão em JAVASCRIPT

Comecei o programa em JavaScript sem precisar importar nenhuma biblioteca, pois o comando console.log(), usado para exibir mensagens no console, já faz parte da linguagem. Organizei o código em 6 seções, cada uma demonstrando uma estrutura de decisão diferente:

Seção 1: declaração da variável x com o valor 2 e uso da estrutura condicional if. A condição x % 2 == 0 usa o operador módulo (%), que retorna o resto da divisão por 2. Se o resto for 0, o número é par e o programa exibe a mensagem correspondente.

Seção 2: declaração da variável y com o valor 1 e uso do if para verificar se o número é ímpar. A condição y % 2 == 1 é verdadeira quando o resto da divisão por 2 é 1, e então o programa exibe que y é ímpar.

Seção 3: uso do if com o operador lógico OU (||). As variáveis x = 5 e y = 3 são testadas na condição (x < y) || (x % 2 == 1). Com o operador ||, basta uma das condições ser verdadeira para o bloco executar. Aqui, x não é menor que y, mas é ímpar, então a mensagem é exibida.

Seção 4: uso da estrutura if e else com uma variável. Com x = 1, o programa testa se x é par. Se a condição for verdadeira, exibe "é par". Caso contrário, o else executa e exibe "é ímpar". Como 1 é ímpar, o resultado é "é ímpar".

Seção 5: uso do if e else com duas variáveis e o operador lógico E (&&). Com x = 37 e y = 25, a condição (x > y) && (x % 2 == 0) exige que as duas partes sejam verdadeiras ao mesmo tempo. Como 37 é maior que 25 mas não é par, a condição é falsa e o programa executa o bloco else.

Seção 6: estrutura com if, else if e else, que permite testar mais de duas possibilidades. Com x = 4 e y = 9, o programa verifica se x é maior que y, depois se x é menor que y e, se nenhuma das duas for verdadeira, executa o else (x igual a y). Nesta seção os blocos contêm apenas comentários, servindo como modelo da estrutura.
