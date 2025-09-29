let num = [5, 8, 2, 9, 3]
num.push(1)
num.sort()
console.log(num)
console.log(`o vetor tem ${num.length} posicoes`)
console.log(`o primeiro valor do vetor ${num[0]}`)

let pos = num.indexOf(8)   //busca valores no vetor
if (pos== -1){
    console.log(`o valor nao foi encontrado!`) 
}else {
    console.log(`O VALOR ESTA NA POSICAO ${pos}`)
}
 