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
    top: [["", "Sem blusa"], ["camiseta", "Camiseta de estrelas"], ["regata", "Regata coração"], ["listrado", "Camiseta listrada"], ["explorer", "Colete exploradora"], ["gamer", "Moletom gamer"], ["jaqueta", "Jaqueta universitária"], ["chuva", "Capa de chuva"], ["colorblock", "Jaqueta colorida"], ["colete", "Colete mostarda"], ["moletomrosa", "Moletom lilás com pochete"], ["varsitylilas", "Jaqueta lilás brilhante"], ["croppedpreto", "Cropped preto com mangas lilás"], ["varsityrosa", "Jaqueta rosa com bolsa de estrela"], ["cardigan", "Cardigã amarelo com colar"], ["casacoinverno", "Casaco lilás de inverno"]],
    bottom: [["", "Sem parte de baixo"], ["short", "Short jeans"], ["regata", "Short rosa"], ["listrado", "Calça jeans"], ["explorer", "Bermuda cargo"], ["chuva", "Short preto"], ["gamer", "Saia gamer"], ["jaqueta", "Saia lilás"], ["cargolilas", "Calça cargo lilás"], ["saiaxadrez", "Saia xadrez"], ["cargopreta", "Calça cargo preta"], ["saiagalaxia", "Saia galáxia"], ["shortcargo", "Short cargo preto"], ["saiapreta", "Saia plissada preta"], ["saiaazul", "Saia azul de margaridas"], ["legging", "Legging preta"]],
    inteiro: [["", "Nenhum"], ["floral", "Vestido floral"], ["estrelas", "Vestido estrelado"], ["fada", "Fada"], ["macacao", "Macacão jeans"], ["macazip", "Macacão de zíper"], ["florzinha", "Vestido de florzinhas"], ["princesa", "Vestido de princesa"], ["jardineira", "Jardineira verde e blusa de florzinhas"], ["praia", "Maiô listrado de praia"]],
    sapato: [["", "Descalça"], ["tenis", "Tênis rosa"], ["sapatilha", "Sapatilha"], ["bota", "Bota"], ["tenisgamer", "Tênis e meias"], ["tenischunky", "Tênis rosa e branco"], ["meiabranca", "Meias e tênis branco"], ["meiapreta", "Meias e tênis preto"], ["meiarosa", "Meias e tênis rosa"], ["maryjane", "Sapatinho boneca e meias de babado"], ["meiaverde", "Meias listradas e tênis verde"], ["botapelo", "Bota de inverno com pelinho"], ["chinelo", "Chinelo rosa"], ["galochas", "Galochas amarelas"], ["sandalialilas", "Sandália lilás"], ["allstar", "All Star vermelho"], ["patins", "Patins retrô"], ["crocslilas", "Crocs lilás"], ["ballet", "Sapatilha de ballet"], ["plataforma", "Sandália plataforma"], ["pantufacoelho", "Pantufa de coelhinho"], ["cowboy", "Bota cowboy marrom"], ["tenisesporte", "Tênis esportivo colorido"], ["gladiadora", "Sandália gladiadora"], ["maryjanevermelho", "Sapato Mary Jane"]],
    cabeca: [["", "Nada"], ["viseira", "Viseira rosa"], ["chapeu", "Chapéu de palha"], ["oculos", "Óculos escuros"], ["oculoscoracao", "Óculos de coração"], ["margaridas", "Presilha e brincos de margarida"], ["oculoscabeca", "Óculos de coração na cabeça"]],
    mochila: [["", "Nada"], ["mochila", "Mochila"], ["bolsa", "Bolsa de coração"], ["bolsapalha", "Bolsa de palha"]],
    lua: [["", "Sem acessório"], ["chapeu1", "Chapéu rosa"], ["chapeu2", "Chapéu de laço"], ["chapeu3", "Praiana"], ["flor", "Florzinha e gravata"], ["bone", "Boné e óculos escuros"], ["oculoscoracao", "Óculos de coração e laço"], ["viseira", "Viseira de palha"]],
    lua3: [["", "Sem roupinha"], ["jaqueta", "Jaqueta jeans"], ["leao", "Leãozinho"], ["dino", "Dinossauro"]],
    lua2: [["", "Nada"], ["coleira", "Coleira rosa"], ["lenco", "Lenço de bolinhas"], ["osso", "Osso de brinquedo"], ["bandana", "Lenço de flores"]],
  };
  // CENÁRIOS: [id, nome, emoji, arquivo]. Para ADICIONAR um cenário novo: coloque o WebP 16:9 (ex.: 1344x756) em img/cenas/ como cen-nome.webp,
  // a miniatura t-cen-nome.webp (320x180) e acrescente uma linha aqui. O primeiro é o padrão.
  const CENAS = [
    ["closet", "Closet", "👗", "closet.webp"],
    ["atelie-show", "Ateliê Fashion Show", "✨", "cen-atelie-show.webp"],
    ["fashion-show", "Passarela Fashion Show", "📸", "cen-fashion-show.webp"],
    ["jardim-flores", "Jardim das Flores", "🌸", "cen-jardim-flores.webp"],
    ["parque-diversoes", "Parque de Diversões", "🎠", "cen-parque-diversoes.webp"],
    ["praia-sol", "Praia do Sol", "🏖️", "cen-praia-sol.webp"],
    ["selva", "Trilha da Selva", "🌴", "cen-selva.webp"],
    ["inverno", "Vila de Inverno", "⛄", "cen-inverno.webp"],
    ["pelourinho", "Pelourinho, Salvador", "🎨", "cen-pelourinho.webp"],
    ["farol-barra", "Farol da Barra, Salvador", "🌊", "cen-farol-barra.webp"],
  ].map(([id, nome, emo, arq]) => ({ id, nome, emo, src: "img/cenas/" + arq, thumb: "img/cenas/" + (arq === "closet.webp" ? "t-cen-closet.webp" : "t-" + arq) }));
  const PAD = { inteiro: "", top: "", bottom: "short", sapato: "tenis", cabeca: "", mochila: "", lua: "", lua2: "", lua3: "" };
  const GRUPOS = { roupas: [["top", "👚 Blusas e casacos"], ["bottom", "👖 Parte de baixo"], ["inteiro", "👗 Vestidos e macacão"]], acess: [["cabeca", "🎀 Cabeça"], ["mochila", "🎒 Mochila e bolsa"]], calcados: [["sapato", "👟 Calçados"]], lua: [["lua3", "🧥 Roupinhas da Lua"], ["lua", "🎩 Chapéus e óculos da Lua"], ["lua2", "🧣 Pescoço e brinquedo da Lua"]] };
  const valido = (g, v) => D[g].some((o) => o[0] === v);
  let st = { ...PAD }, aba = "roupas", pronto = false;
  try {
    const x = JSON.parse(localStorage.getItem("atelie2") || "{}");
    if (x && typeof x === "object") for (const g in PAD) if (typeof x[g] === "string" && valido(g, x[g])) st[g] = x[g];
  } catch (e) {}
  const salva = () => { try { localStorage.setItem("atelie2", JSON.stringify(st)); } catch (e) {} };
  let cenaId = CENAS[0].id;
  try { const c = localStorage.getItem("atelie2cena"); if (CENAS.some((x) => x.id === c)) cenaId = c; } catch (e) {}
  const cenaAtual = () => CENAS.find((x) => x.id === cenaId) || CENAS[0];
  const nome = (g, v) => D[g].find((o) => o[0] === v)[1];

  // a Sophia básica fica sempre; as roupas entram em camadas por cima (parte de baixo, depois a de cima) e o cabelo da frente passa por cima de tudo
  const camadasSophia = () => [st.mochila === "mochila" && "mochila-tras", "look-basico", st.inteiro ? "inteiro-" + st.inteiro : [st.bottom && "bottom-" + st.bottom, st.top && "top-" + st.top], st.mochila === "mochila" && "mochila-frente", st.mochila === "bolsa" && "bolsa-coracao", st.mochila === "bolsapalha" && "bolsa-palha", st.sapato && "sap-" + st.sapato, "cabelo-frente", st.cabeca && "cab-" + st.cabeca].flat().filter(Boolean);
  const CAPUZ = ["leao"]; // fantasias com capuz: escondem as orelhas da Lua
  // o leãozinho tem camadas próprias: forro do capuz (atrás da Lua), cabecinha da Lua sem orelhas, roupa e perninhas da frente saindo das mangas (o rostinho é o original da Lua)
  const LEAO = ["lua-leao-fundo", "lua-base-leao3", "lua-leao", "lua-leao-pernas"];
  // o dinossauro segue o mesmo esquema: forro do capuz (atrás), cabecinha da Lua sem orelhas (recortada para não passar da fantasia) e a fantasia por cima, com o formato do capuz aberto
  const DINO = ["lua-dino-novo-fundo", "lua-dino-novo-cabeca", "lua-dino-novo"];
  const camadasLua = () => [...(st.lua3 === "leao" ? LEAO : st.lua3 === "dino" ? DINO : [CAPUZ.includes(st.lua3) ? "lua-base-capuz" : "lua-base", st.lua3 && "lua-" + st.lua3]), st.lua2 && "lua-" + st.lua2, st.lua && "lua-" + st.lua].filter(Boolean);
  const pinta = (el, lista) => { el.innerHTML = lista.map((n) => `<img src="${IMG}${n}.webp" alt="" draggable="false" decoding="async">`).join(""); };

  const descLook = () => (st.inteiro ? nome("inteiro", st.inteiro) : [st.top && nome("top", st.top), st.bottom && nome("bottom", st.bottom)].filter(Boolean).join(" e ") || "a roupa básica");
  function desenha() {
    pinta($("#atSophia"), camadasSophia()); pinta($("#atLua"), camadasLua());
    $("#atSophia").setAttribute("aria-label", `Sophia com ${descLook()}. Toque para ela dar um pulinho.`);
    $("#atLua").setAttribute("aria-label", `Lua com ${[st.lua3 && nome("lua3", st.lua3), nome("lua", st.lua)].filter(Boolean).join(" e ")}. Toque para ela latir.`);
  }
  const thumb = (g, v) => {
    if (!v) return `<span class="at-th nada" aria-hidden="true">🚫</span>`;
    const t = { top: "top-" + v, bottom: "bottom-" + v, inteiro: "inteiro-" + v, sapato: "sap-" + v, cabeca: "cab-" + v, mochila: v === "bolsa" ? "bolsa-coracao" : v === "bolsapalha" ? "bolsa-palha" : "mochila", lua: "lua-" + v, lua2: "lua-" + v, lua3: v === "dino" ? "lua-dino-novo" : "lua-" + v }[g];
    return `<img class="at-th" src="${IMG}t-${t}.webp" alt="" loading="lazy" decoding="async">`;
  };
  // vitrine: todas as categorias da aba ficam expostas ao mesmo tempo, cada uma na sua prateleira (nada para abrir ou fechar)
  const prateleira = ([g, rot]) => {
    const chips = D[g].map(([v, n]) => `<button type="button" class="chip${st[g] === v ? " on" : ""}" data-g="${g}" data-v="${v}" aria-pressed="${st[g] === v}">${thumb(g, v)}<small>${n}</small></button>`).join("");
    return `<div class="prateleira" data-g="${g}" role="group" aria-labelledby="pr-${g}"><h4 class="pr-topo" id="pr-${g}"><span class="pr-rot">${rot}</span><span class="pr-atual"><span class="pr-mini">${thumb(g, st[g])}</span><span class="pr-nome">${nome(g, st[g])}</span></span></h4><div class="chips">${chips}</div></div>`;
  };
  function painel() {
    document.querySelectorAll("#atAbas .aba").forEach((b) => { const on = b.dataset.aba === aba; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    $("#atPainel").innerHTML = GRUPOS[aba].map(prateleira).join("");
  }
  // atualiza só as marcações (sem refazer a vitrine), para não perder o lugar da rolagem
  function marca() {
    document.querySelectorAll("#atPainel .chip").forEach((b) => { const on = st[b.dataset.g] === b.dataset.v; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    document.querySelectorAll("#atPainel .prateleira").forEach((sec) => { const g = sec.dataset.g; sec.querySelector(".pr-mini").innerHTML = thumb(g, st[g]); sec.querySelector(".pr-nome").textContent = nome(g, st[g]); });
  }
  const avisa = (t) => ($("#atStatus").textContent = t);
  const recompensa = (x, y) => { try { vestiu(x, y); } catch (e) {} };
  const salto = (el) => { el.classList.remove("at-pula"); void el.offsetWidth; el.classList.add("at-pula"); setTimeout(() => el.classList.remove("at-pula"), 700); };

  $("#atAbas").onclick = (e) => { const b = e.target.closest("[data-aba]"); if (b) { aba = b.dataset.aba; painel(); } };
  $("#atPainel").onclick = (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    const g = b.dataset.g, v = b.dataset.v;
    st[g] = v;
    if (g === "inteiro" && v) { st.top = ""; st.bottom = ""; }           // vestido/macacão substitui blusa e parte de baixo
    if ((g === "top" || g === "bottom") && v) st.inteiro = "";
    salva(); desenha(); marca(); avisa(`${nome(g, v)} escolhido.`);
    const r = b.getBoundingClientRect(); recompensa(r.left + r.width / 2, r.top);
    salto(g.startsWith("lua") ? $("#atLua") : $("#atSophia"));
  };
  const rnd = (a) => a[Math.floor(Math.random() * a.length)][0];
  $("#atSurpresa").onclick = (e) => {
    const inteiro = Math.random() < 0.3 ? rnd(D.inteiro.slice(1)) : "";
    st = { inteiro, top: inteiro ? "" : rnd(D.top.slice(1)), bottom: inteiro ? "" : rnd(D.bottom.slice(1)), sapato: rnd(D.sapato), cabeca: Math.random() < 0.4 ? rnd(D.cabeca.slice(1)) : "", mochila: Math.random() < 0.3 ? rnd(D.mochila.slice(1)) : "", lua: rnd(D.lua), lua2: Math.random() < 0.5 ? rnd(D.lua2.slice(1)) : "", lua3: Math.random() < 0.3 ? rnd(D.lua3.slice(1)) : "" };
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
      const fundo = await carrega(cenaAtual().src); x.drawImage(fundo, 0, 0, W, H);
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
  const aquece = () => { if (pronto) return; pronto = true; ["top", "bottom", "inteiro", "sapato", "cabeca", "lua", "lua2", "lua3"].forEach((g) => D[g].forEach(([v]) => { if (v && !(g === "lua3" && v === "dino")) new Image().src = IMG + { top: "top-", bottom: "bottom-", inteiro: "inteiro-", sapato: "sap-", cabeca: "cab-", lua: "lua-", lua2: "lua-", lua3: "lua-" }[g] + v + ".webp"; })); ["lua-base-capuz", ...DINO, "lua-leao-fundo", "lua-base-leao3", "lua-leao-pernas", "look-basico", "cabelo-frente", "mochila-tras", "mochila-frente", "bolsa-coracao", "bolsa-palha"].forEach((n) => (new Image().src = IMG + n + ".webp")); new Image().src = cenaAtual().src; };
  if ("IntersectionObserver" in window) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { aquece(); o.disconnect(); } }, { rootMargin: "600px" }).observe($("#atelie")); else aquece();
  // vida própria: de vez em quando a Lua e a Sophia dão um pulinho sozinhas (só com o Ateliê na tela e se o aparelho não pediu menos movimento)
  const poucoMov = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let naTela = false;
  if ("IntersectionObserver" in window) new IntersectionObserver((es) => { naTela = es[0].isIntersecting; }).observe(cena);
  const vida = (el, min, max) => { const volta = () => setTimeout(() => { if (naTela && !document.hidden) salto(el); volta(); }, min + Math.random() * (max - min)); volta(); };
  if (!poucoMov) { vida($("#atLua"), 5000, 9000); vida($("#atSophia"), 11000, 18000); }

  // 🖼️ botão Cenários: abre uma janelinha com os cenários (a escolha fica salva neste aparelho)
  const cenBtn = $("#atCenBtn"), cenPainel = $("#atCenPainel"), cenGrade = $("#atCenGrade");
  document.body.appendChild(cenPainel); // fica no corpo da página para aparecer por cima, até no Ateliê em tela cheia
  const poucoMovCen = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const aplicaFundo = (c, animar) => {
    const todos = cena.querySelectorAll(".at-fundo"), antigo = todos[todos.length - 1];
    const novo = document.createElement("div"); novo.className = "at-fundo"; novo.setAttribute("aria-hidden", "true"); novo.style.backgroundImage = `url(${c.src})`;
    if (animar && antigo && !poucoMovCen) { novo.classList.add("entra"); antigo.after(novo); setTimeout(() => cena.querySelectorAll(".at-fundo").forEach((f) => { if (f !== novo) f.remove(); }), 600); }
    else { cena.querySelectorAll(".at-fundo").forEach((f) => f.remove()); cena.prepend(novo); }
  };
  const montaCenas = () => { cenGrade.innerHTML = CENAS.map((c) => `<button type="button" class="at-cen-op${c.id === cenaId ? " on" : ""}" data-c="${c.id}" aria-pressed="${c.id === cenaId}"><img src="${c.thumb}" alt="" width="320" height="180" decoding="async"><span>${c.emo} ${c.nome}</span></button>`).join(""); };
  const abreCenas = (abrir) => {
    if (abrir) { montaCenas(); cenPainel.hidden = false; cenBtn.setAttribute("aria-expanded", "true"); (cenGrade.querySelector(".on") || cenGrade.firstElementChild).focus({ preventScroll: true }); }
    else { cenPainel.hidden = true; cenBtn.setAttribute("aria-expanded", "false"); }
  };
  cenBtn.onclick = () => abreCenas(cenPainel.hidden);
  $("#atCenX").onclick = () => { abreCenas(false); cenBtn.focus({ preventScroll: true }); };
  cenPainel.onclick = (e) => {
    if (e.target === cenPainel) { abreCenas(false); return; } // clicou fora da caixa
    const b = e.target.closest(".at-cen-op"); if (!b) return;
    const c = CENAS.find((x) => x.id === b.dataset.c); if (!c) return;
    const img = new Image();
    const troca = () => {
      cenaId = c.id; try { localStorage.setItem("atelie2cena", cenaId); } catch (x) {}
      aplicaFundo(c, true); abreCenas(false); cenBtn.focus({ preventScroll: true }); avisa(`Cenário: ${c.nome}.`);
      const r = cenBtn.getBoundingClientRect(); recompensa(r.left + r.width / 2, r.top);
    };
    img.onload = img.onerror = troca; img.src = c.src;
  };
  // Esc fecha só a janelinha (e não o Ateliê inteiro)
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !cenPainel.hidden) { e.stopPropagation(); abreCenas(false); cenBtn.focus({ preventScroll: true }); } }, true);
  aplicaFundo(cenaAtual(), false);
  desenha(); painel();
})();
