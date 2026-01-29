console.log('Calculo do imc')

function calcularIMC (peso, altura) {
    let resultado = Number(peso) / (Number(altura) * Number(altura))
    
    return resultado.toFixed(2)
}

console.log(calcularIMC('90' , 1.90))