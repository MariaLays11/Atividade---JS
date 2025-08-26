
const idades = [11, 14, 19, 20, 16, 21];

function MaiorDeIdade (array){

    return array.filter (idade => idade >= 18)

}

const jogadoresMaiores = MaiorDeIdade(idades);

console.log("Os jogadores maiores de idade tem:" + jogadoresMaiores)

