var agora = new Date()
var diasem = agora.getDay()
/*
0 = dom
1 = seg
2 = ter
3 =  qua
4 =  qui
5 =  sex
6 =  sab
 */
console.log (diasem)

switch (diasem) {
    case 0:
        console.log('domigo')
        break
    case 1:
        console.log('segunda')
        break
    case 2:
        console.log('terca')
        break
    case 3:
        console.log('quarta')
        break
    case 4:
        console.log('quinta')
        break
    case 5:
        console.log('sexta')
        break
    case 6:
        console.log('sabado')
        break
    default:
        console.log('erro dia invalido')
}
