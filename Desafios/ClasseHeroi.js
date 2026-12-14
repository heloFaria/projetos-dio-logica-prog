// Classe do Heroi
class Heroi{
	constructor(nomeDoHeroi, idadeDoHeroi, tipoDoHeroi){
    	this.nomeDoHeroi = nomeDoHeroi  
        this.idadeDoHeroi = idadeDoHeroi  
        this.tipoDoHeroi = tipoDoHeroi  
    } 
    
    // Função usando if/else para definir o tipo de ataque baseado no tipo do Heroi 
    atacar(){
    	let tipoDeAtaque
        // converte a entrada para minusculo para evitar erros de digitação 
        const tipo = this.tipoDoHeroi.toLowerCase()

    	if(tipo === "mago"){
        	tipoDeAtaque = "magia"
        } else if(tipo === "ninja"){
        	tipoDeAtaque = "shuriken"
        } else if(tipo === "guerreiro"){
        	tipoDeAtaque = "espada"
        } else if(tipo === "monge"){
        	tipoDeAtaque = "artes marciais"
        } else{
        	console.log("Tente novamente, tipo do Heroi não foi encontrado!")
            return
        }

       	// Saida 
        const mensagemSaida = `O heroi ${this.nomeDoHeroi}, ${this.tipoDoHeroi}, atacou usando ${tipoDeAtaque}`
       	console.log(mensagemSaida)
        return mensagemSaida
    }
}

// testes  
let HeroiNinja = new Heroi("Richard", 23, "Ninja")     
let HeroiGuerreiro = new Heroi("Luisa", 24, "Guerreiro")      
let HeroiMago = new Heroi("Jose", 34, "Mago")    

//console.log(HeroiNinja, HeroiMago, HeroiGuerreiro)  

// testes da função atacar()::
HeroiNinja.atacar()
HeroiGuerreiro.atacar()
HeroiMago.atacar()

// teste de erro
//let HeroiEspadaShin = new Heroi("Valdir", 48, "Espada Shin")
//HeroiEspadaShin.atacar()