document.getElementById("form-contato").addEventListener("submit", function(event) {
  event.preventDefault(); // evita recarregar a página

const nome = document.getElementById("nome").value;
const telefone = document.getElementById("telefone").value;

const tabela = document.getElementById("agenda");
const novaLinha = tabela.insertRow();

const celulaNome = novaLinha.insertCell(0);
const celulaTelefone = novaLinha.insertCell(1);

celulaNome.textContent = nome;
celulaTelefone.textContent = telefone;

  // limpa os campos
document.getElementById("form-contato").reset();
});

