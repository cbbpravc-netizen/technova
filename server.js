
// TECHNOVA — Sistema de navegação

const abas = document.querySelectorAll(".aba");
const paginas = document.querySelectorAll(".pagina");

function abrirPagina(nome, atualizarURL = true) {
  const pagina = document.getElementById(nome);

  if (!pagina || !pagina.classList.contains("pagina")) {
    return;
  }

  paginas.forEach(item => {
    item.classList.remove("ativa");
  });

  abas.forEach(aba => {
    aba.classList.remove("ativa");
  });

  pagina.classList.add("ativa");

  const abaAtiva = document.querySelector(
    `.aba[data-page="${nome}"]`
  );

  if (abaAtiva) {
    abaAtiva.classList.add("ativa");
  }

  if (atualizarURL) {
    history.pushState({ pagina: nome }, "", `#${nome}`);
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// Navegação pelas abas
abas.forEach(aba => {
  aba.addEventListener("click", () => {
    abrirPagina(aba.dataset.page);
  });
});

// Botões de navegação internos
document.querySelectorAll("[data-go]").forEach(botao => {
  botao.addEventListener("click", () => {
    abrirPagina(botao.dataset.go);
  });
});

// Botões voltar e avançar do navegador
window.addEventListener("popstate", () => {
  const nome = location.hash.replace("#", "") || "inicio";
  abrirPagina(nome, false);
});

// Abre a página indicada no endereço
const paginaInicial = location.hash.replace("#", "") || "inicio";
abrirPagina(paginaInicial, false);

// Formulário de contato
const form = document.getElementById("formContato");

form.addEventListener("submit", event => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const projeto = document.getElementById("projeto").value;
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !email || !projeto || !mensagem) {
    alert("Preencha todos os campos.");
    return;
  }

  const texto = [
    "Olá! Gostaria de solicitar um orçamento.",
    "",
    `Nome: ${nome}`,
    `E-mail: ${email}`,
    `Projeto: ${projeto}`,
    `Descrição: ${mensagem}`
  ].join("\n");

  // Copia a solicitação para facilitar o envio
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(texto)
      .then(() => {
        alert("Solicitação copiada! Agora você pode enviá-la pelo seu canal de atendimento.");
        form.reset();
      })
      .catch(() => {
        alert("Não foi possível copiar automaticamente. Tente novamente.");
      });
  } else {
    alert("Seu navegador não permite copiar automaticamente. Você pode copiar os dados manualmente.");
  }
});
