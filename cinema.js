/* Cinema da Sophia e da Lua — vídeo dentro da página
   Abre as cortinas, toca o vídeo com som, silencia a música do site enquanto
   ele toca e dá a medalha "Cinéfila" (+5 ⭐) a quem assistir até o final. */
(() => {
  "use strict";
  const tela = document.getElementById("cinemaTela");
  const v = document.getElementById("cinemaVideo");
  const btn = document.getElementById("cinemaPlay");
  const txt = document.getElementById("cinemaPlayTxt");
  if (!tela || !v || !btn) return;
  const musica = document.getElementById("musica");

  // medalha nova no painel de aventuras (usa o que o script.js já oferece)
  try {
    if (typeof MEDALHAS !== "undefined" && !MEDALHAS.some((m) => m.id === "cinema")) {
      MEDALHAS.push({ id: "cinema", e: "🎬", nome: "Cinéfila", dica: "Assista ao filme do Cinema até o final" });
      if (typeof desenhaPainel === "function") desenhaPainel(false);
    }
  } catch (e) {}

  /* ---------- música do site: silencia enquanto o vídeo toca ---------- */
  let pausouMusica = false;
  let rampa;
  const semSom = () => {
    try {
      return localStorage.getItem("musica") === "off";
    } catch (e) {
      return false;
    }
  };
  const volumeAlvo = () => {
    if (typeof VOL === "number") return VOL;
    try {
      const sv = parseFloat(localStorage.getItem("musicaVol"));
      if (isFinite(sv)) return Math.max(0, Math.min(1, sv));
    } catch (e) {}
    return 0.6;
  };
  const atualizaBotaoMusica = () => {
    if (typeof atualizaBtn === "function") atualizaBtn();
  };
  function silenciaMusica() {
    clearInterval(rampa);
    if (musica && !musica.paused) {
      musica.pause();
      pausouMusica = true;
      atualizaBotaoMusica();
    }
  }
  function voltaMusica() {
    if (!pausouMusica) return;
    pausouMusica = false;
    if (!musica || semSom()) return;
    const alvo = volumeAlvo();
    musica.volume = 0;
    musica
      .play()
      .then(() => {
        atualizaBotaoMusica();
        let n = 0;
        rampa = setInterval(() => {
          n++;
          musica.volume = Math.min(alvo, (alvo * n) / 24);
          if (n >= 24) clearInterval(rampa);
        }, 50);
      })
      .catch(() => {});
  }

  /* ---------- cortinas + vídeo ---------- */
  let assistido = 0; // segundos realmente assistidos (pular para o fim não vale)
  let ultimo = 0;
  let pulou = false;

  /* medalha Cinéfila: usa a conquista() do script.js (que salva no localStorage "aventureira");
     se ela não existir, grava a medalha direto no mesmo lugar */
  function desbloqueiaCinefila() {
    if (typeof conquista === "function") return conquista("cinema");
    try {
      const jogo = JSON.parse(localStorage.getItem("aventureira") || "{}");
      jogo.med = Array.isArray(jogo.med) ? jogo.med : [];
      if (!jogo.med.includes("cinema")) {
        jogo.med.push("cinema");
        localStorage.setItem("aventureira", JSON.stringify(jogo));
      }
    } catch (e) {}
  }

  function abre() {
    tela.classList.add("aberta");
    v.controls = true;
    v.muted = false;
    v.play()
      .catch(() => {
        v.muted = true; // o navegador barrou o som: toca sem som, o controle do vídeo liga
        return v.play();
      })
      .catch(() => {});
    setTimeout(() => v.focus({ preventScroll: true }), 300);
  }

  function fecha() {
    tela.classList.remove("aberta");
    v.controls = false;
    v.pause();
    v.currentTime = 0;
    assistido = 0;
    ultimo = 0;
    txt.textContent = "Ver de novo: abrir cortinas";
  }

  btn.addEventListener("click", abre);
  v.addEventListener("play", silenciaMusica);
  v.addEventListener("pause", voltaMusica);
  v.addEventListener("seeking", () => {
    pulou = true;
  });
  v.addEventListener("timeupdate", () => {
    if (pulou) {
      // a pessoa arrastou a barrinha: o pulo não conta como "assistido"
      pulou = false;
      ultimo = v.currentTime;
      return;
    }
    const d = v.currentTime - ultimo;
    if (d > 0 && d < 10) assistido += d;
    ultimo = v.currentTime;
  });
  v.addEventListener("ended", () => {
    voltaMusica();
    if (v.duration && assistido >= v.duration * 0.8) desbloqueiaCinefila();
    setTimeout(fecha, 1800);
  });

  // se a pessoa rolar a página para longe, o vídeo pausa (e a música volta)
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting && !v.paused && !v.ended) v.pause();
      },
      { threshold: 0.15 },
    ).observe(tela);
  }

  // toques no cinema não chegam ao resto do site
  // (senão o "primeiro toque" do script.js ligaria a música por cima do vídeo)
  ["pointerdown", "click", "keydown", "touchstart", "touchend"].forEach((ev) =>
    tela.addEventListener(ev, (e) => e.stopPropagation()),
  );
})();
