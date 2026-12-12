// Elementos do chat

const formulario = document.querySelector(".campo-mensagem form");

const campoTexto = document.querySelector(".campo-mensagem input");

const apresentacao = document.querySelector(".apresentacao-isis");

// Criar área de mensagens

const historicoMensagens = document.createElement("div");

historicoMensagens.classList.add("historico-mensagens");

// Inserir o histórico antes do campo de mensagem

apresentacao.insertAdjacentElement("afterend", historicoMensagens);

// Função para exibir uma mensagem do usuário

function adicionarMensagemUsuario(texto) {

    const mensagem = document.createElement("div");

    mensagem.classList.add("mensagem-usuario");

    const paragrafo = document.createElement("p");

    paragrafo.textContent = texto;

    mensagem.appendChild(paragrafo);

    historicoMensagens.appendChild(mensagem);

}

// Evento de envio do formulário

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const texto = campoTexto.value.trim();

    if (texto === "") {
        return;
    }

    adicionarMensagemUsuario(texto);

    campoTexto.value = "";

});

// Função para exibir uma mensagem da Isis

function adicionarMensagemIsis(texto) {

    const mensagem = document.createElement("div");

    mensagem.classList.add("mensagem-isis");

    const titulo = document.createElement("h3");

    titulo.textContent = "Isis AI";

    const paragrafo = document.createElement("p");

    paragrafo.textContent = texto;

    mensagem.appendChild(titulo);

    mensagem.appendChild(paragrafo);

    historicoMensagens.appendChild(mensagem);

}