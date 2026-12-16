/* Ateliê em tela cheia: ao clicar em "Ateliê" no menu Jogos, uma cortina rosa "carrega" por cima do site e,
   por baixo dela, o Ateliê vira uma página própria que ocupa a tela toda. O botão "Voltar ao site"
   (ou a tecla Esc, ou o voltar do navegador) fecha com outra cortina e devolve você ao ponto onde estava. */
(() => {
  "use strict";
  const alvo = document.getElementById("atelie");
  const links = document.querySelectorAll('a[href="#atelie"]');
  if (!alvo || !links.length) return;

  const h = document.documentElement;
  const poucoMov = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MAX = 3500; // se as imagens demorarem demais, entra assim mesmo
  const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));

  // cortina rosa
  const ov = document.createElement("div");
  ov.id = "transAtelie";
  ov.setAttribute("aria-hidden", "true");
  const FOTO = "img/transicao-atelie.webp?v=3";
  new Image().src = FOTO; // já deixa a imagem da transição carregada antes do clique
  ov.innerHTML = `<img class="ta-foto" src="${FOTO}" alt="" decoding="async" /><div class="ta-texto"><p></p><div class="ta-barra"><i></i></div></div>`;
  const txt = ov.querySelector("p");
  document.body.appendChild(ov);
  const trava = (e) => e.preventDefault();
  ov.addEventListener("wheel", trava, { passive: false });
  ov.addEventListener("touchmove", trava, { passive: false });

  // botão de voltar
  const voltar = document.createElement("button");
  voltar.type = "button";
  voltar.className = "btn amarelo at-voltar";
  voltar.innerHTML = '<span class="seta" aria-hidden="true">←</span><span>Voltar</span>';
  voltar.setAttribute("aria-label", "Voltar ao site");
  voltar.title = "Voltar ao site";
  document.body.appendChild(voltar);

  // botãozinho no pé da imagem (só aparece em tela larga, onde a imagem ocupa a tela toda): leva às roupas
  const dica = document.createElement("button");
  dica.type = "button";
  dica.className = "at-dica";
  dica.innerHTML = '<span>👗 Escolher o look</span><span aria-hidden="true">▼</span>';
  document.getElementById("atCena")?.appendChild(dica);
  dica.addEventListener("click", () => {
    const meta = alvo.querySelector(".titulo-atelie") || alvo.querySelector(".at-abas");
    if (!meta) return;
    const topo = alvo.scrollTop + meta.getBoundingClientRect().top - alvo.getBoundingClientRect().top - 8;
    alvo.scrollTo({ top: Math.max(0, topo), behavior: poucoMov ? "auto" : "smooth" });
  });

  const carregaImagens = () => {
    const proms = [];
    alvo.querySelectorAll("img").forEach((img) => {
      img.loading = "eager";
      if (!img.complete) proms.push(new Promise((ok) => { img.addEventListener("load", ok, { once: true }); img.addEventListener("error", ok, { once: true }); }));
    });
    ["img/cenas/closet.webp", "img/atelie/look-basico.webp", "img/atelie/cabelo-frente.webp"].forEach((s) => proms.push(new Promise((ok) => { const i = new Image(); i.onload = i.onerror = ok; i.src = s; })));
    return Promise.all(proms);
  };

  // enquanto o Ateliê está aberto, o resto do site não recebe foco do teclado
  let travados = [];
  const bloqueia = (sim) => {
    if (!sim) { travados.forEach((el) => { el.inert = false; }); travados = []; return; }
    const poupa = ".musica,.vol,.faixas,#transAtelie,.at-voltar,#confete,#flutuantes,script,#topoBtn";
    for (let no = alvo; no && no !== document.body; no = no.parentElement) {
      [...no.parentElement.children].forEach((irmao) => { if (irmao !== no && !irmao.matches(poupa) && !irmao.inert) { irmao.inert = true; travados.push(irmao); } });
    }
  };

  let aberto = false, ocupado = false, empurrou = false, yAntes = 0;

  const vaiPara = (y) => {
    const ant = h.style.scrollBehavior;
    h.style.scrollBehavior = "auto";
    window.scrollTo(0, y);
    h.style.scrollBehavior = ant;
  };

  // cortina: cobre a tela, roda "acao" por baixo dela e some
  const transita = async (texto, min, x, y, acao) => {
    ocupado = true;
    txt.textContent = texto;
    ov.style.setProperty("--x", x + "px");
    ov.style.setProperty("--y", y + "px");
    ov.style.setProperty("--dur", Math.max(0.2, (min - 300) / 1000) + "s");
    void ov.offsetWidth; // reinicia a animação
    ov.classList.add("abre");
    await Promise.all([espera(min), acao.antes ? Promise.race([acao.antes(), espera(MAX)]) : null]);
    acao.durante();
    ov.classList.add("fecha");
    await espera(650);
    ov.classList.remove("abre", "fecha");
    ocupado = false;
  };

  const entra = () => {
    alvo.style.transition = "none";
    alvo.classList.add("visivel", "at-tela");
    alvo.style.transitionDelay = "0s";
    h.classList.add("at-cheia");
    alvo.scrollTop = 0;
    void alvo.offsetWidth;
    alvo.style.transition = "";
    bloqueia(true);
    aberto = true;
    alvo.setAttribute("tabindex", "-1");
    alvo.focus({ preventScroll: true });
    alvo.classList.remove("atelie-entra");
    void alvo.offsetWidth;
    alvo.classList.add("atelie-entra");
    setTimeout(() => alvo.classList.remove("atelie-entra"), 800);
  };

  const sai = () => {
    alvo.classList.remove("at-tela", "atelie-entra");
    h.classList.remove("at-cheia");
    bloqueia(false);
    aberto = false;
    vaiPara(yAntes);
    (document.getElementById("jogosLink") || document.body).focus?.({ preventScroll: true });
  };

  const abre = (e) => {
    e.preventDefault();
    if (ocupado || aberto) return;
    yAntes = window.scrollY; // guarda onde você estava, para voltar para o mesmo ponto
    // fecha o menu (celular) e a lista de jogos
    document.getElementById("menu")?.classList.remove("aberto");
    document.getElementById("jogosItem")?.classList.remove("aberto");
    if (!empurrou && location.hash !== "#atelie") { history.pushState({ atelie: 1 }, "", "#atelie"); empurrou = true; }
    if (poucoMov) { entra(); return; }
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2;
    transita("Abrindo o Ateliê...", 3500, x, y, { antes: carregaImagens, durante: entra });
  };

  const fecha = () => {
    if (!aberto || ocupado) return;
    if (poucoMov) { sai(); return; }
    transita("Voltando para o site...", 1300, innerWidth / 2, innerHeight / 2, { durante: sai });
  };

  links.forEach((a) => a.addEventListener("click", abre));
  // voltar: se o Ateliê foi aberto por um clique, usa o "voltar" do navegador (e o popstate fecha); senão fecha direto
  voltar.addEventListener("click", () => { if (empurrou) { empurrou = false; history.back(); } else fecha(); });
  window.addEventListener("popstate", () => { if (aberto && location.hash !== "#atelie") { empurrou = false; fecha(); } });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && aberto && !ocupado && !document.getElementById("jogosItem")?.classList.contains("aberto")) voltar.click();
  });
})();
