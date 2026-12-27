(() => {
  "use strict";
  const caixas = [...document.querySelectorAll("#jogos .caixa-jogo")];
  const cartoes = [...document.querySelectorAll(".fliper a")];

  function mostra(id) {
    caixas.forEach((c) => {
      c.classList.toggle("fechado", c.id !== id);
      if (c.id === id) c.classList.add("visivel");
    });
    cartoes.forEach((a) =>
      a.getAttribute("href") === "#" + id
        ? a.setAttribute("aria-current", "true")
        : a.removeAttribute("aria-current"),
    );
  }

  caixas.forEach((c) => {
    if (c.id === "atelie") return; // o ateliê já tem o próprio botão de voltar
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn voltar-jogos";
    b.textContent = "Escolher outro jogo";
    b.addEventListener("click", () => {
      mostra("");
      history.replaceState(null, "", "#jogos");
      document.getElementById("jogos").scrollIntoView();
    });
    c.appendChild(b);
  });

  const ehJogo = (id) => caixas.some((c) => c.id === id);

  // captura: abre o jogo antes de o navegador rolar até ele
  document.addEventListener(
    "click",
    (e) => {
      const id = e.target.closest('a[href^="#"]')?.getAttribute("href").slice(1);
      // o ateliê abre em tela cheia pela própria transição
      if (id && id !== "atelie" && ehJogo(id)) mostra(id);
    },
    true,
  );
  addEventListener("hashchange", () => {
    const id = location.hash.slice(1);
    if (id !== "atelie" && ehJogo(id)) mostra(id);
  });

  const inicial = location.hash.slice(1);
  mostra(ehJogo(inicial) ? inicial : "");
  if (ehJogo(inicial)) document.getElementById(inicial).scrollIntoView();
})();
