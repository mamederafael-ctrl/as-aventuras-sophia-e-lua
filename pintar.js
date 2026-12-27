(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  let L = 900, A = 1200; // tamanho da folha aberta: em pé (3:4) ou deitada (8:5)
  const DEITADAS = ["p01", "p02", "p03", "p04", "p05", "p06", "p07", "p08", "p09", "p10", "p11", "p12", "p13", "branca"]; // desenhos deitados (1200 x 750)
  const cv = $("#ptCanvas"), cx = cv.getContext("2d", { willReadFrequently: true });
  const linhas = $("#ptLinhas");
  const base = document.createElement("canvas");
  base.width = L;
  base.height = A;
  const bx = base.getContext("2d", { willReadFrequently: true });
  const FOLHAS = [["p01", "Sophia"], ["p02", "Lua sorrindo"], ["p03", "Sophia e Lua"], ["p04", "Lua pulando"], ["p05", "Tesouro na praia"], ["p06", "No jardim"], ["p07", "Fazendo biscoitos"], ["p08", "Olhando as estrelas"], ["p09", "Corrida no telhado"], ["p10", "Passeio no parque"], ["p11", "No concurso"], ["p12", "Cozinha mágica"], ["p13", "Dinossauros"], ["branca", "Folha livre"]];
  // potes do painel, na ordem da arte: nome, cor do pote, matiz, saturação, menor e maior claridade, variação de matiz
  const FAMILIAS = [
    ["Vermelho", "#f8405a", 352, 88, 24, 82, 6], ["Laranja", "#ff8226", 25, 95, 30, 84, 5], ["Amarelo", "#ffcb28", 46, 98, 38, 88, 4],
    ["Verde", "#57cc40", 112, 62, 18, 84, 24], ["Azul", "#349ff8", 210, 90, 22, 86, 11], ["Roxo", "#9b45f8", 268, 85, 24, 86, 10],
    ["Rosa", "#ff66b0", 332, 90, 36, 89, 9], ["Marrom", "#94522c", 22, 54, 16, 66, 5], ["Preto", "#262626", 220, 6, 6, 45, 0],
    ["Branco", "#ffffff", 40, 30, 82, 100, 0], ["Bege", "#eed3ac", 30, 55, 30, 90, 3], ["Cinza", "#aab1ba", 214, 10, 30, 88, 0],
  ];
  const hex = (h, s, l) => {
    const f = (n) => {
      const k = (n + h / 30) % 12;
      const c = l / 100 - (s / 100) * Math.min(l / 100, 1 - l / 100) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
      return Math.round(c * 255).toString(16).padStart(2, "0");
    };
    return "#" + f(0) + f(8) + f(4);
  };
  // 24 tons: 4 variações de matiz x 6 claridades, do claro ao escuro
  const tons = ([, , h, sat, min, max, v]) =>
    Array.from({ length: 24 }, (_, i) => {
      const col = i % 4, lin = Math.floor(i / 4);
      if (!v) return hex(h, sat, max - (i * (max - min)) / 23);
      return hex((h + (col - 1.5) * v + 360) % 360, sat - col * 3, max - (lin * (max - min)) / 5 - col * 1.5);
    });
  const estudio = $("#ptEstudio");
  const TAM = [10, 24, 46, 80], ADESIVOS = ["⭐", "💖", "🐾", "🌸", "🦋", "🌈", "🚀", "⚽", "🍦", "👑"];
  let efeito = "", passos = 0;
  let cor = "#f8405a", ferr = "balde", tam = 1, adesivo = ADESIVOS[0];
  let barreira, folha, ultimo = null, matiz = 0, voltaFoco = null, empurrou = false;
  let historico = [], refeitos = [];
  const guardadas = {}; // cada desenho mantém a sua pintura

  // cópias comprimidas (pares "quantidade, cor"): cores lisas ocupam pouquíssima memória
  const foto = () => {
    const d = new Uint32Array(cx.getImageData(0, 0, L, A).data.buffer);
    const r = [];
    for (let i = 0, j; i < d.length; i = j) {
      for (j = i + 1; j < d.length && d[j] === d[i]; j++);
      r.push(j - i, d[i]);
    }
    return Uint32Array.from(r);
  };
  const mostra = (r) => {
    const img = cx.createImageData(L, A), d = new Uint32Array(img.data.buffer);
    for (let i = 0, p = 0; i < r.length; p += r[i], i += 2) d.fill(r[i + 1], p, p + r[i]);
    cx.putImageData(img, 0, 0);
  };

  // salvamento automático no próprio aparelho (IndexedDB); sem ele, a pintura fica só na memória
  let banco = null, espSalvar = 0;
  const salvaAgora = () => {
    if (!espSalvar) return;
    clearTimeout(espSalvar);
    espSalvar = 0;
    guardadas[folha] = foto();
    try { banco?.transaction("folhas", "readwrite").objectStore("folhas").put(guardadas[folha], folha); } catch (e) {}
  };
  const mudou = () => {
    clearTimeout(espSalvar);
    espSalvar = setTimeout(salvaAgora, 150);
  };
  function carregaSalvas() {
    try {
      const pedido = indexedDB.open("sophia-lua-pintar", 1);
      pedido.onupgradeneeded = () => pedido.result.createObjectStore("folhas");
      pedido.onsuccess = () => {
        banco = pedido.result;
        banco.transaction("folhas").objectStore("folhas").openCursor().onsuccess = (e) => {
          const c = e.target.result;
          if (!c) return;
          guardadas[c.key] ??= c.value;
          // a folha aberta só é preenchida se a criança ainda não mexeu nela
          if (c.key === folha && !historico.length) mostra(c.value);
          c.continue();
        };
      };
    } catch (e) {}
  }
  addEventListener("pagehide", salvaAgora);
  document.addEventListener("visibilitychange", () => document.hidden && salvaAgora());
  const guarda = () => {
    historico.push(foto());
    if (historico.length > 15) historico.shift();
    refeitos = [];
  };
  const marca = (grupo, b) =>
    grupo.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  const botao = (grupo, nome, aoTocar) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", nome);
    b.setAttribute("aria-pressed", !grupo.querySelector("button"));
    b.addEventListener("click", () => { marca(grupo, b); aoTocar(); });
    grupo.appendChild(b);
    return b;
  };

  function abre(id) {
    salvaAgora();
    folha = id;
    const deitada = DEITADAS.includes(id);
    [L, A] = deitada ? [1200, 750] : [900, 1200];
    cv.width = base.width = L;
    cv.height = base.height = A;
    $(".pt-tela").classList.toggle("deitada", deitada);
    barreira = null;
    historico = [];
    refeitos = [];
    zoomPara(1);
    cx.clearRect(0, 0, L, A);
    if (guardadas[id]) mostra(guardadas[id]);
    linhas.onload = () => {
      bx.clearRect(0, 0, L, A);
      bx.drawImage(linhas, 0, 0, L, A);
      barreira = bx.getImageData(0, 0, L, A).data;
    };
    linhas.src = `img/pintar/${id}.png`;
    $("#ptBranco").href = linhas.src;
  }

  // balde de tinta: preenche até encontrar o traço do desenho
  function pinta(x, y) {
    const img = cx.getImageData(0, 0, L, A), d = img.data;
    const rgb = [1, 3, 5].map((i) => parseInt(cor.slice(i, i + 2), 16));
    const livre = (p) => barreira[p * 4] > 140 || barreira[p * 4 + 3] < 100;
    // toque em cima do traço: usa o espaço claro mais próximo (até 12 pixels)
    let inicio = livre(y * L + x) ? y * L + x : -1;
    for (let r = 2; r <= 12 && inicio < 0; r += 2)
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
        const nx = x + dx * r, ny = y + dy * r;
        if (nx >= 0 && nx < L && ny >= 0 && ny < A && livre(ny * L + nx)) { inicio = ny * L + nx; break; }
      }
    if (inicio < 0) return;
    guarda();
    const visto = new Uint8Array(L * A), fila = [inicio];
    visto[fila[0]] = 1;
    const area = [];
    let topo = A, fundo = 0;
    const tinge = (p) => {
      d.set([...rgb, 255], p * 4);
      area.push(p);
    };
    while (fila.length) {
      const p = fila.pop(), px = p % L;
      tinge(p);
      for (const q of [px > 0 ? p - 1 : -1, px < L - 1 ? p + 1 : -1, p - L, p + L]) {
        if (q < 0 || q >= L * A || visto[q]) continue;
        visto[q] = 1;
        if (livre(q)) fila.push(q);
        else tinge(q);
      }
    }
    if (efeito === "grad") {
      // degradê da região: claro em cima, a cor no meio, escuro embaixo
      for (const p of area) {
        const lin = (p / L) | 0;
        if (lin < topo) topo = lin;
        if (lin > fundo) fundo = lin;
      }
      const alt = Math.max(1, fundo - topo);
      for (const p of area) d.set(degrade(rgb, (((p / L) | 0) - topo) / alt), p * 4);
    }
    cx.putImageData(img, 0, 0);
    if (efeito === "glitter") {
      const passo = Math.max(1, Math.ceil(area.length / 450));
      for (let i = 0; i < area.length; i += passo) {
        const p = area[(i + Math.floor(Math.random() * passo)) % area.length];
        const q = [p - 4, p + 4, p - 4 * L, p + 4 * L];
        if (q.every((n) => n >= 0 && n < L * A && livre(n))) faisca(p % L, (p / L) | 0, 1.5 + Math.random() * 3);
      }
    }
  }
  const mistura2 = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const degrade = (rgb, t) => [...(t < 0.5 ? mistura2(rgb, [255, 255, 255], (0.5 - t) * 1.3) : mistura2(rgb, [40, 0, 60], (t - 0.5) * 0.9)), 255];
  function faisca(x, y, r) {
    cx.fillStyle = Math.random() < 0.7 ? "#fff" : "#ffe566";
    cx.beginPath();
    cx.moveTo(x, y - r * 1.8);
    for (const [dx, dy] of [[0.35, -0.35], [1.8, 0], [0.35, 0.35], [0, 1.8], [-0.35, 0.35], [-1.8, 0], [-0.35, -0.35]]) cx.lineTo(x + dx * r, y + dy * r);
    cx.fill();
  }

  const ponto = (e) => {
    const r = cv.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height].map((v, i) => { const m = i ? A : L; return Math.max(0, Math.min(m - 1, Math.floor(v * m))); });
  };
  function risca(a, b) {
    const w = TAM[tam] / z; // com zoom o traço afina, para os detalhes
    cx.save();
    if (ferr === "brilho") {
      for (let i = 0; i < 6; i++) {
        cx.fillStyle = i % 3 ? cor : "#ffe566";
        cx.beginPath();
        cx.arc(b[0] + (Math.random() - 0.5) * w * 2, b[1] + (Math.random() - 0.5) * w * 2, (2 + Math.random() * 5) / Math.sqrt(z), 0, 7);
        cx.fill();
      }
    } else {
      if (ferr === "borracha") cx.globalCompositeOperation = "destination-out";
      cx.strokeStyle = ferr === "arco" ? `hsl(${(matiz += 9) % 360} 95% 55%)` : cor;
      if (ferr === "pincel" && efeito === "grad") {
        const rgb = [1, 3, 5].map((i) => parseInt(cor.slice(i, i + 2), 16));
        passos += Math.hypot(b[0] - a[0], b[1] - a[1]);
        cx.strokeStyle = `rgb(${degrade(rgb, (Math.sin(passos / 90) + 1) / 2).slice(0, 3)})`;
      }
      cx.lineWidth = w;
      cx.lineCap = "round";
      cx.beginPath();
      cx.moveTo(...a);
      // um toque parado também deixa um ponto (linha de tamanho zero não aparece)
      cx.lineTo(b[0] + (a[0] === b[0] && a[1] === b[1] ? 0.01 : 0), b[1]);
      cx.stroke();
      if (ferr === "pincel" && efeito === "glitter")
        for (let i = 0; i < 2; i++) faisca(b[0] + (Math.random() - 0.5) * w * 0.7, b[1] + (Math.random() - 0.5) * w * 0.7, 1.5 + Math.random() * 3);
    }
    cx.restore();
  }
  // zoom: a folha cresce dentro do quadro (1x a 5x)
  const folhaZoom = $("#ptZoom"), tela = $(".pt-tela");
  let z = 1, ox = 0, oy = 0, mao = false;
  const dedos = new Map();
  let toque = null, pinca = null; // toque: balde/adesivo só agem ao soltar
  function aplica() {
    const w = tela.clientWidth, h = tela.clientHeight;
    ox = Math.min(0, Math.max(w * (1 - z), ox));
    oy = Math.min(0, Math.max(h * (1 - z), oy));
    folhaZoom.style.transform = `translate(${ox}px, ${oy}px) scale(${z})`;
    $("#ptZoomNivel").textContent = Math.round(z * 100) + "%";
    $("#ptMenos").disabled = z === 1;
    $("#ptMais").disabled = z === 5;
    $("#ptMao").disabled = z === 1;
    if (z === 1) mao = false;
    $("#ptMao").setAttribute("aria-pressed", mao);
    tela.classList.toggle("movendo", mao);
  }
  // aumenta mantendo parado o ponto (px, py) do quadro
  function zoomPara(novo, px = tela.clientWidth / 2, py = tela.clientHeight / 2) {
    novo = Math.max(1, Math.min(5, novo));
    ox = px - ((px - ox) * novo) / z;
    oy = py - ((py - oy) * novo) / z;
    z = novo;
    aplica();
  }
  const noQuadro = (x, y) => {
    const r = tela.getBoundingClientRect();
    return [x - r.left, y - r.top];
  };
  const par = () => {
    const [a, b] = [...dedos.values()];
    return { d: Math.hypot(a[0] - b[0], a[1] - b[1]), m: noQuadro((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) };
  };
  $("#ptMais").addEventListener("click", () => zoomPara(z + 0.5));
  $("#ptMenos").addEventListener("click", () => zoomPara(z - 0.5));
  $("#ptMao").addEventListener("click", () => { mao = !mao; aplica(); });
  tela.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoomPara(z * (e.deltaY < 0 ? 1.15 : 1 / 1.15), ...noQuadro(e.clientX, e.clientY));
  }, { passive: false });
  addEventListener("resize", () => zoomPara(1));

  cv.addEventListener("pointerdown", (e) => {
    cv.setPointerCapture(e.pointerId);
    dedos.set(e.pointerId, [e.clientX, e.clientY]);
    if (dedos.size === 2) {
      if (ultimo) mostra(historico.pop()); // desfaz o risco do 1º dedo
      ultimo = toque = null;
      pinca = par();
      return;
    }
    if (dedos.size > 2 || mao) return;
    const p = ponto(e);
    if (ferr === "balde" || ferr === "adesivo") return void (toque = { p, x: e.clientX, y: e.clientY });
    guarda();
    ultimo = p;
    risca(p, p);
  });
  cv.addEventListener("pointermove", (e) => {
    const antes = dedos.get(e.pointerId);
    if (!antes) return;
    dedos.set(e.pointerId, [e.clientX, e.clientY]);
    if (pinca && dedos.size === 2) {
      const n = par();
      ox += n.m[0] - pinca.m[0];
      oy += n.m[1] - pinca.m[1];
      zoomPara((z * n.d) / (pinca.d || 1), ...n.m);
      pinca = n;
    } else if (mao) {
      ox += e.clientX - antes[0];
      oy += e.clientY - antes[1];
      aplica();
    } else if (toque && z > 1 && (toque.arrasta || Math.hypot(e.clientX - toque.x, e.clientY - toque.y) >= 15)) {
      toque.arrasta = true;
      ox += e.clientX - antes[0];
      oy += e.clientY - antes[1];
      aplica();
    } else if (ultimo) {
      const p = ponto(e);
      risca(ultimo, p);
      ultimo = p;
    }
  });
  ["pointerup", "pointercancel"].forEach((t) => cv.addEventListener(t, (e) => {
    dedos.delete(e.pointerId);
    if (t === "pointerup" && toque && !toque.arrasta && Math.hypot(e.clientX - toque.x, e.clientY - toque.y) < 15) {
      if (ferr === "balde") barreira && pinta(...toque.p);
      else {
        guarda();
        cx.font = `${[60, 100, 160, 240][tam] / z}px sans-serif`;
        cx.textAlign = "center";
        cx.textBaseline = "middle";
        cx.fillText(adesivo, ...toque.p);
      }
    }
    toque = ultimo = null;
    if (dedos.size < 2) pinca = null;
    if (historico.length) mudou();
  }));

  // com o estúdio aberto, o resto do site não recebe foco do teclado
  let travados = [];
  const bloqueia = (sim) => {
    if (!sim) { travados.forEach((el) => (el.inert = false)); travados = []; return; }
    travados = [...document.body.children].filter((el) => el !== estudio && !el.matches("#loader, #transPintar, script") && !el.inert);
    travados.forEach((el) => (el.inert = true));
  };

  function entra() {
    if (!estudio.hidden) return;
    voltaFoco = document.activeElement;
    estudio.hidden = false;
    bloqueia(true);
    document.body.style.overflow = "hidden";
    ["menu", "jogosItem"].forEach((i) => document.getElementById(i)?.classList.remove("aberto"));
    document.documentElement.classList.remove("jogos-aberto");
    if (location.hash !== "#pintar") {
      history.pushState(null, "", "#pintar");
      empurrou = true;
    }
    $("#ptJogos").focus();
  }
  // abertura "carregando", no mesmo jeito e tempo da do Ateliê (transicao-atelie.js)
  const cortina = Cortina.cria("transPintar", "img/transicao-pintar.webp", "Preparando as tintas...");
  let abrindo = false;

  async function abreComCortina(origem) {
    if (abrindo || !estudio.hidden) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return entra();
    abrindo = true;
    document.getElementById("menu")?.classList.remove("aberto");
    document.getElementById("jogosItem")?.classList.remove("aberto");
    if (location.hash !== "#pintar") {
      history.pushState(null, "", "#pintar");
      empurrou = true;
    }
    const r = origem.el.getBoundingClientRect();
    await Cortina.passa(cortina, {
      x: origem.x || r.left + r.width / 2,
      y: origem.y || r.top + r.height / 2,
      min: 3500,
      // se a pessoa usou o "voltar" do navegador enquanto carregava, não abre
      durante: () => location.hash === "#pintar" && entra(),
    });
    abrindo = false;
  }

  function sai() {
    salvaAgora();
    bloqueia(false);
    estudio.hidden = true;
    janela.hidden = true;
    document.body.style.overflow = "";
    voltaFoco?.focus({ preventScroll: true });
  }
  // Voltar leva aos jogos; Sair leva ao começo do site
  function fecha(destino) {
    sai();
    empurrou = false;
    history.replaceState(null, "", "#" + destino);
    document.getElementById(destino).scrollIntoView();
  }
  $("#ptJogos").addEventListener("click", () => fecha("jogos"));
  $("#ptSair").addEventListener("click", () => fecha("inicio"));
  document.querySelectorAll(".pt-seta").forEach((b) =>
    b.addEventListener("click", () => $("#ptFolhas").scrollBy({ left: b.dataset.d * 180, behavior: "smooth" })),
  );
  addEventListener("popstate", () => (location.hash !== "#pintar" ? sai() : abrindo || entra()));
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || estudio.hidden) return;
    if (!janela.hidden) fechaTons();
    else $("#ptJogos").click();
  });
  $("#ptAbrir").addEventListener("click", (e) => abreComCortina({ el: e.currentTarget, x: e.clientX, y: e.clientY }));
  document.addEventListener("click", (e) => {
    if (!e.target.closest('a[href="#pintar"]')) return;
    e.preventDefault();
    abreComCortina({ el: e.target.closest("a"), x: e.clientX, y: e.clientY });
  });

  FOLHAS.forEach(([id, nome]) => {
    const i = document.createElement("img");
    i.src = `img/pintar/${id}.png`;
    i.alt = "";
    i.loading = "lazy";
    botao($("#ptFolhas"), nome, () => abre(id)).appendChild(i);
  });
  const janela = $("#ptTons"), grade = $("#ptGrade");
  let atual = null; // botão da família aberta
  const chave = $("#ptTonsChave"), mist = $("#ptMistura");
  const media = (a, b) => "#" + [1, 3, 5].map((i) => Math.round((parseInt(a.slice(i, i + 2), 16) + parseInt(b.slice(i, i + 2), 16)) / 2).toString(16).padStart(2, "0")).join("");
  function escolhe(c, b) {
    if (mist.getAttribute("aria-pressed") === "true") {
      c = media(cor, c);
      mist.setAttribute("aria-pressed", false);
      mist.style.setProperty("--mix", c);
      b = null;
    }
    cor = c;
    marca($("#ptCores"), b);
    if (ferr === "borracha" || ferr === "arco" || ferr === "brilho") $('[data-f="pincel"]').click();
  }
  mist.addEventListener("click", () => mist.setAttribute("aria-pressed", mist.getAttribute("aria-pressed") !== "true"));
  chave.addEventListener("click", () => chave.setAttribute("aria-checked", chave.getAttribute("aria-checked") !== "true"));
  document.querySelectorAll("[data-e]").forEach((b) =>
    b.addEventListener("click", () => {
      efeito = efeito === b.dataset.e ? "" : b.dataset.e;
      document.querySelectorAll("[data-e]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.e === efeito));
      if (efeito && ferr !== "balde" && ferr !== "pincel") $('[data-f="balde"]').click();
    }),
  );
  function fechaTons() {
    janela.hidden = true;
    atual?.focus({ preventScroll: true });
  }
  FAMILIAS.forEach((fam, n) => {
    const b = botao($("#ptCores"), fam[0], () => {});
    b.style.setProperty("--c", n % 3);
    b.style.setProperty("--l", Math.floor(n / 3));
    b.setAttribute("aria-pressed", n === 0);
    b.addEventListener("click", () => {
      const misturando = mist.getAttribute("aria-pressed") === "true";
      atual = b;
      escolhe(fam[1], b);
      if (misturando || chave.getAttribute("aria-checked") !== "true") return;
      const lista = tons(fam);
      $("#ptTonsNome").textContent = fam[0];
      grade.replaceChildren(
        ...lista.map((c, i) => {
          const t = document.createElement("button");
          t.type = "button";
          t.style.backgroundColor = c;
          t.setAttribute("aria-label", `${fam[0]}, tom ${i + 1}`);
          t.setAttribute("aria-pressed", c === cor);
          t.addEventListener("click", () => { escolhe(c, b); fechaTons(); });
          return t;
        }),
      );
      janela.hidden = false;
      $("#ptTonsX").focus();
    });
  });
  $("#ptTonsX").addEventListener("click", fechaTons);
  janela.addEventListener("click", (e) => { if (e.target === janela) fechaTons(); });
  $("#ptOutra").addEventListener("input", (e) => escolhe(e.target.value, null));
  TAM.forEach((t, i) => {
    const b = botao($("#ptTam"), ["Fino", "Médio", "Grosso", "Gigante"][i], () => (tam = i));
    b.style.setProperty("--i", i);
    b.setAttribute("aria-pressed", i === tam);
  });
  ADESIVOS.forEach((a) => (botao($("#ptAdesivos"), a, () => (adesivo = a)).textContent = a));
  $("#ptFerr").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    ferr = b.dataset.f;
    $(".pt-tela").dataset.ferr = ferr;
    marca($("#ptFerr"), b);
    $("#ptAdesivos").hidden = ferr !== "adesivo";
    $("#ptCores").hidden = ferr === "adesivo";
  });
  const troca = (de, para) => {
    const h = de.pop();
    if (!h) return;
    para.push(foto());
    mostra(h);
    mudou();
  };
  $("#ptVoltar").addEventListener("click", () => troca(historico, refeitos));
  $("#ptRefazer").addEventListener("click", () => troca(refeitos, historico));
  $("#ptLimpar").addEventListener("click", () => {
    guarda(); // dá para desfazer
    cx.clearRect(0, 0, L, A);
    mudou();
    salvaAgora(); // apagar é gravado na hora
  });
  $("#ptSalvar").addEventListener("click", () => {
    const s = document.createElement("canvas");
    s.width = L;
    s.height = A;
    const x = s.getContext("2d");
    x.fillStyle = "#fff";
    x.fillRect(0, 0, L, A);
    x.drawImage(cv, 0, 0);
    x.globalCompositeOperation = "multiply";
    x.drawImage(linhas, 0, 0, L, A);
    const a = document.createElement("a");
    a.href = s.toDataURL("image/png");
    a.download = `minha-pintura-${folha}.png`;
    a.click();
  });
  $(".pt-tela").dataset.ferr = ferr;

  // no celular não há mouse: a ferramenta acompanha o dedo
  const dedo = document.createElement("img");
  dedo.className = "pt-dedo";
  dedo.alt = "";
  dedo.hidden = true;
  estudio.appendChild(dedo);
  let some;
  // ponto da imagem de cada ferramenta que fica sob o dedo (igual ao cursor do mouse)
  const PONTA = { balde: [46, 43], pincel: [3, 53], arco: [28, 30], brilho: [44, 13], adesivo: [28, 28], borracha: [10, 48] };
  const segue = (e) => {
    if (e.pointerType === "mouse") return;
    clearTimeout(some);
    if (e.type === "pointerdown") dedo.src = `img/estudio/cur-${ferr}.png`;
    dedo.hidden = false;
    dedo.style.left = e.clientX - PONTA[ferr][0] + "px";
    dedo.style.top = e.clientY - PONTA[ferr][1] + "px";
  };
  ["pointerdown", "pointermove"].forEach((t) => cv.addEventListener(t, segue));
  ["pointerup", "pointercancel"].forEach((t) =>
    cv.addEventListener(t, () => (some = setTimeout(() => (dedo.hidden = true), 250))),
  );
  // imprime só o desenho em branco, numa folha em pé
  let quadroImpressao;
  $("#ptBranco").addEventListener("click", (e) => {
    e.preventDefault();
    quadroImpressao?.remove();
    const q = (quadroImpressao = document.createElement("iframe"));
    q.style.cssText = "position:fixed;width:0;height:0;border:0";
    q.srcdoc = `<style>@page{size:${L > A ? "landscape" : "portrait"};margin:8mm}body{margin:0}img{display:block;margin:auto;max-width:100%;max-height:98vh}</style><img src="${linhas.src}">`;
    q.onload = () => {
      q.contentWindow.focus();
      q.contentWindow.print();
    };
    document.body.appendChild(q);
  });

  // escolher ferramenta ou cor desliga a mãozinha, para voltar a pintar
  ["#ptFerr", ".pt-painel"].forEach((s) =>
    $(s).addEventListener("click", () => {
      if (!mao) return;
      mao = false;
      aplica();
    }),
  );
  abre(FOLHAS[0][0]);
  carregaSalvas();
  if (location.hash === "#pintar") entra();
})();
