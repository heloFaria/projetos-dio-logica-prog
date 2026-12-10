// Desafio - Classificador de nível de Herói:::
// Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói
// Depois utilize uma estrutura de decisão para apresentar

// Variaveis
let nomeHeroi = "Julia", quantidadeDeXp = 12000, nivelHeroi

// teste das variaveis
console.log("Nome: " + nomeHeroi)
console.log("Xp: " + quantidadeDeXp)

if(quantidadeDeXp <= 1000){
	// Ferro
    nivelHeroi = "Ferro"
    console.log("Nivel: " + nivelHeroi)
} else if(quantidadeDeXp <= 2000){
	// Bronze
    nivelHeroi = "Bronze"
    console.log("Nivel: " + nivelHeroi)
} else if(quantidadeDeXp <= 5000){
	// Prata
    nivelHeroi = "Prata"
    console.log("Nivel: " + nivelHeroi)
} else if(quantidadeDeXp <= 7000){
	// Ouro
    nivelHeroi = "Ouro"
    console.log("Nivel: " + nivelHeroi)
} else if(quantidadeDeXp <= 8000){
	// Platina
    nivelHeroi = "Platina"
    console.log("Nivel: " + nivelHeroi)
} else if(quantidadeDeXp <= 9000){
	// Ascendente
    nivelHeroi = "Ascendente"
    console.log("Nivel: " + nivelHeroi)
} else if(quantidadeDeXp <= 10000){
	// Imortal
    nivelHeroi = "Imortal"
    console.log("Nivel: " + nivelHeroi)
} else if(quantidadeDeXp >= 10001){
	// Radiante
    nivelHeroi = "Radiante"
    console.log("Nivel: " + nivelHeroi)
} else {
	console.log("Tente de novo")
}

// Saída
console.log("O herói do nome é " + nomeHeroi, "e está no nível: " + nivelHeroi)