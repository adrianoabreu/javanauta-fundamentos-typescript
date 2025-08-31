/*
function saudacao(nome: string): string {
    return `Olá, ${nome}! Bem vindo ao Typescript.`
}

console.log(saudacao("Mundo"))
*/

//Sintaxe de Type Annotations no Typescript
let nome: string = "Ana"
let idade: number = 18 // 10 | 10.5 |
let maiorDeIdade: boolean = true 
let numeroGrande: bigint = 929924819481948398329823987n
let simbolo: symbol = Symbol("id")

const senha: symbol = Symbol("senha")
let usuario = {
    nome: "Ana",
    [senha]: "123456"
}
//usuario.nome = "Paulo"
//usuario[senha] = "678910"
console.log(usuario.nome = "Paulo")
console.log(usuario[senha] = "678910")

console.log("----------")

// Explicação sobre Any - Diz para o Typescript que não há tipagem para determinado atributo
// Como se transformasse em atributo javascript e pode dar problema, conforme exemplo abaixo
let a 
let b 
//let a: number 
//let b: number 

a = 10
b = "Texto"
//b = 5

//function soma(primeiroNumero: number, segundoNumero: number) {
function soma(primeiroNumero: any, segundoNumero: any) {
    return primeiroNumero + segundoNumero
}
console.log(soma(a, b))

console.log("----------")

// Exemplo sobre ENUM
// ENUM pode ser tratado como objeto em Typescript, e tem acesso aos metodos de objeto
enum StatusPedido {
    Pendente    = "Pendente",    //0 - é atribuido caso não seja atribuido valor
    Processando = "Processando", //1 - é atribuido caso não seja atribuido valor
    Enviado     = "Enviado",     //2 - é atribuido caso não seja atribuido valor
    Entregue    = "Entregue",    //3 - é atribuido caso não seja atribuido valor
    Devolvido   = "Devolvido",   //4 - é atribuido caso não seja atribuido valor
    Cancelado   = "Cancelado",   //5 - é atribuido caso não seja atribuido valor
}
const pedido: StatusPedido = StatusPedido.Pendente
//const pedido: StatusPedido = StatusPedido["Pendente"]
console.log(pedido)
console.log("----------")

//ENUM misturado
enum Misturado {
    Numero = 10,
    Texto = "Olá"
}

enum TipoUsuario {
    Admin = "Administrador",
    Editor = "Editor",
    Leitor = "Leitor"
}

Object.entries(TipoUsuario).forEach(([chave, valor]) => {
    console.log(chave, valor)
})
console.log("----------")

type TipoMoeda = "BRL" | "USD" | "EUR" | "ARS"

let moeda: TipoMoeda 

moeda = "BRL"
console.log(moeda)

console.log("----------")

//Tipando Funções no Typescript
function somar(primeiroNumero: number, segundoNumero: number): number {
    return primeiroNumero + segundoNumero
}

function saudar(nome: string, saudacao?: string): string {
    return saudacao ? `${saudacao}, ${nome}` : `Olá, ${nome}`
}

console.log(saudar("Ana"))
console.log(saudar("Ana", "Boa tarde"))

console.log("----------")

function valorComDesconto(valor: number, desconto: number = 10): number {
    return valor - (valor * desconto) / 100
}

console.log(valorComDesconto(100))

console.log("----------")

type Multiplicar = (a: number, b: number) => number;
const multiplicar: Multiplicar = (a, b) => {
    return a * b
}
console.log(multiplicar(2, 2))
console.log("----------")

interface TransformarEmMaiusculo {
    (texto: string): string
}
//type Alternativa = (texto: string) => string
//let tornarMaiusculo: Alternativa = (texto) => texto.toUpperCase();

//let tornarMaiusculo: (texto: string) => string = (texto) => texto.toUpperCase();
let tornarMaiusculo: TransformarEmMaiusculo = (texto) => texto.toUpperCase();
console.log(tornarMaiusculo("Olá"))

console.log("----------")

async function buscarDados(): Promise<string>{
    return "Dados Carregados"
}
console.log(buscarDados())

console.log("----------")

function funcaoGenerica<T>(dado: T): T {
    return dado
}
console.log(funcaoGenerica(10))
console.log(funcaoGenerica("Texto"))

console.log("----------")


//Intersection Types - Permite que um tipo tenha propriedades de dois ou mais tipos ao mesmo tempo.
type Usuario = {
    id: number,
    nome: string,
    email: string
}

type Plano = {
    id: number
    nivelDoPlano: "Grátis" | "Básico" | "Premium"
}

type Telefone = {
    telefone?: string
}

//type UsuarioComPlano = Usuario & Plano & Telefone

//const user: UsuarioComPlano = {
const user: Usuario & Plano & Telefone = {
    id: 1,
    nome: "João",
    email: "joao@gmail.com",
    nivelDoPlano: "Básico",
    telefone: "99999-8888"
}

console.log(user)
console.log("----------")

//Tipagem em Arrays e Objetos
const array1: number[] = [1, 2]
const array2: Array<number> = [1, 2, 3]
const array3: Array<string | number | boolean> = ["1", "2", 3, false, true]
const array4: (string | number | boolean)[] = ["1", "2", 3, false, true]

const matriz: number[][] = [
    [1, 2, 3],
    [1, 2, 3]
]

type Usuario1 = {
    nome: string, 
    idade: number,
    email: string,
    telefone?: string
}

//let usuario1: {nome: string, idade: number} = {
let usuario1: Usuario1 = {
    nome: "João",
    idade: 25,
    email: "joao@gmail.com"
}

console.log(usuario1)
usuario1.telefone = "99999-8888"
console.log(usuario1)

