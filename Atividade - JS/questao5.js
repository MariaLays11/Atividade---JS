
const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

if (numeros.includes(7)){
    console.log("Está no array")
}else{
    console.log("Não está no array")
}

function MaiorQueCinco(array){

    return array.filter(numeros => numeros > 5)
}

const MaiorQueCinc = MaiorQueCinco(numeros)

console.log("Os maiores que 5:" + MaiorQueCinc)