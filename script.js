
document.addEventListener("DOMContentLoaded", () => {

  const abas = document.querySelectorAll(".aba");
  const paginas = document.querySelectorAll(".pagina");

  function abrirPagina(nome, atualizarURL = true) {
    const pagina = document.getElementById(nome);

    if (!pagina) return;

    paginas.forEach(item => item.classList.remove("ativa"));
    abas.forEach(item => item.classList.remove("ativa"));

    pagina.classList.add("ativa");

    const aba = document.querySelector(
      `.aba[data-page="${nome}"]`
    );

    if (aba) aba.classList.add("ativa");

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

  // Navegação pelos botões internos
  document.querySelectorAll("[data-go]").forEach(botao => {
    botao.addEventListener("click", () => {
      abrirPagina(botao.dataset.go);
    });
  });

  // Navegação pelo histórico
  window.addEventListener("popstate", () => {
    abrirPagina(location.hash.slice(1) || "inicio", false);
  });

  // Abre a página indicada na URL
  abrirPagina(location.hash.slice(1) || "inicio", false);

  // Formulário de orçamento pelo WhatsApp
  const form = document.getElementById("formContato");

  if (form) {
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

      const texto = `Olá! Gostaria de solicitar um orçamento pela TechNova.

Nome: ${nome}
E-mail: ${email}
Projeto: ${projeto}
Descrição: ${mensagem}`;

      const link = "https://wa.me/556294672128?text=" +
        encodeURIComponent(texto);

      window.open(link, "_blank");
    });
  }

});
