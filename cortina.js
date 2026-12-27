/* Cortina "carregando", usada pelo Ateliê e pelo Pintar (visual em transicao-atelie.css) */
const Cortina = (() => {
  "use strict";
  const MAX = 3500; // se as imagens demorarem demais, entra assim mesmo
  const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));

  function cria(id, foto, texto = "") {
    const ov = document.createElement("div");
    ov.id = id;
    ov.setAttribute("aria-hidden", "true");
    new Image().src = foto; // já deixa a imagem carregada antes do clique
    ov.innerHTML = `<img class="ta-foto" src="${foto}" alt="" decoding="async" /><div class="ta-texto"><p>${texto}</p><div class="ta-barra"><i></i></div></div>`;
    ["wheel", "touchmove"].forEach((t) => ov.addEventListener(t, (e) => e.preventDefault(), { passive: false }));
    document.body.appendChild(ov);
    return ov;
  }

  // cobre a tela a partir do ponto (x, y), roda "durante" por baixo e some
  async function passa(ov, { x, y, min, antes, durante }) {
    ov.style.setProperty("--x", x + "px");
    ov.style.setProperty("--y", y + "px");
    ov.style.setProperty("--dur", Math.max(0.2, (min - 300) / 1000) + "s");
    void ov.offsetWidth; // reinicia a animação
    ov.classList.add("abre");
    await Promise.all([espera(min), antes ? Promise.race([antes(), espera(MAX)]) : null]);
    durante();
    ov.classList.add("fecha");
    await espera(650);
    ov.classList.remove("abre", "fecha");
  }

  return { cria, passa };
})();
