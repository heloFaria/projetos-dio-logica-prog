// Crie uma função que recebe como parâmetro a quantidade de vitórias e derrotas de um jogador
// Depois disso retorne o resultado para uma variável, o saldo de Rankeadas deve ser feito através do calculo (vitórias - derrotas)

// Variaveis com exemplos
let vitorias = 115, derrotas = 90

// Função na variavel
let nivelRankeada = saldoDasPartidas(vitorias, derrotas)

// função do saldo de Rankeadas
function saldoDasPartidas(vitorias, derrotas){
    let saldoRankeadas = (vitorias - derrotas)
    let nivelRankeada
    
    if(saldoRankeadas <= 10){
    	nivelRankeada = "Ferro"
    } else if(saldoRankeadas <= 20){
    	nivelRankeada = "Bronze"
    } else if(saldoRankeadas <= 50){
    	nivelRankeada = "Prata"
    } else if(saldoRankeadas <= 80){
    	nivelRankeada = "Ouro"
    } else if(saldoRankeadas <= 90){
    	nivelRankeada = "Diamante"
    } else if(saldoRankeadas <= 100){
		nivelRankeada = "Lendário"    
    } else{
    	nivelRankeada = "Imortal"
    }
    
    return nivelRankeada
}

// Saída
console.log("O héroi tem o saldo de " + vitorias, "vitorias e está no nível " + nivelRankeada)
