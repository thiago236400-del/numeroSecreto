let listaDeNumerosSorteados = [];
let NumeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;


function exibirTextoNaTela(tag, texto) {
    let  campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2} );
}

function exibirmensagemInicial() {
        exibirTextoNaTela('h1', 'jogo do numero secreto');
        exibirTextoNaTela('p', 'escolha um numero entre 1 e 10');
}

exibirTextoNaTela('h1', 'jogo do numero secreto');
exibirTextoNaTela('p', 'escolha um numero entre 1 e 10');

function verificarChute() {
    let chute = document.querySelector('input').value;
    
    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
                exibirTextoNaTela('p', mensagemTentativas);
                document.getElementById('reiniciar').removeAttribute('disabled');
        } else {
                if (chute > numeroSecreto) {
                        exibirTextoNaTela('p', 'O número secreto é menor');
                } else {
                        exibirTextoNaTela('p', 'O número secreto é maior');
                }
                tentativas++; 
                limparCampo();
        }
}

//Código omitido
function gerarNumeroAleatorio() {
   let NumeroEscolhido = parseInt(Math.random() * NumeroLimite + 1 );
   let quantidadeDeElementosNaLista = listaDeNumerosSorteados.lengt;

   if (quantidadeDeElementosNaLista == NumeroLimite) {
        listaDeNumerosSorteados = [];
   }
   if (listaDeNumerosSorteados.includes(NumeroEscolhido)) { 
        return gerarNumeroAleatorio();
   } else {
        listaDeNumerosSorteados.push(NumeroEscolhido);
        console.log(listaDeNumerosSorteados)
        return NumeroEscolhido
   }
  
}


function limparCampo() {
        chute =  document.querySelector ('input');
        chute.value = '';
}

function reiniciarJogo() {
        numeroSecreto = gerarNumeroAleatorio();
        limparCampo();
        tentativas=1;
        exibirmensagemInicial();
        documen.getElementById('reiniciar').setAttriubute ('disabled', true);
}