/* ===== CONFIGURAÇÃO (só o papai mexe) ===== */
const GOAT = "";        // código do GoatCounter, ex.: "sophiaelua"
const FORM_RECADO = "https://docs.google.com/forms/d/e/1FAIpQLScwhJYeAvDdynOvFC8nUvuDvirS9NvRvdRbnI_FRKazZbCGBg/viewform"; // link do Google Forms para enviar recadinho
const RECADOS = [       // só o que o papai aprovar. Use apelido, nunca nome completo
  { de: "Lua 🐶", texto: "Au au! Bem-vinda ao nosso cantinho. Que bom que você veio brincar! 🐾" },
  { de: "- Bia e Lucas", texto: "Que site fofo! Amamos as histórias e os jogos! 💕" },
  { de: "- Júlia", texto: "Sophia e Lua, vocês são as melhores! Quero mais quadrinhos! 🎨" },
  { de: "- Papai", texto: "Te amo filha 💗" },
];

(() => {
  const el = (id) => document.getElementById(id);
  RECADOS.forEach((r) => {
    const li = document.createElement("li"), p = document.createElement("p"), b = document.createElement("b");
    p.textContent = r.texto; b.textContent = r.de; li.append(p, b); el("mural").append(li);
  });
  if (/^https:\/\/(forms\.gle|docs\.google\.com\/forms)\//.test(FORM_RECADO)) {
    el("recadoLink").href = FORM_RECADO;
  } else {
    el("recadoLink").addEventListener("click", (e) => {
      e.preventDefault(); el("recadoAviso").textContent = "O envio de recadinhos abre em breve! 🐾";
    });
  }

  /* visitas deste aparelho: fica só no navegador; conta 1 por sessão */
  try {
    let n = Number(localStorage.getItem("visitas")) || 0;
    if (!sessionStorage.getItem("contou")) {
      localStorage.setItem("visitas", ++n); sessionStorage.setItem("contou", "1");
    }
    el("minhasVisitas").textContent = n > 1 ? `Esta é a sua ${n}ª visita! 🐾` : "Esta é a sua primeira visita! 🎉";
  } catch {}

  /* total do site: conta só no domínio real */
  if (!/^[a-z0-9-]+$/.test(GOAT) || !location.hostname.endsWith("sophiaelua.com.br")) return;
  const base = `https://${GOAT}.goatcounter.com`;
  const pixel = new Image();
  pixel.src = `${base}/count?p=/&rnd=${Math.random()}`;
  fetch(`${base}/counter/TOTAL.json`).then((r) => (r.ok ? r.json() : Promise.reject())).then((d) => {
    el("totalN").textContent = d.count; el("total").hidden = false;
  }).catch(() => {});
})();
