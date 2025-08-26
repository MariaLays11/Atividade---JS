

const nomes = ["Levi", "João", "Maria"];

function verificarNomes(nomes){
    if(nomes.includes (nomes)){

        console.log("Bem Vindo")
    }else{
        console.log("Usuário não encontrado")
    }

}

verificarNomes("Levi", "João", "Maria")