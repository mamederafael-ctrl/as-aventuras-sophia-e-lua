/* polimento.js: efeitos sonoros, ondinha nos botões, inclinação 3D e faíscas (carregar DEPOIS de script.js) */
(() => {
  "use strict";
  // formato de áudio: .ogg onde o navegador toca, senão .mp3 (iPhone, Safari antigo, TVs)
  const EXT = new Audio().canPlayType('audio/ogg; codecs="vorbis"') ? "ogg" : "mp3";
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toque = matchMedia("(hover: none)").matches;
  const sfx = true; // efeitos sonoros sempre ligados (o botão 🔔 foi removido)
  let ctx;
  const ac = () => {
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); return ctx; } catch (e) { return null; }
  };
  function tom(f, at = 0, dur = 0.12, tipo = "sine", vol = 0.1, f2) {
    const c = sfx && ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
    o.type = tipo; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  // chiado curtinho (para o som de roupa)
  function ruido(dur, f1, f2, vol) {
    const c = sfx && ac(); if (!c) return;
    const n = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime;
    s.buffer = buf; f.type = "bandpass"; f.Q.value = 1.2;
    f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(c.destination); s.start(t);
  }
  const SOM = {
    clique: () => tom(520, 0, 0.09, "triangle", 0.1, 880),
    flip: () => { tom(300, 0, 0.1, "triangle", 0.1, 600); tom(900, 0.07, 0.08, "sine", 0.06); },
    estrela: () => { tom(1175, 0, 0.12, "sine", 0.08); tom(1568, 0.08, 0.18, "sine", 0.07); },
    medalha: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tom(f, i * 0.08, 0.22, "triangle", 0.12)),
    // abas do Ateliê: cada uma com o seu som
    roupas: () => { ruido(0.28, 700, 3200, 0.07); tom(420, 0.02, 0.12, "triangle", 0.06, 640); },          // chuá de cabide deslizando
    acess: () => [1319, 1568, 1976, 2349].forEach((f, i) => tom(f, i * 0.06, 0.16, "triangle", 0.07)),     // brilhinho de purpurina
    calcados: () => { tom(190, 0, 0.09, "square", 0.07, 95); tom(160, 0.16, 0.09, "square", 0.07, 85); ruido(0.05, 1500, 900, 0.04); }, // toc-toc de passinhos
    lua: () => { try { if (sfx && typeof latir === "function") latir(); else tom(500, 0, 0.12, "triangle", 0.1, 800); } catch (e) {} },     // au!
  };


  // som + ondinha em todo botão (os jogos já têm os próprios sons)
  const PROPRIO = ".mem-c,.buraco,.pad,.pz-p,#opcoes button,#musicaBtn,.faixas button";
  document.addEventListener("click", (e) => {
    const el = e.target.closest("button,.btn,.btn-yt,summary");
    if (!el || el.disabled || el.matches(PROPRIO)) return;
    if (el.closest("#atAbas")) { (SOM[el.dataset.aba] || SOM.clique)(); return; }   // abas do Ateliê têm som próprio
    el.classList.contains("tile") ? SOM.flip() : SOM.clique();
    if (el.classList.contains("btn") && !rm) {
      const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) / 2, s = document.createElement("span");
      s.className = "ripple";
      s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      el.appendChild(s); setTimeout(() => s.remove(), 650);
    }
  }, true);

  // encaixa nas funções do script.js: tim de estrela, fanfarra de medalha e o confeti.ogg
  const embrulha = (nome, fn) => {
    const o = window[nome];
    if (typeof o === "function") window[nome] = function (...a) { try { fn(...a); } catch (e) {} return o.apply(this, a); };
  };
  let tEst = 0;
  embrulha("ganhaEstrelas", () => { if (Date.now() - tEst > 250) { tEst = Date.now(); SOM.estrela(); } });
  embrulha("conquista", (id) => { if (!jogo.med.includes(id)) setTimeout(SOM.medalha, 250); });
  const conf = new Audio("audio/confeti." + EXT);
  conf.preload = "auto"; conf.volume = 0.55;
  let tConf = 0;
  embrulha("confete", (x, y, n = 80) => {
    if (!sfx || n < 40 || Date.now() - tConf < 700) return;
    tConf = Date.now(); conf.currentTime = 0; conf.play().catch(() => {});
    if (typeof abaixaMusica === "function") abaixaMusica();
  });

  // imagem quebrada vira emoji (substitui os antigos onerror inline, que a CSP bloquearia)
  document.querySelectorAll("img[data-fb]").forEach((img) => {
    img.addEventListener("error", () => {
      const [modo, emo, cls] = img.dataset.fb.split("|");
      const el = document.createElement(modo === "pai" ? "div" : "span");
      el.className = cls; el.textContent = emo;
      (modo === "pai" ? img.parentNode : img).replaceWith(el);
    }, { once: true });
  });

  // playlist: música 1 -> música 2 -> volta para a 1 (e botões para trocar de faixa)
  const mus = document.getElementById("musica");
  const FAIXAS = [
    { src: "audio/musica." + EXT, nome: "🎵 Pá Perfeito" },
    { src: "audio/Sol_Brilhante." + EXT, nome: "🎤 Sol Brilhante" },
  ];
  let faixa = 0;
  function trocaFaixa(i, avisar) {
    faixa = (i + FAIXAS.length) % FAIXAS.length;
    mus.loop = false;
    mus.src = FAIXAS[faixa].src;
    mus.load();
    try { querTocar = true; guarda("on"); } catch (e) {}
    try { comecar(600).catch(() => {}); } catch (e) { mus.play().catch(() => {}); }
    if (avisar) try { mostraRotulo(FAIXAS[faixa].nome); } catch (e) {}
  }
  mus.loop = false;
  mus.addEventListener("ended", () => trocaFaixa(faixa + 1, true));
  const gp = document.createElement("div");
  gp.className = "faixas";
  gp.innerHTML = '<button type="button" id="faixaAnt" aria-label="Faixa anterior" title="Faixa anterior">⏮</button><button type="button" id="faixaProx" aria-label="Próxima faixa" title="Próxima faixa">⏭</button>';
  document.body.appendChild(gp);
  document.getElementById("faixaAnt").onclick = () => { SOM.clique(); trocaFaixa(faixa - 1, true); };
  document.getElementById("faixaProx").onclick = () => { SOM.clique(); trocaFaixa(faixa + 1, true); };

  // 🔊 controle de volume da música: botão redondo que abre uma barrinha (o valor fica salvo no aparelho)
  const vb = document.createElement("div");
  vb.className = "vol";
  vb.innerHTML = '<button type="button" class="vol-btn" id="volBtn" aria-expanded="false" aria-controls="volPainel" aria-label="Volume da música" title="Volume da música"></button><div class="vol-painel" id="volPainel" hidden><input type="range" id="volRange" min="0" max="100" step="5" aria-orientation="vertical" aria-label="Volume da música"></div>';
  document.body.appendChild(vb);
  const vBtn = document.getElementById("volBtn"), vPainel = document.getElementById("volPainel"), vRange = document.getElementById("volRange");
  const vIcone = () => { const v = typeof VOL === "number" ? VOL : 0.6; vBtn.textContent = v === 0 ? "🔇" : v < 0.34 ? "🔈" : v < 0.67 ? "🔉" : "🔊"; vRange.value = Math.round(v * 100); document.getElementById("musicaBtn").classList.toggle("mudo", v === 0); vRange.setAttribute("aria-valuetext", Math.round(v * 100) + "%"); };
  vRange.addEventListener("input", () => {
    try {
      VOL = vRange.value / 100;
      try { localStorage.setItem("musicaVol", String(VOL)); } catch (e) {}
      if (querTocar && !mus.paused) { clearInterval(fade.t); mus.volume = VOL; }   // vale na hora, sem esperar a música recomeçar
    } catch (e) {}
    vIcone();
  });
  const abreVol = (abrir) => { vPainel.hidden = !abrir; vBtn.setAttribute("aria-expanded", abrir); };
  vBtn.addEventListener("click", () => abreVol(vPainel.hidden));
  document.addEventListener("click", (e) => { if (!vb.contains(e.target)) abreVol(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !vPainel.hidden) { abreVol(false); vBtn.focus(); } });
  vIcone();

  // cabeçalho encolhe ao rolar
  const topo = document.querySelector("header.topo");
  addEventListener("scroll", () => topo.classList.toggle("rolou", scrollY > 40), { passive: true });

  // nos jogos (celular), os botões flutuantes saem de cima dos buracos e das cartas
  const jogosCx = document.querySelectorAll(".caixa-jogo");
  if ("IntersectionObserver" in window && jogosCx.length) {
    const vis = new Set();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)));
      document.body.classList.toggle("em-jogo", vis.size > 0);
    });
    jogosCx.forEach((c) => io.observe(c));
  }

  // aparelhos fracos (TVs, celulares simples): sem inclinação 3D e sem faíscas, para ficar fluido
  const fraco = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 2;
  if (rm || toque || fraco) return;
  // cartões se inclinam em 3D seguindo o mouse
  let alvo = null;
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest(".card.ficha,.ep-card:not(.breve)");
    if (alvo && alvo !== c) { alvo.style.removeProperty("--rx"); alvo.style.removeProperty("--ry"); }
    alvo = c;
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--rx", (((e.clientX - r.left) / r.width - 0.5) * 8).toFixed(2) + "deg");
    c.style.setProperty("--ry", (-((e.clientY - r.top) / r.height - 0.5) * 8).toFixed(2) + "deg");
  });
  // rastro de faíscas do mouse
  const EMO = ["✨", "⭐", "💖", "🐾"];
  let tF = 0, vivas = 0;
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || vivas > 18 || Date.now() - tF < 70 || document.body.style.overflow === "hidden") return;
    tF = Date.now(); vivas++;
    const s = document.createElement("span");
    s.className = "faisca"; s.textContent = EMO[Math.floor(Math.random() * EMO.length)];
    s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${(Math.random() - 0.5) * 50}px;--dy:${20 + Math.random() * 30}px`;
    document.body.appendChild(s);
    setTimeout(() => { s.remove(); vivas--; }, 850);
  }, { passive: true });
})();

/* Menu "Jogos": clica em Jogos e abre a lista com todos os jogos, para ir direto a cada um */
(() => {
  "use strict";
  const item = document.getElementById("jogosItem"), link = document.getElementById("jogosLink");
  if (!item || !link) return;
  const muda = (abrir) => {
    item.classList.toggle("aberto", abrir);
    link.setAttribute("aria-expanded", abrir);
    /* no celular a lista ocupa a tela toda: tira o desfoque da barra (ele prenderia a lista dentro dela) e trava a rolagem do fundo */
    document.documentElement.classList.toggle("jogos-aberto", abrir);
    if (!abrir) { const m = document.getElementById("menu"); if (m) m.classList.remove("aberto"); }
  };
  const fechar = document.getElementById("mjFechar");
  if (fechar) fechar.addEventListener("click", () => { muda(false); link.focus(); });
  link.addEventListener("click", (e) => { e.preventDefault(); muda(!item.classList.contains("aberto")); });
  item.querySelectorAll(".submenu a").forEach((a) => a.addEventListener("click", () => muda(false)));
  document.addEventListener("click", (e) => { if (!item.contains(e.target)) muda(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && item.classList.contains("aberto")) { muda(false); link.focus(); } });
})();
