
document.addEventListener("DOMContentLoaded", () => {

  const abas = document.querySelectorAll(".aba");
  const paginas = document.querySelectorAll(".pagina");

  // ==================================
  // NAVEGAÇÃO ENTRE PÁGINAS
  // ==================================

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
      history.pushState(
        { pagina: nome },
        "",
        `#${nome}`
      );
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // BOTÕES DO MENU

  abas.forEach(aba => {
    aba.addEventListener("click", () => {
      abrirPagina(aba.dataset.page);
    });
  });

  // BOTÕES INTERNOS

  document.querySelectorAll("[data-go]").forEach(botao => {
    botao.addEventListener("click", () => {
      abrirPagina(botao.dataset.go);
    });
  });

  // HISTÓRICO DO NAVEGADOR

  window.addEventListener("popstate", () => {
    abrirPagina(
      location.hash.slice(1) || "inicio",
      false
    );
  });

  // ABRIR PÁGINA PELA URL

  abrirPagina(
    location.hash.slice(1) || "inicio",
    false
  );

  // ==================================
  // ANIMAÇÃO DE ENTRADA TECHNOVA
  // ==================================

  function iniciarIntro() {

    const intro = document.getElementById("intro-technova");
    const circulo = document.querySelector(".intro-circulo");
    const logo = document.querySelector(".logo-marca");

    if (!intro || !circulo || !logo) {
      if (intro) intro.remove();
      return;
    }

    const movimentoReduzido = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Se o visitante preferir menos animações,
    // a introdução desaparece sem movimento.

    if (movimentoReduzido) {
      intro.remove();
      return;
    }

    // Aguarda a animação inicial do círculo.

    setTimeout(() => {

      const circuloRect = circulo.getBoundingClientRect();
      const logoRect = logo.getBoundingClientRect();

      // Centro atual do círculo.

      const circuloX =
        circuloRect.left + circuloRect.width / 2;

      const circuloY =
        circuloRect.top + circuloRect.height / 2;

      // Centro do símbolo N no cabeçalho.

      const logoX =
        logoRect.left + logoRect.width / 2;

      const logoY =
        logoRect.top + logoRect.height / 2;

      // Distância entre os dois elementos.

      const deslocamentoX = logoX - circuloX;
      const deslocamentoY = logoY - circuloY;

      // Escala necessária para o círculo
      // chegar ao tamanho do símbolo do cabeçalho.

      const escala = logoRect.width / circuloRect.width;

      // Movimento do círculo até o logotipo.

      const animacao = circulo.animate(
        [
          {
            transform: "translate(-50%, -50%) scale(1)",
            opacity: 1
          },
          {
            transform:
              `translate(calc(-50% + ${deslocamentoX}px), ` +
              `calc(-50% + ${deslocamentoY}px)) ` +
              `scale(${escala})`,
            opacity: .9
          }
        ],
        {
          duration: 1200,
          easing: "cubic-bezier(.65, 0, .35, 1)",
          fill: "forwards"
        }
      );

      // Quando o círculo chega ao logotipo,
      // o fundo desaparece e revela o site.

      animacao.onfinish = () => {

        const saida = intro.animate(
          [
            { opacity: 1 },
            { opacity: 0 }
          ],
          {
            duration: 450,
            easing: "ease-out",
            fill: "forwards"
          }
        );

        saida.onfinish = () => {
          intro.remove();
        };

      };

    }, 1500);
  }

  iniciarIntro();

  // ==================================
  // CONTRATAÇÃO DE SERVIÇOS E COMBOS
  // ==================================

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

      // Preenche automaticamente a mensagem.

      const mensagem = document.getElementById("mensagem");

      if (mensagem) {

        mensagem.value =
          `Olá! Tenho interesse em contratar: ${servico}.\n\n` +
          `Gostaria de receber mais informações sobre o serviço.`;

        mensagem.focus();

      }

    });

  });

  // ==================================
  // FORMULÁRIO DE ORÇAMENTO
  // ==================================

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

      // MENSAGEM AUTOMÁTICA PARA O WHATSAPP

      const texto =

`Olá! Tudo bem? Gostaria de solicitar um orçamento com a TechNova.

━━━━━━━━━━━━━━━━━━
📋 SOLICITAÇÃO DE ORÇAMENTO
━━━━━━━━━━━━━━━━━━

👤 Nome: ${nome}

📧 E-mail: ${email}

🏢 Empresa: ${empresa || "Não informado"}

💼 Serviço ou combo desejado:
${projeto}

📝 Sobre meu projeto:
${mensagem}

━━━━━━━━━━━━━━━━━━

Gostaria de receber mais informações sobre valores, prazos e como podemos dar início ao projeto.

Aguardo o retorno!

Obrigado(a) pela atenção.`;

      const link =
        "https://wa.me/556294672128?text=" +
        encodeURIComponent(texto);

      window.open(link, "_blank");

    });

  }

});
