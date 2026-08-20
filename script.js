// Imagem usada quando o colaborador não envia foto
const AVATAR_PADRAO = "https://placehold.co/150x150?text=Foto";

// Elementos principais do formulário e da pré-visualização
const formulario = document.getElementById('formulario-cracha');
const inputFoto = document.getElementById('foto');
const cracha = document.getElementById('cracha');
const estadoVazio = document.getElementById('estado-vazio');
const botaoImprimir = document.getElementById('botao-imprimir');
const mensagemStatus = document.getElementById('mensagem-status');

let fotoEscolhida = null; // vai guardar a foto enviada pelo usuário

// Quando o usuário escolhe uma foto, guardamos ela na variável
inputFoto.addEventListener('change', function () {
  const arquivo = inputFoto.files[0];

  // if/else: só lemos o arquivo se ele existir
  if (arquivo) {
    const leitor = new FileReader();
    leitor.onload = function (evento) {
      fotoEscolhida = evento.target.result;
    };
    leitor.readAsDataURL(arquivo);
  } else {
    fotoEscolhida = null;
  }
});

// Quando o formulário é enviado, montamos o crachá
formulario.addEventListener('submit', function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  // Lê os valores digitados no formulário
  const nome = document.getElementById('nome').value;
  const departamento = document.getElementById('departamento').value;
  const funcao = document.getElementById('funcao').value;
  const matricula = document.getElementById('matricula').value;

  // Escreve os valores dentro do crachá
  document.getElementById('nome-cracha').textContent = nome;
  document.getElementById('funcao-cracha').textContent = funcao;
  document.getElementById('departamento-cracha').textContent = departamento;
  document.getElementById('matricula-cracha').textContent = matricula;

  // if/else: usa a foto enviada, ou o avatar padrão se não houver foto
  const fotoCracha = document.getElementById('foto-cracha');
  if (fotoEscolhida) {
    fotoCracha.src = fotoEscolhida;
  } else {
    fotoCracha.src = AVATAR_PADRAO;
  }

  // Mostra o crachá e o botão de imprimir
  estadoVazio.hidden = true;
  cracha.hidden = false;
  botaoImprimir.hidden = false;
  mensagemStatus.textContent = 'Crachá gerado com sucesso!';
});

// Botão "Limpar" volta tudo ao estado inicial
document.getElementById('botao-limpar').addEventListener('click', function () {
  formulario.reset();
  fotoEscolhida = null;
  cracha.hidden = true;
  botaoImprimir.hidden = true;
  estadoVazio.hidden = false;
  mensagemStatus.textContent = '';
});

// Botão "Imprimir" abre a caixa de impressão do navegador
botaoImprimir.addEventListener('click', function () {
  window.print();
});