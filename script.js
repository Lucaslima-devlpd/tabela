document.getElementById("formulario").addEventListener("submit", function(e) {
  e.preventDefault();
  
  const nome = document.getElementById("nome").value;
  const telefone = document.getElementById("telefone").value;
  
  document.getElementById("resultado").innerText = 
    `Nome: ${nome}, Telefone: ${telefone}`;
});

