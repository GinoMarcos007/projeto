var agora = new Date()
var hora = agora.getHours()
console.log (`agora sao exatamente ${hora} horas`)
if (hora < 12){
    console.log ('bom dia')
} else if (hora <= 18) {
    console.log('boa tarde')
} else if (hora <= 22) {
    console.log ('boa noite')
} else {
    console.log ('boa madrugada')
}
    
