/* Ateliê 2.0: Sophia básica fixa + peças de roupa soltas em camadas (blusa, parte de baixo, vestido). Tudo fica só no aparelho.
   Para ADICIONAR ROUPAS NOVAS: coloque o WebP (450x756, fundo transparente, só a peça) em img/atelie/ com o nome
   top-nome.webp, bottom-nome.webp ou inteiro-nome.webp, uma miniatura t-top-nome.webp (idem), e acrescente uma linha na lista em D. */
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const cena = $("#atCena");
  if (!cena) return;
  const IMG = "img/atelie/";
  const D = {
    top: [["", "Sem blusa"], ["camiseta", "Camiseta de estrelas"], ["regata", "Regata coração"], ["listrado", "Camiseta listrada"], ["explorer", "Colete exploradora"], ["gamer", "Moletom gamer"], ["jaqueta", "Jaqueta universitária"], ["chuva", "Capa de chuva"], ["colorblock", "Jaqueta colorida"], ["colete", "Colete mostarda"], ["moletomrosa", "Moletom lilás com pochete"], ["varsitylilas", "Jaqueta lilás brilhante"], ["croppedpreto", "Cropped preto com mangas lilás"], ["varsityrosa", "Jaqueta rosa com bolsa de estrela"]],
    bottom: [["", "Sem parte de baixo"], ["short", "Short jeans"], ["regata", "Short rosa"], ["listrado", "Calça jeans"], ["explorer", "Bermuda cargo"], ["chuva", "Short preto"], ["gamer", "Saia gamer"], ["jaqueta", "Saia lilás"], ["cargolilas", "Calça cargo lilás"], ["saiaxadrez", "Saia xadrez"], ["cargopreta", "Calça cargo preta"], ["saiagalaxia", "Saia galáxia"], ["shortcargo", "Short cargo preto"], ["saiapreta", "Saia plissada preta"]],
    inteiro: [["", "Nenhum"], ["floral", "Vestido floral"], ["estrelas", "Vestido estrelado"], ["fada", "Fada"], ["macacao", "Macacão jeans"], ["macazip", "Macacão de zíper"], ["florzinha", "Vestido de florzinhas"], ["princesa", "Vestido de princesa"]],
    sapato: [["", "Descalça"], ["tenis", "Tênis rosa"], ["sapatilha", "Sapatilha"], ["bota", "Bota"], ["tenisgamer", "Tênis e meias"], ["tenisroxo", "Tênis roxo"], ["tenischunky", "Tênis rosa e branco"], ["meiabranca", "Meias e tênis branco"], ["meiapreta", "Meias e tênis preto"], ["meiarosa", "Meias e tênis rosa"]],
    cabeca: [["", "Nada"], ["viseira", "Viseira rosa"], ["chapeu", "Chapéu de palha"], ["oculos", "Óculos escuros"], ["oculoscoracao", "Óculos de coração"]],
    mochila: [["", "Nada"], ["mochila", "Mochila"], ["bolsa", "Bolsa de coração"]],
    lua: [["", "Sem acessório"], ["chapeu1", "Chapéu rosa"], ["chapeu2", "Chapéu de laço"], ["chapeu3", "Praiana"], ["flor", "Florzinha e gravata"], ["bone", "Boné e óculos escuros"], ["oculoscoracao", "Óculos de coração e laço"]],
    lua2: [["", "Nada"], ["coleira", "Coleira rosa"], ["lenco", "Lenço de bolinhas"], ["osso", "Osso de brinquedo"]],
  };
  const PAD = { inteiro: "", top: "", bottom: "short", sapato: "tenis", cabeca: "", mochila: "", lua: "", lua2: "" };
  const GRUPOS = { roupas: [["top", "👚 Blusas e casacos"], ["bottom", "👖 Parte de baixo"], ["inteiro", "👗 Vestidos e macacão"]], acess: [["cabeca", "🎀 Cabeça"], ["mochila", "🎒 Mochila e bolsa"]], calcados: [["sapato", "👟 Calçados"]], lua: [["lua", "🎩 Chapéus e óculos da Lua"], ["lua2", "🧣 Pescoço e brinquedo da Lua"]] };
  const valido = (g, v) => D[g].some((o) => o[0] === v);
  let st = { ...PAD }, aba = "roupas", aberto = "top", pronto = false;
  try {
    const x = JSON.parse(localStorage.getItem("atelie2") || "{}");
    if (x && typeof x === "object") for (const g in PAD) if (typeof x[g] === "string" && valido(g, x[g])) st[g] = x[g];
  } catch (e) {}
  const salva = () => { try { localStorage.setItem("atelie2", JSON.stringify(st)); } catch (e) {} };
  const nome = (g, v) => D[g].find((o) => o[0] === v)[1];

  // a Sophia básica fica sempre; as roupas entram em camadas por cima (parte de baixo, depois a de cima) e o cabelo da frente passa por cima de tudo
  const camadasSophia = () => [st.mochila === "mochila" && "mochila-tras", "look-basico", st.inteiro ? "inteiro-" + st.inteiro : [st.bottom && "bottom-" + st.bottom, st.top && "top-" + st.top], st.mochila === "mochila" && "mochila-frente", st.mochila === "bolsa" && "bolsa-coracao", st.sapato && "sap-" + st.sapato, "cabelo-frente", st.cabeca && "cab-" + st.cabeca].flat().filter(Boolean);
  const camadasLua = () => ["lua-base", st.lua2 && "lua-" + st.lua2, st.lua && "lua-" + st.lua].filter(Boolean);
  const pinta = (el, lista) => { el.innerHTML = lista.map((n) => `<img src="${IMG}${n}.webp" alt="" draggable="false" decoding="async">`).join(""); };

  const descLook = () => (st.inteiro ? nome("inteiro", st.inteiro) : [st.top && nome("top", st.top), st.bottom && nome("bottom", st.bottom)].filter(Boolean).join(" e ") || "a roupa básica");
  function desenha() {
    pinta($("#atSophia"), camadasSophia()); pinta($("#atLua"), camadasLua());
    $("#atSophia").setAttribute("aria-label", `Sophia com ${descLook()}. Toque para ela dar um pulinho.`);
    $("#atLua").setAttribute("aria-label", `Lua com ${nome("lua", st.lua)}. Toque para ela latir.`);
  }
  const thumb = (g, v) => {
    if (!v) return `<span class="at-th nada" aria-hidden="true">🚫</span>`;
    const t = { top: "top-" + v, bottom: "bottom-" + v, inteiro: "inteiro-" + v, sapato: "sap-" + v, cabeca: "cab-" + v, mochila: v === "bolsa" ? "bolsa-coracao" : "mochila", lua: "lua-" + v, lua2: "lua-" + v }[g];
    return `<img class="at-th" src="${IMG}t-${t}.webp" alt="" loading="lazy" decoding="async">`;
  };
  // guarda-roupa: cada categoria é uma gaveta; só uma fica aberta por vez, então a lista não fica enorme
  const gaveta = ([g, rot]) => {
    const on = g === aberto;
    const chips = D[g].map(([v, n]) => `<button type="button" class="chip${st[g] === v ? " on" : ""}" data-g="${g}" data-v="${v}" aria-pressed="${st[g] === v}">${thumb(g, v)}<small>${n}</small></button>`).join("");
    return `<section class="gaveta${on ? " aberta" : ""}" data-gaveta="${g}"><h4><button type="button" class="gaveta-btn" id="gb-${g}" data-gaveta="${g}" aria-expanded="${on}" aria-controls="gv-${g}"><span class="gv-rot">${rot}</span><span class="gv-atual"><span class="gv-mini">${thumb(g, st[g])}</span><span class="gv-nome">${nome(g, st[g])}</span></span><span class="gv-puxador" aria-hidden="true">▾</span></button></h4><div class="gaveta-corpo" id="gv-${g}" role="region" aria-labelledby="gb-${g}"><div class="gaveta-int"><div class="chips">${chips}</div></div></div></section>`;
  };
  function painel() {
    document.querySelectorAll("#atAbas .aba").forEach((b) => { const on = b.dataset.aba === aba; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    $("#atPainel").innerHTML = GRUPOS[aba].map(gaveta).join("");
  }
  // atualiza só as marcações (sem refazer a lista), para não perder a rolagem lateral das peças no celular
  function marca() {
    document.querySelectorAll("#atPainel .chip").forEach((b) => { const on = st[b.dataset.g] === b.dataset.v; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    document.querySelectorAll("#atPainel .gaveta").forEach((sec) => { const g = sec.dataset.gaveta; sec.querySelector(".gv-mini").innerHTML = thumb(g, st[g]); sec.querySelector(".gv-nome").textContent = nome(g, st[g]); });
  }
  const abreGaveta = (g) => {
    aberto = aberto === g ? "" : g;
    document.querySelectorAll("#atPainel .gaveta").forEach((sec) => { const on = sec.dataset.gaveta === aberto; sec.classList.toggle("aberta", on); sec.querySelector(".gaveta-btn").setAttribute("aria-expanded", on); });
  };
  const avisa = (t) => ($("#atStatus").textContent = t);
  const recompensa = (x, y) => { try { vestiu(x, y); } catch (e) {} };
  const salto = (el) => { el.classList.remove("at-pula"); void el.offsetWidth; el.classList.add("at-pula"); setTimeout(() => el.classList.remove("at-pula"), 700); };

  $("#atAbas").onclick = (e) => { const b = e.target.closest("[data-aba]"); if (b) { aba = b.dataset.aba; aberto = GRUPOS[aba][0][0]; painel(); } };
  $("#atPainel").onclick = (e) => {
    const gb = e.target.closest(".gaveta-btn"); if (gb) { abreGaveta(gb.dataset.gaveta); return; }
    const b = e.target.closest(".chip"); if (!b) return;
    const g = b.dataset.g, v = b.dataset.v;
    st[g] = v;
    if (g === "inteiro" && v) { st.top = ""; st.bottom = ""; }           // vestido/macacão substitui blusa e parte de baixo
    if ((g === "top" || g === "bottom") && v) st.inteiro = "";
    salva(); desenha(); marca(); avisa(`${nome(g, v)} escolhido.`);
    const r = b.getBoundingClientRect(); recompensa(r.left + r.width / 2, r.top);
    salto(g === "lua" ? $("#atLua") : $("#atSophia"));
  };
  const rnd = (a) => a[Math.floor(Math.random() * a.length)][0];
  $("#atSurpresa").onclick = (e) => {
    const inteiro = Math.random() < 0.3 ? rnd(D.inteiro.slice(1)) : "";
    st = { inteiro, top: inteiro ? "" : rnd(D.top.slice(1)), bottom: inteiro ? "" : rnd(D.bottom.slice(1)), sapato: rnd(D.sapato), cabeca: Math.random() < 0.4 ? rnd(D.cabeca.slice(1)) : "", mochila: Math.random() < 0.3 ? rnd(D.mochila.slice(1)) : "", lua: rnd(D.lua), lua2: Math.random() < 0.5 ? rnd(D.lua2.slice(1)) : "" };
    salva(); desenha(); marca(); avisa("Look sorteado!");
    const r = e.currentTarget.getBoundingClientRect();
    try { confete(r.left + r.width / 2, r.top, 60); } catch (x) {} recompensa(r.left + r.width / 2, r.top);
  };
  $("#atLimpar").onclick = () => { st = { ...PAD }; salva(); desenha(); marca(); avisa("Voltou ao começo."); };

  const bate = (el, lua) => {
    salto(el); const r = el.getBoundingClientRect();
    if (lua) try { latir(); } catch (e) {}
    try { confete(r.left + r.width / 2, r.top + r.height / 3, 30); } catch (e) {}
  };
  const ativa = (el, lua) => { el.onclick = () => bate(el, lua); el.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bate(el, lua); } }; };
  ativa($("#atSophia"), false); ativa($("#atLua"), true);

  // 📸 salva uma foto (PNG) do look com o cenário
  const carrega = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  $("#atFoto").onclick = async () => {
    try {
      const W = 1280, H = 720, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
      const fundo = await carrega("img/cenas/closet.webp"); x.drawImage(fundo, 0, 0, W, H);
      const desenhaCamadas = async (lista, esq, dir, alt, larg) => {
        for (const n of lista) { const im = await carrega(`${IMG}${n}.webp`); const px = esq !== null ? esq : W - dir - larg; x.drawImage(im, px, H - 0.07 * H - alt, larg, alt); }
      };
      const hS = 0.72 * H; await desenhaCamadas(camadasSophia(), 0.3 * W, null, hS, (hS * 450) / 756);
      const hL = 0.492 * H; await desenhaCamadas(camadasLua(), null, 0.26 * W, hL, (hL * 310) / 516);
      x.font = '64px "Bangers Local", Bangers, cursive'; x.lineWidth = 8; x.strokeStyle = "#7a1d6b"; x.fillStyle = "#fff"; x.strokeText("Sophia e Lua 🐾", 28, 70); x.fillText("Sophia e Lua 🐾", 28, 70);
      c.toBlob((b) => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "sophia-e-lua.png"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); avisa("Foto salva!"); }, "image/png");
    } catch (e) { avisa("Não consegui salvar a foto neste aparelho."); }
  };

  // carrega as roupas só quando o Ateliê está perto da tela
  const aquece = () => { if (pronto) return; pronto = true; ["top", "bottom", "inteiro", "sapato", "cabeca", "lua", "lua2"].forEach((g) => D[g].forEach(([v]) => { if (v) new Image().src = IMG + { top: "top-", bottom: "bottom-", inteiro: "inteiro-", sapato: "sap-", cabeca: "cab-", lua: "lua-", lua2: "lua-" }[g] + v + ".webp"; })); ["look-basico", "cabelo-frente", "mochila-tras", "mochila-frente", "bolsa-coracao"].forEach((n) => (new Image().src = IMG + n + ".webp")); new Image().src = "img/cenas/closet.webp"; };
  if ("IntersectionObserver" in window) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { aquece(); o.disconnect(); } }, { rootMargin: "600px" }).observe($("#atelie")); else aquece();
  // vida própria: de vez em quando a Lua e a Sophia dão um pulinho sozinhas (só com o Ateliê na tela e se o aparelho não pediu menos movimento)
  const poucoMov = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let naTela = false;
  if ("IntersectionObserver" in window) new IntersectionObserver((es) => { naTela = es[0].isIntersecting; }).observe(cena);
  const vida = (el, min, max) => { const volta = () => setTimeout(() => { if (naTela && !document.hidden) salto(el); volta(); }, min + Math.random() * (max - min)); volta(); };
  if (!poucoMov) { vida($("#atLua"), 5000, 9000); vida($("#atSophia"), 11000, 18000); }
  desenha(); painel();
})();
