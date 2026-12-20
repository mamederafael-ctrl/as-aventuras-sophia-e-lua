/* Abertura em vídeo — Aventuras de Sophia e Lua
   Toca depois que a tela de entrada (#loader) fecha: se a pessoa clicou em
   "Entrar e ouvir a música", o vídeo toca com som; em "Entrar sem música",
   toca sem som (o botão 🔇 liga). Aparece uma vez por sessão.
   Para rever durante os testes, abra o site com  ?abertura  no endereço. */
(() => {
  "use strict";
  const ab = document.getElementById("abertura");
  const v = document.getElementById("aberturaVideo");
  const loader = document.getElementById("loader");
  if (!ab || !v || !loader) return;

  const pular = document.getElementById("aberturaPular");
  const som = document.getElementById("aberturaSom");
  const musica = document.getElementById("musica");

  const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let jaVista = false;
  try {
    jaVista = sessionStorage.getItem("aberturaVista") === "1";
  } catch (e) {}
  if (/[?&]abertura\b/.test(location.search)) jaVista = false;
  if (reduzir || jaVista) {
    ab.remove();
    return;
  }

  // avisa o script.js para esperar a abertura antes de mostrar a dica da Lua
  window.aberturaVaiTocar = true;

  const semSom = () => {
    try {
      return localStorage.getItem("musica") === "off";
    } catch (e) {
      return false;
    }
  };
  const volumeSalvo = () => {
    try {
      const sv = parseFloat(localStorage.getItem("musicaVol"));
      if (isFinite(sv)) return Math.max(0, Math.min(1, sv));
    } catch (e) {}
    return 0.6;
  };

  let iniciou = false;
  let terminou = false;
  let vigia;

  // começa a baixar o vídeo só depois que a página carregou (não atrapalha as imagens)
  addEventListener("load", () => {
    v.preload = "auto";
  });

  function atualizaSom() {
    som.textContent = v.muted ? "🔇" : "🔊";
    som.setAttribute("aria-pressed", String(!v.muted));
  }

  function retomaMusica() {
    window.aberturaVaiTocar = false;
    if (!musica || semSom()) return;
    const alvo = volumeSalvo();
    musica.volume = 0;
    musica
      .play()
      .then(() => {
        if (typeof atualizaBtn === "function") atualizaBtn();
        let n = 0;
        const t = setInterval(() => {
          n++;
          musica.volume = Math.min(alvo, (alvo * n) / 30);
          if (n >= 30) clearInterval(t);
        }, 50);
      })
      .catch(() => {}); // se o navegador barrar, o 1º toque na página liga a música
    if (typeof window.mostraDica === "function") window.mostraDica();
  }

  function finalizar() {
    if (terminou) return;
    terminou = true;
    clearTimeout(vigia);
    v.pause();
    ab.classList.remove("ativa", "carregando");
    ab.classList.add("saindo");
    document.documentElement.classList.remove("abertura-aberta");
    retomaMusica();
    setTimeout(() => ab.remove(), 1000);
  }

  function iniciar() {
    if (iniciou) return;
    iniciou = true;
    try {
      sessionStorage.setItem("aberturaVista", "1");
    } catch (e) {}

    // a música do site fica em silêncio enquanto o vídeo toca
    if (musica && !musica.paused) {
      musica.pause();
      if (typeof atualizaBtn === "function") atualizaBtn();
    }

    v.muted = semSom();
    atualizaSom();
    ab.classList.add("ativa", "carregando");
    document.documentElement.classList.add("abertura-aberta");
    pular.focus({ preventScroll: true });

    v.addEventListener("playing", () => {
      clearTimeout(vigia);
      ab.classList.remove("carregando");
    });
    v.addEventListener("ended", finalizar);
    v.addEventListener("error", finalizar);
    const fonte = v.querySelector("source");
    if (fonte) fonte.addEventListener("error", finalizar);

    // se o vídeo não começar em 10 s (rede lenta), segue para o site
    vigia = setTimeout(() => {
      if (v.currentTime === 0) finalizar();
    }, 10000);

    v.play()
      .catch(() => {
        // o navegador não deixou tocar com som: toca sem som (o 🔇 liga)
        v.muted = true;
        atualizaSom();
        return v.play();
      })
      .catch(finalizar);
  }

  pular.addEventListener("click", finalizar);
  som.addEventListener("click", () => {
    v.muted = !v.muted;
    atualizaSom();
  });

  // toques e teclas na abertura não chegam ao resto do site
  // (senão o "primeiro toque" do script.js ligaria a música por cima do vídeo)
  ["pointerdown", "click", "keydown", "touchstart", "touchend"].forEach((ev) =>
    ab.addEventListener(ev, (e) => {
      if (ev === "keydown" && e.key === "Escape") finalizar();
      e.stopPropagation();
    }),
  );

  // dispara quando a tela de entrada fecha
  const obs = new MutationObserver(() => {
    if (loader.classList.contains("fim")) {
      obs.disconnect();
      iniciar();
    }
  });
  obs.observe(loader, { attributes: true, attributeFilter: ["class"] });
  if (loader.classList.contains("fim")) iniciar();
})();
