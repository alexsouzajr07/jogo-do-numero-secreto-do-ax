let numeroSorteado = [];
let numeroSecreto = gerarNumeroAleatorio();
console.log(numeroSecreto);
let tentativas = 0;

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1})
}
function exibirMenssagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do AX');
    exibirTextoNaTela('p', 'Escolha um número de 1 a 100.');
}
exibirMenssagemInicial()

function verificarChute() {
    let chute = document.querySelector('input').value;
    tentativas++;
    let palavraTentativa = tentativas == 1 ? 'tentativa' : 'tentativas';
    let menssagemTentativa = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}`
    if(chute == numeroSecreto){
        exibirTextoNaTela('h1', 'Acertou!');
        exibirTextoNaTela('p', menssagemTentativa);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else if (chute > numeroSecreto){
        exibirTextoNaTela('p', 'O número secreto é menor!');
        limparCampo()
    }
    else{
        exibirTextoNaTela('p', 'O número secreto é maior');
        limparCampo()
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * 100 + 1);
    let quantidadeElementos = numeroSorteado.length;
    
    if (quantidadeElementos == 4){
        numeroSorteado = [];
    }
    if(numeroSorteado.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    } else{
        numeroSorteado.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function novoJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 0;
    exibirMenssagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}
