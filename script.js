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

  // Histórico de navegação
  window.addEventListener("popstate", () => {
    abrirPagina(location.hash.slice(1) || "inicio", false);
  });

  // Abre a página indicada na URL
  abrirPagina(location.hash.slice(1) || "inicio", false);

  // Botões de contratação dos serviços
  document.querySelectorAll("[data-service]").forEach(botao => {
    botao.addEventListener("click", () => {
      const servico = botao.dataset.service;

      abrirPagina("contato");

      const seletor = document.getElementById("projeto");

      if (seletor) {
        const opcao = Array.from(seletor.options).find(
          item => item.textContent.trim() === servico
        );

        if (opcao) {
          seletor.value = opcao.value;
        }
      }
    });
  });

  // Formulário de orçamento pelo WhatsApp
  const form = document.getElementById("formContato");

  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();

      const nome = document.getElementById("nome").value.trim();
      const email = document.getElementById("email").value.trim();
      const empresa = document.getElementById("empresa").value.trim();
      const projeto = document.getElementById("projeto").value;
      const mensagem = document.getElementById("mensagem").value.trim();

      if (!nome || !email || !projeto || !mensagem) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
      }

      const texto =
`Olá! Tudo bem? Gostaria de solicitar um orçamento com a TechNova.

━━━━━━━━━━━━━━━━━━
📋 SOLICITAÇÃO DE ORÇAMENTO
━━━━━━━━━━━━━━━━━━

👤 Nome: ${nome}
📧 E-mail: ${email}
🏢 Empresa: ${empresa || "Não informado"}

💼 Serviço desejado:
${projeto}

📝 Sobre meu projeto:
${mensagem}

━━━━━━━━━━━━━━━━━━

Gostaria de receber mais informações sobre valores, prazos e como podemos dar início ao projeto.

Aguardo o retorno!
Obrigado(a) pela atenção.`;

      const link = "https://wa.me/556294672128?text=" +
        encodeURIComponent(texto);

      window.open(link, "_blank");
    });
  }

});
