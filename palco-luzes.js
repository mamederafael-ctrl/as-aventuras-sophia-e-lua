// Jogo de luzes e brincadeiras no palco da página inicial
(function () {
  const palco = document.querySelector(".palco");
  const sophia = document.getElementById("sophia");
  const lua = document.getElementById("lua");
  if (!palco || !sophia || !lua) return;

  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CORES = ["#ff5fb0", "#ffd23f", "#4fc3ff", "#b36bff", "#5dffb0"];

  // ---------- Camada de luzes ----------
  const luzes = document.createElement("div");
  luzes.className = "luzes-palco";
  luzes.setAttribute("aria-hidden", "true");

  [8, 28, 50, 72, 92].forEach((x, i) => {
    const f = document.createElement("i");
    f.className = "feixe-l";
    f.style.left = x + "%";
    f.style.setProperty("--c", CORES[i % CORES.length]);
    f.style.setProperty("--a", 10 + (i % 3) * 5 + "deg");
    f.style.setProperty("--t", 4 + i * 0.7 + "s");
    f.style.setProperty("--d", -i * 0.9 + "s");
    luzes.appendChild(f);
  });

  const estrela = document.createElement("i");
  estrela.className = "brilho-estrela";
  luzes.appendChild(estrela);

  ["cima", "baixo"].forEach((lado, r) => {
    const fila = document.createElement("div");
    fila.className = "fila " + lado;
    for (let i = 0; i < 16; i++) {
      const l = document.createElement("i");
      l.className = "lamp";
      l.style.setProperty("--c", CORES[(i + r) % CORES.length]);
      l.style.setProperty("--d", (i % 8) * 0.18 + "s");
      fila.appendChild(l);
    }
    luzes.appendChild(fila);
  });

  const holofote = document.createElement("i");
  holofote.className = "holofote";
  const foco = document.createElement("i");
  foco.className = "foco";
  luzes.append(holofote, foco);

  const ancora = palco.querySelector(".patas-palco");
  palco.insertBefore(luzes, ancora ? ancora.nextSibling : palco.firstChild);

  // ---------- Modos de luz ----------
  const MODOS = ["suave", "show", "off"];
  const ROTULO = { suave: "Luzes suaves", show: "Show de luzes", off: "Luzes apagadas" };
  const ICONE = { suave: "💡", show: "🎆", off: "🌙" };
  let modo = "suave";
  palco.dataset.luzes = modo;

  // ---------- Botões ----------
  const bar = document.createElement("div");
  bar.className = "brincar";
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "Brincar no palco");
  const mk = (emoji, nome) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = emoji;
    b.title = nome;
    b.setAttribute("aria-label", nome);
    return b;
  };
  const bLuz = mk(ICONE.suave, ROTULO.suave + ". Toque para mudar");
  const bDanca = mk("💃", "Dançar com a Sophia e a Lua");
  const bTruque = mk("🐾", "Pedir um truque para a Lua");
  bar.append(bLuz, bDanca, bTruque);
  palco.appendChild(bar);
  // clicar nos botões não deve acender o holofote nem falar
  bar.addEventListener("pointerdown", (e) => e.stopPropagation());

  function setModo(m) {
    modo = m;
    palco.dataset.luzes = m;
    bLuz.textContent = ICONE[m];
    bLuz.setAttribute("aria-label", ROTULO[m] + ". Toque para mudar");
    bLuz.title = ROTULO[m];
  }
  bLuz.addEventListener("click", () => {
    setModo(MODOS[(MODOS.indexOf(modo) + 1) % MODOS.length]);
  });

  // ---------- Falas ----------
  function falar(quem, texto) {
    const a = document.getElementById("falaSophia");
    const b = document.getElementById("falaLua");
    if (!a || !b) return;
    a.classList.remove("mostra");
    b.classList.remove("mostra");
    const alvo = quem === "sophia" ? a : b;
    alvo.textContent = texto;
    alvo.classList.add("mostra");
    try { clearTimeout(timerFala); } catch (e) {}
  }
  function voltaAgenda() {
    try { agenda(); } catch (e) {}
  }
  function centro(el) {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 3 };
  }
  function festa(n) {
    try {
      const c = centro(sophia);
      confete(c.x, c.y, n);
    } catch (e) {}
  }

  // ---------- Dançar ----------
  let dancando = false;
  bDanca.addEventListener("click", () => {
    if (dancando) return;
    dancando = true;
    const antes = modo;
    bDanca.setAttribute("aria-pressed", "true");
    setModo("show");
    falar("sophia", "Hora do show! 💃");
    festa(40);
    if (!reduz) {
      sophia.classList.add("dancando");
      lua.classList.add("dancando");
    }
    setTimeout(() => falar("lua", "Au au! Eu também sei dançar! 🎶"), 1800);
    setTimeout(() => festa(30), 2600);
    setTimeout(() => {
      sophia.classList.remove("dancando");
      lua.classList.remove("dancando");
      setModo(antes);
      falar("sophia", "Arrasamos, Lua! ✨");
      festa(60);
      bDanca.removeAttribute("aria-pressed");
      dancando = false;
      voltaAgenda();
    }, 5200);
  });

  // ---------- Truques da Lua ----------
  const TRUQUES = [
    ["truque-gira", "Olha o meu giro! 🌀"],
    ["truque-pulos", "Pulei três vezes! 🐾"],
    ["truque-rebola", "Rebolei! Au au! 💖"],
  ];
  let ti = -1;
  bTruque.addEventListener("click", () => {
    ti = (ti + 1) % TRUQUES.length;
    const [cls, fala] = TRUQUES[ti];
    TRUQUES.forEach((t) => lua.classList.remove(t[0]));
    void lua.offsetWidth;
    if (!reduz) lua.classList.add(cls);
    setTimeout(() => lua.classList.remove(cls), 1600);
    falar("sophia", "Lua, mostra o truque!");
    setTimeout(() => {
      falar("lua", fala);
      try { latir(); } catch (e) {}
      const c = centro(lua);
      try { confete(c.x, c.y, 25); } catch (e) {}
      voltaAgenda();
    }, 600);
  });

  // ---------- Holofote que segue o dedo ou o mouse ----------
  function posiciona(e) {
    const r = palco.getBoundingClientRect();
    holofote.style.setProperty("--x", ((e.clientX - r.left) / r.width) * 100 + "%");
    holofote.style.setProperty("--y", ((e.clientY - r.top) / r.height) * 100 + "%");
  }
  let sumir;
  palco.addEventListener("pointermove", (e) => {
    if (modo === "off") return;
    posiciona(e);
    holofote.classList.add("ver");
    clearTimeout(sumir);
    if (e.pointerType !== "mouse") sumir = setTimeout(() => holofote.classList.remove("ver"), 900);
  });
  palco.addEventListener("pointerleave", () => holofote.classList.remove("ver"));
  palco.addEventListener("pointerdown", (e) => {
    if (e.target.closest("#sophia, #lua")) return;
    if (modo === "off") return;
    posiciona(e);
    holofote.classList.add("ver");
    clearTimeout(sumir);
    sumir = setTimeout(() => holofote.classList.remove("ver"), 1200);
    try { confete(e.clientX, e.clientY, 14); } catch (err) {}
  });

  // ---------- Foco de luz ao tocar na Sophia ou na Lua ----------
  [sophia, lua].forEach((el) => {
    el.addEventListener("click", () => {
      const p = palco.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      foco.style.left = ((r.left + r.width / 2 - p.left) / p.width) * 100 + "%";
      foco.style.top = ((r.top + r.height / 2 - p.top) / p.height) * 100 + "%";
      foco.classList.remove("ver");
      void foco.offsetWidth;
      foco.classList.add("ver");
    });
  });
})();
