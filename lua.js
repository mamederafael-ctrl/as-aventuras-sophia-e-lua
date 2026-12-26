/* Lua Virtual: cuide da Lua (alimentar, brincar, carinho, dormir). Tudo fica só no aparelho. */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const palco = $("lvPalco");
  if (!palco) return;
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lim = (v) => Math.max(0, Math.min(100, v));
  const img = $("lvImg"), ALT = { feliz: "Lua feliz", come: "Lua comendo biscoito", dorme: "Lua dormindo", brinca: "Lua brincando", triste: "Lua carente" };
  const POSE = { feliz: "patinha" }, arte = (n) => "img/lua-" + (POSE[n] || n) + ".webp";
  addEventListener("load", () => setTimeout(() => ["feliz", "come", "dorme", "brinca", "triste"].forEach((n) => { new Image().src = arte(n); }), 3000));
  const CENA = { feliz: "sala", come: "cozinha", brinca: "parque", dorme: "quarto", triste: "sala" };
  // na sala a Lua fica sentada

  let cur = "", forca = null, tPose;
  let s = { f: 80, h: 80, e: 80 }, dorme = false, cuidados = 0, radiante = false, tFala = 0, tLatido = 0;

  // Relógios, como no Tamagotchi (tempos em segundos: mude aqui)
  const ESPERA = { cochilo: 60, semSono: 180, lvComer: 45, lvBrincar: 30, lvCarinho: 10 };
  const ate = {};
  const falta = (k) => Math.max(0, Math.ceil(((ate[k] || 0) - Date.now()) / 1000));
  const marca = (k, de = Date.now()) => { ate[k] = de + ESPERA[k] * 1000; };
  const hora = (n) => Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");

  // carrega o que foi salvo (validado) e aplica o tempo que passou longe
  try {
    const x = JSON.parse(localStorage.getItem("luaVirtual") || "{}");
    if (x && typeof x === "object") {
      ["f", "h", "e"].forEach((k) => { if (typeof x[k] === "number" && isFinite(x[k])) s[k] = lim(x[k]); });
      const min = Math.max(0, Math.min(240, (Date.now() - (+x.t || Date.now())) / 60000));
      s.f = Math.max(25, s.f - min * 0.5); s.h = Math.max(25, s.h - min * 0.4); s.e = Math.max(30, s.e - min * 0.2);
      // os relógios continuam contando mesmo com a página fechada
      Object.keys(ESPERA).forEach((k) => { const v = x.ate && +x.ate[k]; if (v > 0) ate[k] = Math.min(v, Date.now() + ESPERA[k] * 1000); });
      if (falta("cochilo")) dorme = true;
      else if (x.dorme) { s.e = 100; marca("semSono", ate.cochilo || Date.now()); }
    }
  } catch (e) {}
  const salva = () => { try { localStorage.setItem("luaVirtual", JSON.stringify({ f: s.f, h: s.h, e: s.e, t: Date.now(), ate, dorme })); } catch (e) {} };

  const FALAS = {
    fome: ["Tô com fominha… 🍪", "Minha barriguinha tá roncando! Au!"],
    triste: ["Quero carinho… 🥺", "Brinca comigo? 🎾"],
    cansada: ["Tô cansadinha… 😴", "Preciso de uma sonequinha."],
    feliz: ["Au au! Te amo! 💖", "Melhor dia da vida! ✨", "A Sophia ia adorar isso! 🐾"],
    ok: ["Oi! Vamos brincar? 🐶", "Au! Tô aqui!"],
    dorme: ["Zzz… biscoitos… zzz"],
  };
  const sorteia = (a) => a[Math.floor(Math.random() * a.length)];
  const fala = (t, forca) => {
    if (!forca && Date.now() - tFala < 2500) return;
    tFala = Date.now(); $("lvFala").textContent = t;
  };
  const humor = () => {
    if (dorme) return { k: "dorme", e: "😴" };
    const m = Math.min(s.f, s.h, s.e);
    if (m < 30) return { k: s.f === m ? "fome" : s.h === m ? "triste" : "cansada", e: "😢" };
    if (s.f > 75 && s.h > 75 && s.e > 60) return { k: "feliz", e: "😍" };
    return { k: "ok", e: "🙂" };
  };
  const BOTAO = { lvComer: ["🍪", "Biscoito"], lvBrincar: ["🎾", "Brincar"], lvCarinho: ["🤗", "Carinho"], lvDormir: ["😴", "Dormir"] };
  function relogios() {
    Object.entries(BOTAO).forEach(([id, [icone, nome]]) => {
      const sono = id === "lvDormir";
      const n = sono ? (dorme ? falta("cochilo") : s.e < 15 ? 0 : falta("semSono")) : falta(id);
      const b = $(id), html = `<i aria-hidden="true">${n ? "⏰" : icone}</i> ${n ? hora(n) : nome}`;
      if (b.innerHTML !== html) b.innerHTML = html;
      b.disabled = n > 0 || dorme;
      b.setAttribute("aria-label", n ? `${nome}: espere ${n} segundos` : nome);
    });
    $("lvRelogio").hidden = !dorme;
    $("lvRelogio").textContent = "⏰ Acorda em " + hora(falta("cochilo"));
  }
  function pinta() {
    [["f", "lvFome"], ["h", "lvFeliz"], ["e", "lvEnergia"]].forEach(([k, id]) => {
      const b = $(id), v = Math.round(s[k]);
      b.style.setProperty("--v", v + "%"); b.classList.toggle("baixa", v < 30); b.setAttribute("aria-valuenow", v);
    });
    const m = humor();
    $("lvHumor").textContent = "Humor da Lua: " + m.e;
    palco.classList.toggle("triste", m.e === "😢");
    const p = forca || (dorme ? "dorme" : m.e === "😢" ? "triste" : "feliz");
    palco.dataset.cena = CENA[p];
    if (p !== cur) { cur = p; img.src = arte(p); img.alt = ALT[p]; if (!rm) $("lvLua").animate([{ opacity: 0.15 }, { opacity: 1 }], 350); }
    palco.classList.toggle("dorme", dorme);
    relogios();
    return m;
  }
  const anima = (cls, ms) => { if (rm) return; palco.classList.remove("pula", "faz", "come"); void palco.offsetWidth; palco.classList.add(cls); setTimeout(() => palco.classList.remove(cls), ms); };
  const solta = (emo, n, cls = "lv-cor") => {
    for (let i = 0; i < n; i++) {
      const e = document.createElement("span");
      e.className = "lv-item " + cls; e.textContent = emo;
      if (cls === "lv-cor") { e.style.left = 30 + Math.random() * 40 + "%"; e.style.top = 30 + Math.random() * 20 + "%"; e.style.animationDelay = i * 0.12 + "s"; }
      palco.appendChild(e); setTimeout(() => e.remove(), 1600 + i * 120);
    }
  };
  const pose = (n, ms) => { forca = n; clearTimeout(tPose); tPose = setTimeout(() => { forca = null; pinta(); }, ms); pinta(); };
  const som = (t) => { try { if (typeof somQuiz === "function") somQuiz(t); } catch (e) {} };
  const late = () => { if (Date.now() - tLatido > 1500) { tLatido = Date.now(); try { if (typeof latir === "function") latir(); } catch (e) {} } };
  function cuidou() {
    cuidados++;
    const r = palco.getBoundingClientRect();
    if (cuidados % 6 === 0) { try { ganhaEstrelas(1, r.left + r.width / 2, r.top + 40); } catch (e) {} fala("Ganhou uma estrelinha por cuidar de mim! ⭐", true); }
    if (s.f >= 80 && s.h >= 80 && s.e >= 80) {
      if (!radiante) { radiante = true; try { ganhaEstrelas(2, r.left + r.width / 2, r.top + 40); confete(r.left + r.width / 2, r.top + r.height / 2, 80); } catch (e) {} fala("Estou radiante! Obrigada! 🌟", true); }
    } else if (Math.min(s.f, s.h, s.e) < 60) radiante = false;
    pinta(); salva();
  }
  $("lvComer").onclick = () => {
    if (dorme || falta("lvComer")) return;
    if (s.f >= 95) { fala("Tô cheinha! Mais tarde, tá? 😋", true); return; }
    marca("lvComer"); pose("come", 3200); anima("come", 1000); solta("😋", 1);
    s.f = lim(s.f + 25); s.h = lim(s.h + 3); som("certo"); fala("Nham nham! Que delícia! 🍪", true); cuidou();
  };
  $("lvBrincar").onclick = () => {
    if (dorme || falta("lvBrincar")) return;
    if (s.e < 15) { fala("Tô sem energia… preciso dormir 😴", true); return; }
    marca("lvBrincar"); pose("brinca", 2600); anima("pula", 800); solta("💖", 3);
    s.h = lim(s.h + 15); s.e = lim(s.e - 10); s.f = lim(s.f - 5); late(); fala("Au au! Joga de novo! 🎾", true); cuidou();
  };
  const carinho = () => {
    if (dorme) { fala("Shhh… a Lua está dormindo 🤫", true); return; }
    if (falta("lvCarinho")) return;
    marca("lvCarinho");
    forca = null; clearTimeout(tPose); pinta(); anima("faz", 650); solta("💖", 2); s.h = lim(s.h + 8); fala(sorteia(FALAS.feliz), true); cuidou();
  };
  $("lvCarinho").onclick = carinho; $("lvLua").onclick = carinho;
  $("lvDormir").onclick = () => {
    if (dorme) return;
    if (falta("semSono") && s.e >= 15) { fala("Ainda não tô com sono! 🐶", true); return; }
    forca = null; clearTimeout(tPose); dorme = true; marca("cochilo");
    fala("Boa noite… zzz 🌙", true); pinta(); salva();
  };

  // o tempo passa: a Lua dá fome e sono; dormindo ela recupera a energia
  setInterval(() => {
    if (document.hidden) return;
    if (dorme) { s.e = lim(s.e + 2); s.f = lim(s.f - 0.04); if (!falta("cochilo")) { dorme = false; s.e = 100; marca("semSono"); fala("Acordei novinha em folha! ☀️", true); salva(); } }
    else { s.f = lim(s.f - 0.12); s.h = lim(s.h - 0.1); s.e = lim(s.e - 0.05); }
    const m = pinta(); if (!dorme && m.k !== "feliz") fala(sorteia(FALAS[m.k])); else if (dorme) fala(FALAS.dorme[0]);
    if (Math.random() < 0.05) salva();
  }, 1000);
  addEventListener("pagehide", salva);
  fala(sorteia(FALAS[humor().k]), true); pinta();
})();
