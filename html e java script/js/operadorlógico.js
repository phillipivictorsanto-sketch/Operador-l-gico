function calcularNaTela() {

    const inputNumero01 = document.getElementById('numero01')
    const inputNumero02 = document.getElementById('numero02')
    const inputOperador = document.getElementById('operador')
    const telaResultado = document.getElementById('tela-resultado')

    let n1 = Number(inputNumero01.value)
    let n2 = Number(inputNumero02.value)
    let op = inputOperador.value
    let resultado = 0

    if (op == "+") {
        resultado = n1 + n2
        telaResultado.innerHTML = 'O resultado da Soma é: ' + resultado
    }
    
    else if (op == "-") {
        resultado = n1 + n2
        telaResultado.innerHTML = 'O resultado da Subtração é: ' + resultado
    }

    else if(op == "*") {
        resultado = n1 + n2
        telaResultado.innerHTML = 'O resultado da Mutiplicação é: ' + resultado
    }

    else if(op == "/") {
        resultado = n1 + n2
        telaResultado.innerHTML = 'O resultado da Divisão é: ' + resultado
    }
}