// 1. Usando var (forma mais antiga)

var idade = 25;
var nome = "Maria";
var estudante = true;

// 2. Usando let (introduzido no ES6)
let idade = 25;
let nome = "Maria";
let estudante = true;

// 3. Usando const (para valores constantes)
const PI = 3.14159;
const NOME_EMPRESA = "TechSolutions";

//Tipos de Dados em JavaScript
// 1. Tipos primitivos
Number (Número)
//Representa tantos números inteiros quanto números decimais.
let idade = 25;
let altura = 1.75;
let temperatura = -5;

String (Texto)
//Representa sequências de caracteres (texto)
let nome = "João";
let sobrenome = 'Silva';
let endereco = 'Rua das Flores, 123';

Boolean (Booleano)
//Representa valores lógicos: verdadeiro (true) ou falso (false)
let estudante = true
let aprovado = false;
Undefined
//Representa uma variável que foi declarada mas não recebeu um valor.
let cidade;
Null
//Representa a ausência intencional de valor.
let telefone = null;
console.log(telefone);

//2. Tipos Complexos
// Array (Vetor)
// Coleção ordenadas de valor .
let frutas = ["maçã", "banana", "laranja"];
let num,eros = [1, 2, 3, 4, 5];
let misturado = [1, "dois", true, null];

//objeto
// Coleção de pares chave-valor
let pessoa = {
nome:"Ana",
idade: 30,
profissao: "Desenvolvedora"
};

//Verificando o Tipo de uma variável

let idade = 25;
console.log(typeof idade);

let nome = "Maria";
console.log(typeof nome);

let ativo = (true);
consdole.log(typeof ativo);


//Conversão entre Tipos

let numeroTexto = "42";
let número = Number(numeroTexto);
console.log(typeof número);

let numero1 = parseInt(numeroTexto);
let numero2 = parseFloat(numeroTexto);

let numero = 42;
let texto = String(numero);

let texto2 = numero.toString();

let valor = 1;
let booleano = Boolean(valor)


//Exemplo Prático: Calculadora de Idade

const anoAtual = 2026;
let anoNascimento = 1990;
let idade = anoAtual - anoNascimento;
//console.log("Você tem " + idade + " anos."); ==> versão antiga
console.log (`Você tem ${idade} anos.`); // versão atual 


//Exemplo Prático: Calculadora de média de notas
let nota1 = 8.5;
let nota2 = 7.0;
let nota3 = 9.5;

let média = (nota1 + nota2 + nota3)/3;
console.log (`A sua média é ${média.toFixed(1)}.`);

let pontos = 100;
console.log (`Pontuação inicial : ${pontos}`);

pontos += 50;
console.log(`Pontuação ao ganhar 50 pontos: ${pontos}`);

pontos -= 30;
console.log(`Pontuação após perder 30 pontos: ${pontos}`);