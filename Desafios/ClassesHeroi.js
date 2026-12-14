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

    	if(this.tipoDoHeroi === "Mago"){
        	tipoDeAtaque = "magia"
        } else if(this.tipoDoHeroi === "Ninja"){
        	tipoDeAtaque = "shuriken"
        } else if(this.tipoDoHeroi === "Guerreiro"){
        	tipoDeAtaque = "espada"
        } else if(this.tipoDoHeroi === "Monge"){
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
HeroiGuerreiro.atacar()
HeroiMago.atacar()
HeroiNinja.atacar()

// teste de erro
//let HeroiEspadaShin = new Heroi("Valdir", 48, "Espada Shin")
//HeroiEspadaShin.atacar()