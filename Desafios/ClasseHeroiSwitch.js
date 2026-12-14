// Classe do Heroi
class Heroi{
	constructor(nomeDoHeroi, idadeDoHeroi, tipoDoHeroi){
    	this.nomeDoHeroi = nomeDoHeroi  
        this.idadeDoHeroi = idadeDoHeroi  
        this.tipoDoHeroi = tipoDoHeroi  
    } 
    
    // Função usando Switch para definir o tipo de ataque baseado no tipo do Heroi 
    atacar(){
    	let tipoDeAtaque
        // converte a entrada para minusculo para evitar erros de digitação 
        const tipo = this.tipoDoHeroi.toLowerCase();
        
        switch(tipo){
        	case "mago":
            tipoDeAtaque = "magia";
            break;
            
            case "ninja":
            tipoDeAtaque = "shuriken";
            break;
            
            case "guerreiro":
            tipoDeAtaque = "espada";
            break;
            
            case "monge":
            tipoDeAtaque = "artes marciais";
            break;
            
            default:
            	console.log("Tente novamente, heroi não encontrado!");
            return;
        }
    
       	// Saida 
        const mensagemSaida = `O heroi ${this.nomeDoHeroi}, ${tipo}, atacou usando ${tipoDeAtaque}`
       	console.log(mensagemSaida)
        return mensagemSaida
    }
}

// testes  
let HeroiNinja = new Heroi("Richard", 23, "NINJA")     
let HeroiGuerreiro = new Heroi("Luisa", 24, "Guerreiro")     
//let HeroiMonge = new Heroi("Guilherme", 38, "Monge") 
//let HeroiMago = new Heroi("Jose", 34, "Mago")    
//console.log(HeroiNinja, HeroiMago, HeroiGuerreiro) 

// testes da função atacar()::
HeroiNinja.atacar()
HeroiGuerreiro.atacar()
//HeroiMonge.atacar()
//HeroiMago.atacar()

// teste de erro//default
//let HeroiEspadaShin = new Heroi("Valdir", 48, "Espadachim")
//HeroiEspadaShin.atacar()