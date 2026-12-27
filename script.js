// Troque aqui se mudar a pasta (ou o CDN) dos quadros do Ep. 2
const PASTA_EP2 = "img/ep2-praia/";

const EPISODIOS = [
  {
    id: 1,
    titulo: "O Concurso Pet-Estrela",
    categoria: "Amizade",
    tags: ["Concurso", "Amizade"],
    quadros: 6,
    paginas: [1, 2, 3, 4, 5, 6].map((n) => `assets/historias/concurso-pet-estrela/0${n}.webp`),
    capa: "assets/historias/concurso-pet-estrela/capa-v3-ep.webp",
    falas: [
      "Sophia no parque: Oi, Lua! Pronta para mais uma pose? Lua: Sempre, Sophia!",
      "Sophia: Viu só, Lua? Um concurso para pet-estrelas! É a sua chance! Lua pensa: Talento? Eu sei dar a patinha e latir bem alto!",
      "Sophia: Vamos treinar, Lua! Senta! A patinha! A Lua levanta a pata: Patinha! Consegui!",
      "Sophia: Oh não, a Lua está nervosa! O concorrente é enorme! Lua pensa: Ele é muito grande! Não vou conseguir!",
      "Sophia: Lua, olhe para mim! Lembra? Sorrisão e pose de estrela! Você é a minha pequena estrela, não importa o tamanho! A Lua faz a pose: Sorrisão!",
      "Sophia com o troféu: Nós conseguimos, Lua! Campeãs do Concurso Pet-Estrela! Lua: Au au! Agora, bora comemorar no food truck!",
    ],
    resumo:
      "A Sophia descobre um concurso de pet-estrelas e treina a Lua para mostrar seu talento. No grande dia, a Lua se assusta com um concorrente enorme, mas a Sophia lembra que o tamanho não importa.",
    momentos: [
      "Sophia e Lua posam para fotos no parque",
      "Treino: senta e dá a patinha",
      "As duas são campeãs do Concurso Pet-Estrela",
    ],
  },
  {
    id: 2,
    titulo: "Aventuras na Praia do Guardião",
    categoria: "Natureza",
    tags: ["Praia", "Natureza"],
    quadros: 6,
    paginas: ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp"].map((f) => PASTA_EP2 + f),
    falas: [
      "Sophia e Lua no food truck: Vamos levar lanchinhos saudáveis para a praia!",
      "Na praia, Sophia diz: O dia está perfeito! Vamos encontrar o lugar certo. Lua: Au au!",
      "Sophia vê lixo e uma tartaruga: Nossa, que vergonha! Tanta sujeira.",
      "Sophia recolhe garrafas: Vamos, Lua! Operação Limpeza Total! Lua: Au!",
      "Diante de um baú na areia, Sophia pergunta: Uau! O que você achou?",
      "Sophia com um troféu: Conseguimos! Limpamos a praia e Lua é uma heroína! Lua: Au au! Sorrisão!",
    ],
    capa: "img/capa-ep2-v3-ep.webp",
    resumo:
      "Com lanchinhos saudáveis do food truck, Sophia e Lua passeiam pela praia, mas encontram lixo por toda parte e uma tartaruguinha. É hora da Operação Limpeza Total! No fim, a Lua desenterra um baú do tesouro.",
    momentos: [
      "Lanchinhos saudáveis feitos no food truck",
      "Operação Limpeza Total na praia",
      "A Lua acha um baú do tesouro e a dupla ganha um troféu",
    ],
  },
  {
    id: 3,
    titulo: "Novas Aventuras: Super-Lua",
    categoria: "Ciência",
    tags: ["Ciência", "Livros"],
    quadros: 6,
    paginas: [1, 2, 3, 4, 5, 6].map((n) => `assets/historias/superlua/0${n}.webp`),
    capa: "assets/historias/superlua/capa-v4.webp",
    falas: [
      "Na biblioteca, Sophia diz: Olha, Lua! Uma seção inteira de livros só sobre super-heróis de estimação! Vamos escolher um! Lua: Super-Lua? Eu gosto disso! Professora: Que descoberta incrível!",
      "Sophia: Vamos treinar agilidade, Lua! Pelo túnel... isso! Lua: Eu sou rápida como o vento!",
      "No laboratório, Sophia diz: Olha, Lua! O Super-Sopro está quase pronto! Vamos testar! Lua: Estou pronta para voar, Sophia!",
      "Lua sai voando: Uau! Eu estou voando de verdade! Sophia: Deu certo, Lua! Você é a Super-Lua!",
      "Um gatinho está preso na árvore. Sophia: Isso, Lua! Salva o gatinho! Lua: Não se preocupe, amiguinho! Eu te ajudo!",
      "Na festa da escola, Sophia diz: Você foi incrível, Lua! A nossa maior aventura! Lua: E estou pronta para a próxima! Fim... por enquanto!",
    ],
    resumo:
      "Um livro de super-heróis de estimação inspira a dupla. Depois do treino de agilidade, Sophia testa o Super-Sopro e a Lua sai voando! Agora a Super-Lua tem um gatinho para salvar.",
    momentos: [
      "Biblioteca com livros de super-heróis de estimação",
      "O Super-Sopro faz a Lua voar",
      "A Super-Lua salva o gatinho na árvore",
    ],
  },
  {
    id: 4,
    titulo: "O Castelo do Fantasma",
    categoria: "Mistério",
    tags: ["Mistério", "Receitas"],
    quadros: 8,
    paginas: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `assets/historias/castelo-do-fantasma/0${n}.webp`),
    capa: "assets/historias/castelo-do-fantasma/capa-v2.webp",
    falas: [
      "Noite. Sophia diz no portão do castelo: A última vez foi incrível, mas hoje é outra história, Lua! Sem futebol! Lua: Au au!",
      "Sophia: Aqui está tão silencioso. Cadê o nosso amigo fan...",
      "Fantasma: Uhu! Vocês voltaram! Estava procurando minha Esfera das Estrelas Perdidas! Sophia: Uma caça ao tesouro bibliográfico?",
      "Fantasma: Meu tataravô escondeu uma receita secreta de Bolo de Chocolate Estrelar! Lua: Eu amo bolo! Vamos resolver!",
      "Fantasma: O mapa aponta para o espelho dourado! Lua: Tem uma estrela brilhando lá dentro! Vamos ver o que é!",
      "Fantasma: Conseguimos! A receita estava aqui! Sophia: Agora só falta cozinhar!",
      "Fantasma: Uma pitada de poeira estrelar e pronto! Sophia: Já consigo sentir o cheiro do bolo!",
      "Fantasma: Ficou perfeito! Sophia: Missão cumprida! Até a próxima aventura, amigo!",
    ],
    resumo:
      "De noite, Sophia e Lua voltam ao castelo e reencontram o amigo fantasma. Um mapa leva os três até o espelho dourado, onde está a receita do Bolo de Chocolate Estrelar.",
    momentos: [
      "A volta ao castelo numa noite de lua cheia",
      "O mapa e a estrela no espelho dourado",
      "O Bolo de Chocolate Estrelar fica pronto",
    ],
  },
  {
    id: 5,
    titulo: "Aventura na Idade dos Dinossauros",
    categoria: "Aventura",
    tags: ["Dinossauros", "Aventura"],
    quadros: 7,
    paginas: [1, 2, 3, 4, 5, 6, 7].map((n) => `assets/historias/dinossauros/0${n}.webp`),
    capa: "assets/historias/dinossauros/capa-v2.webp",
    falas: [
      "Perto de um vulcão, Sophia diz: Uau, Lua! Olha só onde nós viemos parar! Lua: Au! Au!",
      "Sophia: Olha, Lua! Um estegossauro perto do rio! Lua: Au! Au!",
      "Sophia: Cuidado, Lua! Um velociraptor! Lua: Au! Au! Au!",
      "Escondida na caverna, Sophia diz: Shhh! Ele passou direto! Estamos a salvo! Lua: Au... au!",
      "Sophia: Olha só onde a saída deu! Um tricerátopo amigável! Lua: Au! Au!",
      "Sob a lua cheia, Sophia diz: Lua! Esta pegada brilhante mostra o caminho de volta! Lua: Au! Au!",
      "Diante do portal, Sophia diz: Conseguimos! Tchau, dinossauros! Até a próxima! Lua: Au! Au!",
    ],
    resumo:
      "Sophia e Lua vão parar na era dos dinossauros. Depois de ver um estegossauro e escapar de um velociraptor numa caverna, elas conhecem um tricerátopo amigável e seguem uma pegada brilhante até o portal de volta.",
    momentos: [
      "Um estegossauro perto do rio",
      "Esconderijo na caverna",
      "A pegada brilhante e o portal de volta",
    ],
  },
  {
    id: 6,
    titulo: "Aventura na Floresta Encantada",
    categoria: "Magia",
    tags: ["Floresta", "Fada"],
    quadros: 6,
    paginas: [1, 2, 3, 4, 5, 6].map((n) => `assets/historias/floresta-encantada/0${n}.webp`),
    capa: "assets/historias/floresta-encantada/capa-v2.webp",
    falas: [
      "Na floresta de cogumelos gigantes, Sophia diz: Que floresta mágica, Lua! Vamos descobrir seus segredos! Lua: Au! Au!",
      "Sophia: Olha, Lua! Uma fada nos guiando por esse jardim! Lua: Au! Au!",
      "Na ponte de cipós, Sophia diz: Quase lá, Lua! Olha o reflexo do arco-íris na água! Lua: Au! Au!",
      "Um macaquinho pega o laço. Sophia: Ei! Devolve meu laço, seu travesso! Lua: Deixa comigo! Vou buscar!",
      "Sophia: Isso aí, Lua! Você pegou o laço no pulo! Lua: Peguei! Agora já tô levando de volta!",
      "Perto da cachoeira, Sophia diz: Você recuperou meu laço, Lua! E olha quem veio conhecer a gente! Lua: Missão cumprida! Ele é tão fofo que parece feito de nuvem!",
    ],
    resumo:
      "Numa floresta mágica de cogumelos gigantes, uma fada guia Sophia e Lua até uma ponte com vista para o arco-íris. Quando um macaquinho leva o laço da Sophia, a Lua salta para recuperá-lo. No fim, um unicórnio bebê aparece perto da cachoeira.",
    momentos: ["A fada no jardim encantado", "A Lua pega o laço no pulo", "O unicórnio bebê na cachoeira"],
  },
  {
    id: 7,
    titulo: "Aventura no Fundo do Mar",
    categoria: "Aventura",
    tags: ["Mar", "Natureza"],
    quadros: 7,
    paginas: [1, 2, 3, 4, 5, 6, 7].map((n) => `assets/historias/fundo-do-mar/0${n}.webp`),
    capa: "assets/historias/fundo-do-mar/capa-v2.webp",
    falas: [
      "Sophia mergulha com a Lua: Uau, Lua! Olha esse recife! Lua: Au! Au!",
      "Perto dos golfinhos, Sophia diz: Eles são tão lindos! Lua: Au! Au!",
      "Sophia: Olá, Sr. Tartaruga! Que gigante legal! Lua: Au! Au!",
      "Sophia vê um polvo roxo: Que polvo curioso! Lua: Au! Au!",
      "Ao lado de um baú cheio de ouro, Sophia diz: Um navio pirata! Que demais! Lua: Au! Au! Tesouro!",
      "Sophia: Corre, Lua! Um tubarão! Lua: Au! Au! Au!",
      "Dentro de uma caverna, Sophia diz: Ufaa! Conseguimos despistar ele! Lua: Au! Au! Ufa!",
    ],
    resumo: "Mergulhando num recife colorido, Sophia e Lua veem golfinhos, cumprimentam o Sr. Tartaruga e encontram um polvo roxo e um navio pirata com tesouro. Quando um tubarão aparece, elas fogem e conseguem despistar ele.",
    momentos: ["Os golfinhos e o Sr. Tartaruga", "O navio pirata e o baú de tesouro", "A fuga do tubarão"],
  },
];

const YOUTUBE_URL = "https://www.youtube.com/@SophiaGames1817";
const FRASES = [
  "Uma menina cheia de estilo...",
  "uma cachorrinha pequena com coração gigante...",
  "e muitas histórias para contar! 🐾",
];
const QUIZ = [
  {
    p: "Qual é o nome da cachorrinha?",
    o: ["Estrela", "Lua", "Nuvem"],
    c: 1,
  },
  {
    p: "Qual truque a Lua sabe fazer?",
    o: ["Dar a patinha", "Miar", "Cantar"],
    c: 0,
  },
  { p: "De que cor é o food truck?", o: ["Azul", "Verde", "Rosa"], c: 2 },
  {
    p: "De que concurso a Lua participou?",
    o: ["Pet-Estrela", "Corrida de gatos", "Show de mágica"],
    c: 0,
  },
  {
    p: "Depois de vencer o concurso, onde a Lua quer comemorar?",
    o: ["Na biblioteca", "No food truck", "Na praia"],
    c: 1,
  },
  {
    p: "Onde elas fizeram a Operação Limpeza Total?",
    o: ["Na floresta", "Na praia", "No parque"],
    c: 1,
  },
  {
    p: "Que bichinho elas encontram na praia?",
    o: ["Uma tartaruguinha", "Um caranguejo", "Uma foca"],
    c: 0,
  },
  {
    p: "O que a Lua descobre enterrado na areia?",
    o: ["Um baú do tesouro", "Uma bola", "Um osso gigante"],
    c: 0,
  },
  {
    p: "Que livros elas procuram na biblioteca?",
    o: ["De super-heróis de estimação", "De fantasmas", "De receitas"],
    c: 0,
  },
  {
    p: "Como se chama a mistura que a Sophia testa no laboratório?",
    o: ["Super-Sono", "Super-Sopro", "Super-Fome"],
    c: 1,
  },
  { p: "Para onde o mapa do fantasma aponta?", o: ["Para o portão", "Para o espelho dourado", "Para o baú"], c: 1 },
  {
    p: "Qual bolo está na receita do fantasma?",
    o: ["Bolo de cenoura", "Bolo de Chocolate Estrelar", "Bolo de morango"],
    c: 1,
  },
  { p: "O que brilha dentro do espelho dourado?", o: ["Uma estrela", "Uma coroa", "Um osso"], c: 0 },
  {
    p: "Que palavras a Sophia lembra à Lua para acalmá-la no concurso?",
    o: ["Corre e pula", "Sorrisão e pose de estrela", "Senta e fica"],
    c: 1,
  },
  {
    p: "Como era o concorrente que assustou a Lua?",
    o: ["Um gato preto", "Um cachorro grande e dourado", "Um pássaro colorido"],
    c: 1,
  },
  {
    p: "O que a Sophia e a Lua recolhem na Operação Limpeza Total?",
    o: ["Garrafas", "Conchas", "Brinquedos"],
    c: 0,
  },
  {
    p: "O que a dupla ganha no final do episódio da praia?",
    o: ["Uma bicicleta", "Um troféu", "Um sorvete"],
    c: 1,
  },
  {
    p: "Onde a Lua treina agilidade?",
    o: ["Em um túnel", "Em uma piscina", "Em uma árvore"],
    c: 0,
  },
  {
    p: "Quem a Super-Lua vai salvar na árvore?",
    o: ["Um passarinho", "Um esquilo", "Um gatinho"],
    c: 2,
  },
  {
    p: "Quem ajuda a dupla a achar a receita no Castelo do Fantasma?",
    o: ["Um fantasma simpático", "Um dragão", "Um mago"],
    c: 0,
  },
  {
    p: "Qual é a cor da mecha do cabelo da Sophia?",
    o: ["Rosa", "Azul", "Verde"],
    c: 0,
  },
  {
    p: "Qual brinquedinho a Lua mais gosta?",
    o: ["Pompom rosa", "Bolinha de tênis", "Osso de borracha"],
    c: 0,
  },
  {
    p: "Que acessório a Sophia usa no rosto?",
    o: ["Tapa-olho de pirata", "Óculos", "Bigode de mentira"],
    c: 1,
  },
  {
    p: "Que enfeite a Sophia costuma usar no cabelo?",
    o: ["Uma tiara branca com laço", "Uma coroa", "Um chapéu"],
    c: 0,
  },
  {
    p: "Na era dos dinossauros, o que mostra o caminho de volta para casa?",
    o: ["Um mapa antigo", "Uma pegada brilhante", "Um arco-íris"],
    c: 1,
  },
  {
    p: "Qual dinossauro cheio de placas nas costas elas encontraram perto do rio?",
    o: ["Estegossauro", "Tiranossauro rex", "Diplodoco"],
    c: 0,
  },
  {
    p: "Onde elas se esconderam do velociraptor?",
    o: ["Num barco", "Numa árvore", "Numa caverna"],
    c: 2,
  },
  {
    p: "Que dinossauro amigável elas encontram na saída da caverna?",
    o: ["Um tiranossauro", "Um tricerátopo", "Um pterodáctilo"],
    c: 1,
  },
  {
    p: "O que havia de gigante na entrada da floresta encantada?",
    o: ["Cogumelos", "Sorvetes", "Sapatos"],
    c: 0,
  },
  {
    p: "Quem guiou a Sophia e a Lua pelo jardim encantado?",
    o: ["Um duende", "Uma fada", "Uma coruja"],
    c: 1,
  },
  {
    p: "O reflexo de que a Sophia mostrou para a Lua na água?",
    o: ["Da lua cheia", "De um castelo", "Do arco-íris"],
    c: 2,
  },
  {
    p: "O que o macaquinho pegou da Sophia na floresta encantada?",
    o: ["Os óculos", "O laço", "O relógio"],
    c: 1,
  },
  {
    p: "Como a Lua recuperou o laço?",
    o: ["Pegou no pulo", "Trocou por uma banana", "Pediu ajuda à fada"],
    c: 0,
  },
  {
    p: "Que animal mágico apareceu perto da cachoeira?",
    o: ["Um dragão", "Uma sereia", "Um unicórnio bebê"],
    c: 2,
  },
  {
    p: "O unicórnio era tão fofo que parecia feito de quê?",
    o: ["De algodão-doce", "De nuvem", "De pelúcia"],
    c: 1,
  },
  {
    p: "Quem a Sophia cumprimentou no fundo do mar chamando de “gigante legal”?",
    o: ["Sr. Baleia", "Sr. Polvo", "Sr. Tartaruga"],
    c: 2,
  },
  {
    p: "De que cor era o polvo curioso do fundo do mar?",
    o: ["Roxo", "Verde", "Laranja"],
    c: 0,
  },
  {
    p: "O que elas encontraram perto do navio pirata?",
    o: ["Uma sereia", "Um baú de tesouro", "Um foguete"],
    c: 1,
  },
  {
    p: "Que perigo fez a Sophia gritar “Corre, Lua!” no fundo do mar?",
    o: ["Um caranguejo", "Uma baleia", "Um tubarão"],
    c: 2,
  },
  {
    p: "O que a Sophia e a Lua fizeram quando o tubarão apareceu?",
    o: ["Fugiram e despistaram ele", "Deram comida para ele", "Brincaram com ele"],
    c: 0,
  },
];
const PERGUNTAS_POR_RODADA = 12;

const $ = (s) => document.querySelector(s);
const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
$("#nEps").dataset.alvo = EPISODIOS.length;
$("#nQuadros").dataset.alvo = EPISODIOS.reduce((t, e) => t + e.quadros, 0);

// ---------- Painel de aventuras: estrelas, níveis e medalhas ----------
const MEDALHAS = [
  { id: "sophia", e: "👧", nome: "Oi, Sophia!", dica: "Clique na Sophia" },
  { id: "lua", e: "🐶", nome: "Amiga da Lua", dica: "Clique na Lua" },
  { id: "sorrisao", e: "🎆", nome: "Sorrisão!", dica: "Aperte o botão Sorrisão" },
  { id: "segredos", e: "🔍", nome: "Detetive", dica: "Vire 4 quadradinhos nas fichas" },
  { id: "leitora", e: "📖", nome: "Leitora de aventuras", dica: "Abra um quadrinho" },
  { id: "quiz", e: "🧠", nome: "Craque do quiz", dica: "Termine o quiz" },
  { id: "campea", e: "🏆", nome: "Campeã do quiz", dica: "Acerte 80% do quiz" },
  { id: "latido", e: "🔊", nome: "Super latido", dica: "Faça a Lua latir 5 vezes" },
  { id: "estrela", e: "🌟", nome: "Estrela Guia", dica: "Complete todas as aventuras" },
];
const NIVEIS = [
  [0, "🐣", "Aventureira Iniciante"],
  [10, "🐶", "Amiga da Lua"],
  [30, "🧭", "Exploradora"],
  [60, "🦸", "Super Aventureira"],
  [100, "🌟", "Pet-Estrela"],
];
const nivelDe = (e) => NIVEIS.reduce((a, v, i) => (e >= v[0] ? i : a), 0);
let jogo = { est: 0, med: [], viradas: 0, latidos: 0 };
try {
  const salvo = JSON.parse(localStorage.getItem("aventureira") || "{}");
  if (salvo && typeof salvo === "object")
    for (const k of Object.keys(salvo)) {
      const v = salvo[k];
      if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
      if (typeof v === "number" && isFinite(v)) jogo[k] = Math.max(0, Math.min(1e7, v));
      else if (Array.isArray(v)) jogo[k] = v.filter((x) => typeof x === "string" || typeof x === "number").slice(0, 200);
    }
} catch (e) {}
let mostrado = jogo.est;
const salvaJogo = () => {
  try {
    localStorage.setItem("aventureira", JSON.stringify(jogo));
  } catch (e) {}
};
// desenho de cada medalha (pasta img/painel)
const MEDALHA_ARTE = {
  sophia: "sophia", lua: "lua", sorrisao: "sorrisao", segredos: "segredos", leitora: "leitora",
  quiz: "quiz", campea: "campea", latido: "latido", estilista: "estilista", memoria: "memoria",
  toca: "toca", quebra: "quebra", siga: "siga", cinema: "cinema", estrela: "estrela",
};
const COM_CADEADO = ["sorrisao", "segredos", "leitora", "estilista", "memoria", "siga"];
function desenhaPainel(animar) {
  const n = $("#estrelasN"),
    de = mostrado,
    para = jogo.est;
  mostrado = para;
  if (animar && !reduzir && para !== de) {
    const ini = performance.now();
    (function t(agora) {
      const p = Math.min((agora - ini) / 500, 1);
      n.textContent = Math.round(de + (para - de) * p);
      if (p < 1) requestAnimationFrame(t);
    })(ini);
    n.classList.remove("pop");
    void n.offsetWidth;
    n.classList.add("pop");
  } else n.textContent = para;
  const ni = nivelDe(para),
    [min, em, nome] = NIVEIS[ni],
    prox = NIVEIS[ni + 1];
  $("#nivelNome").innerHTML = `<img src="img/painel/moeda.webp" alt="" width="40" height="40" /> ${nome} 🐾`;
  if (prox) {
    $("#nivelBarra").style.width = ((para - min) / (prox[0] - min)) * 100 + "%";
    $("#nivelTxt").textContent = `Faltam ${prox[0] - para} estrelas para ⭐ ${prox[2]}`;
  } else {
    $("#nivelBarra").style.width = "100%";
    $("#nivelTxt").textContent = "Nível máximo! Você é uma lenda! 🎉";
  }
  // "Estrela Guia" fica sempre por último
  const lista = [...MEDALHAS].sort((a, b) => (a.id === "estrela") - (b.id === "estrela"));
  $("#medalhas").innerHTML = lista.map((m) => {
    const on = jogo.med.includes(m.id);
    const id = m.id === "cinema" || MEDALHA_ARTE[m.id] ? m.id : "estrela";
    const arte = (MEDALHA_ARTE[id] || id) + (!on && COM_CADEADO.includes(id) ? "-b" : "");
    return `<div class="medalha${on ? " on" : ""}"><img class="m-arte" src="img/painel/${arte}.${["sophia", "lua", "latido"].includes(id) ? "webp" : "svg"}" alt="" /><b>${m.nome}</b><small>${on ? "Conquistada! ✔" : m.dica}</small></div>`;
  }).join("");
}
let timerToast;
function toast(msg) {
  let t = $("#toastJogo");
  if (!t) {
    t = document.createElement("div");
    t.id = "toastJogo";
    t.setAttribute("role", "status");
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("ver");
  clearTimeout(timerToast);
  timerToast = setTimeout(() => t.classList.remove("ver"), 3200);
}
function flutua(txt, x, y) {
  const s = document.createElement("span");
  s.className = "flutua";
  s.textContent = txt;
  s.style.left = x + "px";
  s.style.top = y + "px";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 1100);
}
function ganhaEstrelas(n, x, y) {
  const antes = nivelDe(jogo.est);
  jogo.est += n;
  salvaJogo();
  desenhaPainel(true);
  if (x != null) flutua(`+${n} ⭐`, x, y);
  const depois = nivelDe(jogo.est);
  if (depois > antes) {
    setTimeout(() => {
      toast(`🎉 Novo nível: ${NIVEIS[depois][1]} ${NIVEIS[depois][2]}!`);
      confete(innerWidth / 2, innerHeight / 2, 120);
    }, 1800);
  }
}
function conquista(id) {
  if (jogo.med.includes(id)) return;
  jogo.med.push(id);
  const m = MEDALHAS.find((x) => x.id === id);
  toast(`🏅 Nova medalha: ${m.nome}! +5 ⭐`);
  confete(innerWidth / 2, innerHeight, 80);
  ganhaEstrelas(5);
  confereEstrelaGuia();
}
function confereEstrelaGuia() {
  // só confere quando todas as 15 medalhas já foram registradas
  if (MEDALHAS.length < 15 || jogo.med.includes("estrela")) return;
  if (MEDALHAS.every((m) => m.id === "estrela" || jogo.med.includes(m.id))) setTimeout(() => conquista("estrela"), 2500);
}
addEventListener("load", confereEstrelaGuia);
$("#zerarPainel").onclick = () => {
  if (!confirm("Zerar as estrelas e as medalhas e recomeçar?")) return;
  jogo = { est: 0, med: [], viradas: 0, latidos: 0 };
  mostrado = 0;
  salvaJogo();
  desenhaPainel(false);
};
desenhaPainel(false);


const menu = $("#menu");
$("#menuBtn").onclick = () => menu.classList.toggle("aberto");
menu
  .querySelectorAll("a:not([data-sub])")
  .forEach((a) => (a.onclick = () => menu.classList.remove("aberto")));

addEventListener(
  "scroll",
  () => {
    const h = document.documentElement;
    $("#progresso").style.width =
      (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
  },
  { passive: true },
);

const links = [...menu.querySelectorAll("a")];
const obsSecao = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting)
        links.forEach((a) =>
          a.classList.toggle(
            "ativo",
            a.getAttribute("href") === "#" + e.target.id,
          ),
        );
    }),
  { rootMargin: "-45% 0px -50% 0px" },
);
document.querySelectorAll("main section").forEach((s) => obsSecao.observe(s));

function patinhas(alvo, qtd, min, max, durMin, durMax) {
  const cores = ["#e6007e", "#6a2c91", "#ffd23f", "#ff8ac8"];
  for (let i = 0; i < qtd; i++) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><g fill='${cores[i % cores.length]}'><ellipse cx='32' cy='42' rx='15' ry='12'/><ellipse cx='14' cy='26' rx='6.5' ry='8.5' transform='rotate(-20 14 26)'/><ellipse cx='26' cy='15' rx='6.5' ry='9'/><ellipse cx='38' cy='15' rx='6.5' ry='9'/><ellipse cx='50' cy='26' rx='6.5' ry='8.5' transform='rotate(20 50 26)'/></g></svg>`;
    const f = document.createElement("span");
    const t = min + Math.random() * (max - min);
    f.className = "flut";
    f.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    f.style.width = f.style.height = t + "px";
    f.style.left = Math.random() * 96 + "%";
    f.style.animationDuration =
      durMin + Math.random() * (durMax - durMin) + "s";
    f.style.animationDelay = -Math.random() * durMax + "s";
    alvo.appendChild(f);
  }
}
if (!reduzir) {
  patinhas($("#flutuantes"), 22, 22, 46, 14, 30);
  patinhas($("#patasPalco"), 12, 20, 38, 7, 13);
}

(function digitar() {
  const el = $("#digita");
  let f = 0,
    c = 0,
    apagando = false;
  function passo() {
    if (reduzir) {
      el.textContent = FRASES.join(" ");
      return;
    }
    const t = FRASES[f];
    el.textContent = t.slice(0, c);
    if (!apagando && c === t.length) {
      apagando = true;
      return setTimeout(passo, 1400);
    }
    if (apagando && c === 0) {
      apagando = false;
      f = (f + 1) % FRASES.length;
    }
    c += apagando ? -1 : 1;
    setTimeout(passo, apagando ? 25 : 55);
  }
  passo();
})();

let audio;
function latirSintetico() {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.22].forEach((d) => {
      const o = audio.createOscillator(),
        g = audio.createGain(),
        t = audio.currentTime + d;
      o.type = "sawtooth";
      o.frequency.setValueAtTime(520, t);
      o.frequency.exponentialRampToValueAtTime(240, t + 0.14);
      g.gain.setValueAtTime(0.25, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      o.connect(g).connect(audio.destination);
      o.start(t);
      o.stop(t + 0.17);
    });
  } catch (e) {}
}

function latir() {
  const a = $("#latido");
  if (!a) return latirSintetico();
  a.currentTime = 0;
  abaixaMusica();
  a.play().catch(latirSintetico);
}

// Sons do quiz (gerados pelo navegador): acerto, erro, vitória
function nota(freq, atraso, dur, tipo = "triangle", vol = 0.18, saida) {
  const o = audio.createOscillator(),
    g = audio.createGain(),
    t = audio.currentTime + atraso;
  o.type = tipo;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(saida || audio.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}
function somQuiz(tipo) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    abaixaMusica();
    if (tipo === "certo")
      [523, 659, 784, 1047].forEach((f, i) => nota(f, i * 0.09, 0.22));
    else if (tipo === "vitoria")
      [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) =>
        nota(f, i * 0.12, 0.3),
      );
    else if (tipo === "boa") [523, 659].forEach((f, i) => nota(f, i * 0.16, 0.3));
    else if (tipo === "errado") {
      const o = audio.createOscillator(),
        g = audio.createGain(),
        f = audio.createBiquadFilter(),
        t = audio.currentTime;
      o.type = "sawtooth";
      f.type = "lowpass";
      f.frequency.value = 900;
      o.frequency.setValueAtTime(300, t);
      o.frequency.exponentialRampToValueAtTime(130, t + 0.4);
      g.gain.setValueAtTime(0.2, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      o.connect(f).connect(g).connect(audio.destination);
      o.start(t);
      o.stop(t + 0.45);
    }
  } catch (e) {}
}

const musica = $("#musica"),
  mBtn = $("#musicaBtn");
let VOL = 0.6; // volume da música (0 a 1); o controle de volume 🔊 muda este valor
try {
  const sv = parseFloat(localStorage.getItem("musicaVol"));
  if (isFinite(sv)) VOL = Math.max(0, Math.min(1, sv));
} catch (e) {}
let querTocar = true;
let jogoSemMusica = false; // ligado durante o "Siga a Lua"
try {
  querTocar = localStorage.getItem("musica") !== "off";
} catch (e) {}
const guarda = (v) => {
  try {
    localStorage.setItem("musica", v);
  } catch (e) {}
};
function atualizaBtn() {
  const t = !musica.paused;
  mBtn.classList.toggle("tocando", t);
  mBtn.setAttribute("aria-pressed", t);
  mBtn.title = t ? "Música tocando (volume: botão 🔊)" : "Ligar a música";
  if (!atualizaBtn.temp) $("#musicaRotulo").textContent = mBtn.title;
}
function mostraRotulo(txt, ms = 2200) {
  const r = $("#musicaRotulo");
  r.textContent = txt;
  r.classList.add("ver");
  atualizaBtn.temp = true;
  clearTimeout(mostraRotulo.t);
  mostraRotulo.t = setTimeout(() => {
    r.classList.remove("ver");
    atualizaBtn.temp = false;
    atualizaBtn();
  }, ms);
}
function fade(alvo, ms) {
  clearInterval(fade.t);
  const passo = (alvo - musica.volume) / (ms / 50);
  fade.t = setInterval(() => {
    const v = musica.volume + passo;
    if (Math.abs(alvo - v) <= Math.abs(passo)) {
      musica.volume = alvo;
      clearInterval(fade.t);
      if (alvo === 0) {
        musica.pause();
        atualizaBtn();
      }
    } else musica.volume = Math.max(0, Math.min(1, v));
  }, 50);
}
function comecar(ms) {
  musica.volume = 0;
  return musica.play().then(() => {
    fade(VOL, ms);
    atualizaBtn();
  });
}
const eventos = ["pointerdown", "click", "keydown", "touchstart", "touchend"];
function primeiroToque(e) {
  if (e.target.closest && e.target.closest("#musicaBtn, #loaderBtns")) return;
  if (jogoSemMusica || !querTocar || !musica.paused) return;
  comecar(2000)
    .then(() => eventos.forEach((ev) => removeEventListener(ev, primeiroToque)))
    .catch(() => {});
}
const tentativaInicial = querTocar
  ? comecar(2500).then(
      () => true,
      () => false,
    )
  : Promise.resolve(true);

const fechaLoader = () => {
  $("#loader").classList.add("fim");
  mostraDica();
};
async function iniciaSite() {
  const ok = await Promise.race([
    tentativaInicial,
    new Promise((r) => setTimeout(() => r(true), 3000)),
  ]);
  if (ok) return fechaLoader();
  $("#loaderTexto").textContent = "Tudo pronto! Toque para entrar 🐾";
  $("#loaderBtns").hidden = false;
  $("#entrar").focus();
}
document.readyState === "complete"
  ? setTimeout(iniciaSite, 700)
  : addEventListener("load", () => setTimeout(iniciaSite, 700));
$("#entrar").onclick = () => {
  comecar(2000).catch(() => {});
  fechaLoader();
};
$("#entrarMudo").onclick = () => {
  querTocar = false;
  guarda("off");
  musica.pause();
  atualizaBtn();
  fechaLoader();
};
eventos.forEach((ev) => addEventListener(ev, primeiroToque, { passive: true }));
mBtn.onclick = () => {
  mBtn.classList.remove("pop");
  void mBtn.offsetWidth;
  mBtn.classList.add("pop");
  if (musica.paused) {
    querTocar = true;
    guarda("on");
    comecar(800).catch(() => {});
    mostraRotulo("🎵 Música ligada");
  } else {
    mostraRotulo("🎵 Use o botão 🔊 para o volume"); // a música não para mais por aqui
  }
};
musica.addEventListener("error", () =>
  console.warn(
    "Música não encontrada: verifique o arquivo em audio/musica.ogg",
  ),
);
function abaixaMusica() {
  if (musica.paused || musica.volume < VOL - 0.02) return;
  musica.volume = Math.min(0.2, VOL * 0.35); // abaixa só um pouco (e nunca sobe se o volume já está baixo)
  setTimeout(() => {
    if (!musica.paused) musica.volume = VOL;
  }, 1400);
}

if (!reduzir) {
  const camadas = document.querySelectorAll(".par");
  document.addEventListener("pointermove", (e) => {
    const dx = e.clientX / innerWidth - 0.5;
    camadas.forEach(
      (g) =>
        (g.style.transform = `translateX(${(-dx * g.dataset.p).toFixed(1)}px)`),
    );
  });
}

const CONVERSA = [
  ["sophia", "Oi, Lua! Pronta para mais uma aventura?"],
  ["lua", "Sempre, Sophia! 🐾"],
  ["sophia", "Vamos treinar! Senta... a patinha!"],
  ["lua", "Consegui! Au au!"],
  ["sophia", "Você é a minha pequena estrela!"],
  ["lua", "Au au! 💖"],
];
let fi = -1,
  timerFala;
function pulo(el) {
  el.classList.remove("pula");
  void el.offsetWidth;
  el.classList.add("pula");
  setTimeout(() => el.classList.remove("pula"), 520);
}
function proximaFala(falaDireta, clicou) {
  do {
    fi = (fi + 1) % CONVERSA.length;
  } while (clicou && CONVERSA[fi][0] !== clicou);
  const [quem, texto] = CONVERSA[fi];
  const bs = { sophia: $("#falaSophia"), lua: $("#falaLua") };
  bs.sophia.classList.remove("mostra");
  bs.lua.classList.remove("mostra");
  bs[quem].textContent = texto;
  bs[quem].classList.add("mostra");
  const el = $(quem === "sophia" ? "#sophia" : "#lua");
  if (!reduzir) pulo(el);
  if (clicou === "lua") latir();
  const r = el.getBoundingClientRect();
  if (falaDireta) confete(r.left + r.width / 2, r.top + r.height / 3, 30);
}
function agenda() {
  clearTimeout(timerFala);
  if (!reduzir)
    timerFala = setTimeout(() => {
      proximaFala(false);
      agenda();
    }, 3800);
}
// Dica "Toca em mim!" ao lado da Lua: aparece uns segundos depois da entrada
// (toda vez que a página abre ou atualiza) e some no primeiro clique.
const dica = $("#dicaLua");
let dicaFeita = false,
  dicaAgendada = false,
  timerDica;
try {
  localStorage.removeItem("dica");
} catch (e) {}
function mostraDica() {
  if (dicaFeita || dicaAgendada) return;
  dicaAgendada = true;
  setTimeout(() => {
    if (dicaFeita) return;
    dica.classList.add("ver");
    $("#lua").classList.add("chama");
    timerDica = setTimeout(() => escondeDica(false), 15000);
  }, 2500);
}
function escondeDica(clicou) {
  clearTimeout(timerDica);
  dica.classList.remove("ver");
  $("#lua").classList.remove("chama");
  if (clicou) dicaFeita = true; // só vale até recarregar a página
}
["#sophia", "#lua"].forEach((id) => {
  const el = $(id);
  el.onclick = () => {
    escondeDica(true);
    const r0 = el.getBoundingClientRect();
    ganhaEstrelas(1, r0.left + r0.width / 2, r0.top + r0.height / 3);
    conquista(id === "#lua" ? "lua" : "sophia");
    proximaFala(true, id === "#lua" ? "lua" : "sophia");
    agenda();
  };
  el.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      el.click();
    }
  };
});
setTimeout(() => {
  proximaFala(false);
  agenda();
}, 1200);

const cv = $("#confete"),
  cx = cv.getContext("2d");
let parts = [],
  rodando = false;
function ajusta() {
  cv.width = innerWidth;
  cv.height = innerHeight;
}
ajusta();
addEventListener("resize", ajusta);
function confete(x, y, n = 80) {
  if (reduzir) return;
  const cores = ["#e6007e", "#ffd23f", "#29b6f6", "#43d17a", "#a855f7"];
  for (let i = 0; i < n; i++)
    parts.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 14,
      vy: Math.random() * -13 - 3,
      t: 6 + Math.random() * 6,
      cor: cores[i % cores.length],
      vida: 90 + Math.random() * 40,
    });
  if (!rodando) {
    rodando = true;
    requestAnimationFrame(anima);
  }
}
function anima() {
  cx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter((p) => p.vida-- > 0);
  parts.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.4;
    cx.fillStyle = p.cor;
    cx.globalAlpha = Math.min(1, p.vida / 30);
    cx.fillRect(p.x, p.y, p.t, p.t * 0.6);
  });
  cx.globalAlpha = 1;
  if (parts.length) requestAnimationFrame(anima);
  else {
    rodando = false;
    cx.clearRect(0, 0, cv.width, cv.height);
  }
}

const obsNum = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      obsNum.unobserve(e.target);
      const alvo = +e.target.dataset.alvo,
        ini = performance.now();
      (function tick(agora) {
        const p = Math.min((agora - ini) / 1400, 1);
        e.target.textContent = Math.round(alvo * p);
        if (p < 1) requestAnimationFrame(tick);
      })(ini);
    }),
  { threshold: 0.6 },
);
document.querySelectorAll("[data-alvo]").forEach((n) => obsNum.observe(n));

const tagsHtml = (t) =>
  `<div class="tags">${t.map((x) => `<span class="tag">${x}</span>`).join("")}</div>`;
const ultimo = EPISODIOS[EPISODIOS.length - 1];
$("#destaque").innerHTML =
  `<div class="capa-g"><img src="${ultimo.capa}" alt="Capa do episódio ${ultimo.id}: ${ultimo.titulo}" loading="lazy" decoding="async"></div>
  <div class="info"><span class="selo">NOVO! Ep. ${ultimo.id}</span><h3>${ultimo.titulo}</h3><p>${ultimo.resumo}</p>${tagsHtml(ultimo.tags)}
  <div><button class="btn" data-abrir="${ultimo.id}">📖 Ler agora</button></div></div>`;

let lidos = [];
try {
  lidos = JSON.parse(localStorage.getItem("sl-lidos")) || [];
} catch (e) {}
const card = (e) => `<article class="ep-card">
  <button class="capa" data-abrir="${e.id}"${e.paginas ? " data-tela" : ""} aria-label="Ler o episódio ${e.id}: ${e.titulo}"><img src="${e.capa}" alt="" loading="lazy" decoding="async"><span class="num">Ep. ${e.id}</span><span class="qtd">${lidos.includes(e.id) ? "✓ Lido" : e.quadros + " quadros"}</span></button>
  <div class="corpo"><h3>${e.titulo}</h3><p>${e.resumo}</p><div><button class="btn" data-abrir="${e.id}"${e.paginas ? " data-tela" : ""}>📖 Ler</button></div></div></article>`;
const breve = `<article class="ep-card breve" style="animation-delay:.4s"><div class="capa">🔒</div><div class="corpo"><h3>Em breve!</h3><p>Novas aventuras da Sophia e da Lua estão a caminho.</p></div></article>`;
let ordem = "antigos";
function desenhaGrade() {
  // o episódio mais novo já aparece no destaque
  const lista = EPISODIOS.filter((e) => e !== ultimo);
  if (ordem === "novos") lista.reverse();
  $("#episodios").innerHTML = lista.map(card).join("") + breve;
}
$("#filtros").innerHTML = [["antigos", "Do começo"], ["novos", "Mais novos"]]
  .map(([v, t], i) => `<button class="chip${i ? "" : " ativo"}" data-ord="${v}" aria-pressed="${!i}">${t}</button>`)
  .join("");
$("#filtros").addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  document.querySelectorAll("#filtros .chip").forEach((x) => {
    x.classList.toggle("ativo", x === b);
    x.setAttribute("aria-pressed", x === b);
  });
  ordem = b.dataset.ord;
  desenhaGrade();
});
desenhaGrade();

$("#linha").innerHTML = EPISODIOS.map(
  (e) => `<article class="marco revela" data-n="${e.id}"><h3>${e.titulo}</h3>
  <ul>${e.momentos.map((m) => `<li>${m}</li>`).join("")}</ul><button class="btn" data-abrir="${e.id}">Ler episódio</button></article>`,
).join("");

const leitor = $("#leitor"),
  corpo = $("#lCorpo"),
  limg = $("#lImg");
let atual = 0,
  zoom = 1,
  voltaFoco = null;
const marca = (h) => {
  try {
    history.replaceState(null, "", h);
  } catch (e) {}
};
let pag = 0,
  telaNativa = false;
const paginas = () => EPISODIOS[atual].paginas;
function aplicaZoom() {
  if (paginas()) {
    limg.style.width = "";
    limg.style.setProperty("--zoom", zoom);
    $("#lZoom").textContent = Math.round(zoom * 100) + "%";
    return;
  }
  const base = Math.min(900, corpo.clientWidth - 32);
  limg.style.width = base * zoom + "px";
  $("#lZoom").textContent = Math.round(zoom * 100) + "%";
}
function mudaZoom(z) {
  zoom = Math.max(0.6, Math.min(3, z));
  aplicaZoom();
}
function mostraPagina(i) {
  const e = EPISODIOS[atual],
    n = e.paginas.length;
  pag = Math.max(0, Math.min(n - 1, i));
  limg.src = e.paginas[pag];
  limg.alt = `Quadro ${pag + 1}. ${e.falas?.[pag] || e.titulo}`;
  $("#lPos").textContent = `Quadro ${pag + 1} / ${n}`;
  $("#lAnt").disabled = pag === 0;
  const fim = pag === n - 1;
  $("#lProx").disabled = fim && atual === EPISODIOS.length - 1;
  $("#lProx").textContent = fim && atual < EPISODIOS.length - 1 ? "Próximo episódio ▶" : "Próximo ▶";
  if (fim && !lidos.includes(e.id)) {
    lidos.push(e.id);
    try {
      localStorage.setItem("sl-lidos", JSON.stringify(lidos));
    } catch (err) {}
    desenhaGrade();
  }
  zoom = 1;
  aplicaZoom();
  corpo.scrollTo(0, 0);
  if (e.paginas[pag + 1]) new Image().src = e.paginas[pag + 1];
}
// setas, botões e swipe: quadro a quadro, ou episódio a episódio
const passo = (d) => {
  if (!paginas() || (d > 0 && pag === paginas().length - 1)) return mostra(atual + d);
  mostraPagina(pag + d);
};
function mostra(i) {
  atual = Math.max(0, Math.min(EPISODIOS.length - 1, i));
  const e = EPISODIOS[atual];
  leitor.classList.toggle("paginado", !!e.paginas);
  $("#lTitulo").textContent = `Ep. ${e.id}: ${e.titulo}`;
  $("#lInfo").textContent = `${e.selo ? e.selo + " · " : ""}${e.quadros} quadros`;
  marca("#ep" + e.id);
  if (e.paginas) return mostraPagina(0);
  limg.style.removeProperty("--zoom");
  limg.src = e.img;
  limg.alt = `Quadrinho completo do episódio ${e.id}: ${e.titulo}`;
  $("#lPos").textContent = `Episódio ${atual + 1} de ${EPISODIOS.length}`;
  $("#lAnt").disabled = atual === 0;
  $("#lProx").disabled = atual === EPISODIOS.length - 1;
  zoom = 1;
  aplicaZoom();
  corpo.scrollTop = 0;
  [EPISODIOS[atual + 1], EPISODIOS[atual - 1]].forEach((x) => {
    if (x) new Image().src = x.paginas ? x.paginas[0] : x.img;
  });
}
limg.addEventListener("load", () =>
  limg.style.setProperty("--prop", limg.naturalWidth / limg.naturalHeight),
);
async function entraTelaCheia() {
  const pedir = leitor.requestFullscreen || leitor.webkitRequestFullscreen;
  try {
    await pedir?.call(leitor);
  } catch (e) {
    // bloqueado (WebView, iframe): o overlay já cobre a tela toda
  }
}
function saiTelaCheia() {
  if (!(document.fullscreenElement || document.webkitFullscreenElement)) return;
  const sair = document.exitFullscreen || document.webkitExitFullscreen;
  Promise.resolve(sair.call(document)).catch(() => {});
}
// No fullscreen nativo o ESC não chega ao keydown: fecha ao sair dele
["fullscreenchange", "webkitfullscreenchange"].forEach((ev) =>
  document.addEventListener(ev, () => {
    const cheia = !!(document.fullscreenElement || document.webkitFullscreenElement);
    if (cheia && !leitor.classList.contains("ativo")) return saiTelaCheia();
    if (!cheia && telaNativa && leitor.classList.contains("ativo")) fecha();
    telaNativa = cheia;
  }),
);
function abre(id, tela) {
  voltaFoco = document.activeElement;
  leitor.classList.add("ativo");
  document.body.style.overflow = "hidden";
  conquista("leitora");
  ganhaEstrelas(1);
  mostra(EPISODIOS.findIndex((e) => e.id === id));
  $("#lFecha").focus();
  if (tela) entraTelaCheia();
}
function fecha() {
  telaNativa = false;
  saiTelaCheia();
  leitor.classList.remove("ativo");
  document.body.style.overflow = "";
  marca("#quadrinhos");
  if (voltaFoco) voltaFoco.focus();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-abrir]");
  if (b) abre(+b.dataset.abrir, "tela" in b.dataset);
});
$("#lFecha").onclick = fecha;
$("#lAnt").onclick = () => passo(-1);
$("#lProx").onclick = () => passo(1);
$("#lMais").onclick = () => mudaZoom(zoom + 0.25);
$("#lMenos").onclick = () => mudaZoom(zoom - 0.25);
$("#lZoom").onclick = () => mudaZoom(1);
limg.ondblclick = () => mudaZoom(zoom === 1 ? 2 : 1);
addEventListener(
  "resize",
  () => leitor.classList.contains("ativo") && aplicaZoom(),
);
addEventListener("keydown", (e) => {
  if (!leitor.classList.contains("ativo")) return;
  if (e.key === "Escape") fecha();
  else if (e.key === "ArrowRight") passo(1);
  else if (e.key === "ArrowLeft") passo(-1);
  else if (e.key === "+" || e.key === "=") mudaZoom(zoom + 0.25);
  else if (e.key === "-") mudaZoom(zoom - 0.25);
  else if (e.key === "Tab") {
    const bs = [...leitor.querySelectorAll("button:not(:disabled)")],
      i = bs.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) {
      e.preventDefault();
      bs[bs.length - 1].focus();
    } else if (!e.shiftKey && i === bs.length - 1) {
      e.preventDefault();
      bs[0].focus();
    }
  }
});
let tx = 0,
  ty = 0;
corpo.addEventListener(
  "touchstart",
  (e) => {
    tx = e.touches[0].clientX;
    ty = e.touches[0].clientY;
  },
  { passive: true },
);
corpo.addEventListener(
  "touchend",
  (e) => {
    const dx = e.changedTouches[0].clientX - tx,
      dy = e.changedTouches[0].clientY - ty;
    if (zoom === 1 && Math.abs(dx) > 70 && Math.abs(dy) < 60)
      passo(dx < 0 ? 1 : -1);
  },
  { passive: true },
);
const link = location.hash.match(/^#ep(\d+)$/);
if (link && EPISODIOS.some((e) => e.id === +link[1])) abre(+link[1]);

const embaralha = (v) => {
  const a = [...v];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const sorteia = () =>
  embaralha(QUIZ)
    .slice(0, Math.min(PERGUNTAS_POR_RODADA, QUIZ.length))
    .map((d) => {
      const o = embaralha(d.o.map((t, i) => ({ t, ok: i === d.c })));
      return {
        p: d.p,
        o: o.map((x) => x.t),
        c: o.findIndex((x) => x.ok),
      };
    });
let rodada = sorteia(),
  q = 0,
  pontos = 0;
// A Lua torce durante o quiz: pula quando acerta, fica tristinha quando erra
const FALAS_CERTO = [
  "Isso! Você arrasou! 🎉",
  "Acertou! Au au! 🐾",
  "Uhuul! Que esperta! ⭐",
  "Eu sabia que você sabia! 💖",
];
const FALAS_ERRO = [
  "Ops! Quase!",
  "Tudo bem, a gente aprende brincando!",
  "Ai, essa foi difícil!",
];
let seq = 0,
  timerLua;
const sorteio = (a) => a[Math.floor(Math.random() * a.length)];
const luaFala = (txt) => ($("#luaFala").textContent = txt);
function luaReage(tipo) {
  const l = $("#luaTorce");
  l.classList.remove("feliz", "triste");
  void l.offsetWidth;
  l.classList.add(tipo);
  clearTimeout(timerLua);
  timerLua = setTimeout(() => l.classList.remove("feliz", "triste"), 1500);
}
function atualizaSeq() {
  const el = $("#sequencia");
  el.textContent = seq >= 2 ? `🔥 ${seq} acertos seguidos!` : "";
  el.classList.remove("pop");
  void el.offsetWidth;
  if (seq >= 2) el.classList.add("pop");
}
function mostraPergunta() {
  if (q === 0) {
    luaFala("Vamos lá? Eu torço por você! 🐾");
    seq = 0;
    atualizaSeq();
  }
  const d = rodada[q];
  $("#pergunta").textContent = d.p;
  $("#placar").textContent = `Pergunta ${q + 1} de ${rodada.length}`;
  $("#barraQ").style.width = (q / rodada.length) * 100 + "%";
  $("#opcoes").innerHTML = "";
  d.o.forEach((txt, i) => {
    const b = document.createElement("button");
    b.textContent = txt;
    b.onclick = () => responde(i, b);
    $("#opcoes").appendChild(b);
  });
}
function responde(i, btn) {
  const d = rodada[q],
    bs = [...$("#opcoes").children];
  bs.forEach((b) => (b.disabled = true));
  if (i === d.c) {
    pontos++;
    btn.classList.add("certo");
    const r = btn.getBoundingClientRect();
    confete(r.left + r.width / 2, r.top, 40);
    ganhaEstrelas(2, r.left + r.width / 2, r.top);
    seq++;
    somQuiz("certo");
    luaReage("feliz");
    luaFala(sorteio(FALAS_CERTO));
    if (seq % 3 === 0) {
      latir();
      ganhaEstrelas(1, r.left + r.width / 2, r.top - 34);
    }
    atualizaSeq();
  } else {
    btn.classList.add("errado");
    bs[d.c].classList.add("certo");
    seq = 0;
    somQuiz("errado");
    luaReage("triste");
    luaFala(`${sorteio(FALAS_ERRO)} A resposta era: ${d.o[d.c]} 💖`);
    atualizaSeq();
  }
  setTimeout(
    () => (++q < rodada.length ? mostraPergunta() : fim()),
    i === d.c ? 1300 : 2200,
  );
}
function fim() {
  const n = Math.round((pontos / rodada.length) * 5),
    campeao = pontos >= Math.ceil(rodada.length * 0.8);
  $("#barraQ").style.width = "100%";
  const estrelas = "⭐".repeat(n) + "☆".repeat(5 - n);
  $("#pergunta").innerHTML =
    `Você acertou ${pontos} de ${rodada.length}!<div class="estrelas">${estrelas}</div>`;
  $("#opcoes").innerHTML =
    '<button class="btn" id="again">Jogar de novo</button>';
  $("#again").onclick = () => {
    rodada = sorteia();
    q = 0;
    pontos = 0;
    mostraPergunta();
  };
  $("#placar").textContent = campeao
    ? "Você é uma verdadeira Pet-Estrela! 🏆"
    : "Boa! Leia os quadrinhos de novo e tente outra vez 💖";
  if (campeao) confete(innerWidth / 2, innerHeight / 2, 160);
  if (campeao) {
    somQuiz("vitoria");
    luaReage("feliz");
    luaFala("Você é uma verdadeira Pet-Estrela! 🏆");
    latir();
  } else {
    somQuiz("boa");
    luaFala("Boa! Vamos jogar de novo? 💖");
  }
  conquista("quiz");
  if (campeao) conquista("campea");
}
mostraPergunta();

function fogos() {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    abaixaMusica();
    const t0 = audio.currentTime;
    const mestre = audio.createGain();
    mestre.gain.value = 0.9;
    mestre.connect(audio.destination);
    const buf = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate);
    const dados = buf.getChannelData(0);
    for (let i = 0; i < dados.length; i++) dados[i] = Math.random() * 2 - 1;
    [0, 0.55, 1.1].forEach((atraso, k) => {
      const t = t0 + atraso;
      // assobio de subida
      const o = audio.createOscillator(),
        g = audio.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(380 + k * 90, t);
      o.frequency.exponentialRampToValueAtTime(1500 + k * 200, t + 0.35);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
      o.connect(g).connect(mestre);
      o.start(t);
      o.stop(t + 0.38);
      // estouro
      const tb = t + 0.36;
      const n = audio.createBufferSource();
      n.buffer = buf;
      const f = audio.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.setValueAtTime(3000, tb);
      f.frequency.exponentialRampToValueAtTime(300, tb + 0.5);
      const gn = audio.createGain();
      gn.gain.setValueAtTime(0.0001, tb);
      gn.gain.exponentialRampToValueAtTime(0.7, tb + 0.01);
      gn.gain.exponentialRampToValueAtTime(0.0001, tb + 0.6);
      n.connect(f).connect(gn).connect(mestre);
      n.start(tb);
      n.stop(tb + 0.65);
      // estalinhos
      for (let c = 0; c < 14; c++) {
        const tc = tb + 0.08 + Math.random() * 0.9;
        const nc = audio.createBufferSource();
        nc.buffer = buf;
        const fc = audio.createBiquadFilter();
        fc.type = "highpass";
        fc.frequency.value = 2500 + Math.random() * 3000;
        const gc = audio.createGain();
        gc.gain.setValueAtTime(0.0001, tc);
        gc.gain.exponentialRampToValueAtTime(0.18, tc + 0.003);
        gc.gain.exponentialRampToValueAtTime(0.0001, tc + 0.05);
        nc.connect(fc).connect(gc).connect(mestre);
        nc.start(tc, Math.random());
        nc.stop(tc + 0.06);
      }
    });
  } catch (e) {}
}

// Fichas dos personagens: quadradinhos que viram e botões divertidos
document.querySelectorAll(".tile").forEach((b) =>
  b.addEventListener("click", () => {
    const virou = b.classList.toggle("virou");
    b.setAttribute("aria-pressed", virou);
    if (virou) {
      const r = b.getBoundingClientRect();
      confete(r.left + r.width / 2, r.top + r.height / 2, 14);
      jogo.viradas++;
      ganhaEstrelas(1, r.left + r.width / 2, r.top);
      if (jogo.viradas >= 4) conquista("segredos");
    }
  }),
);
document.querySelectorAll("[data-acao]").forEach((b) =>
  b.addEventListener("click", () => {
    const r = b.getBoundingClientRect();
    if (b.dataset.acao === "latir") {
      latir();
      confete(r.left + r.width / 2, r.top, 40);
      jogo.latidos++;
      ganhaEstrelas(1, r.left + r.width / 2, r.top);
      if (jogo.latidos >= 5) conquista("latido");
    } else {
      confete(r.left + r.width / 2, r.top, 120);
      ganhaEstrelas(1, r.left + r.width / 2, r.top);
    }
  }),
);

$("#poseBtn").onclick = (e) => {
  const r = e.target.getBoundingClientRect();
  confete(r.left + r.width / 2, r.top, 140);
  fogos();
  ganhaEstrelas(2, r.left + r.width / 2, r.top);
  conquista("sorrisao");
};

// ---------- Ateliê 3D: vestir a Sophia e a Lua (com as imagens reais) ----------
const IMG_S = "img/sophia-corpo.webp",
  IMG_L = "img/lua-patinha.webp";
// filtros que recolorem só a peça (mantendo luz e sombra 3D da imagem)
const FIL = {
  shorts: [null, "hue-rotate(120deg) saturate(2.2)", "hue-rotate(-80deg) saturate(2)", "hue-rotate(185deg) saturate(2.4) brightness(1.15)", "hue-rotate(70deg) saturate(2)", "grayscale(1) brightness(.35)", "grayscale(1) brightness(1.7)"],
  top: [null, "invert(1) hue-rotate(180deg) brightness(1.1)", "hue-rotate(90deg)", "hue-rotate(200deg) saturate(1.3)"],
  sandalia: [null, "hue-rotate(-110deg) saturate(1.3)", "hue-rotate(80deg) saturate(1.6) brightness(1.2)", "hue-rotate(160deg)", "grayscale(1) brightness(1.8)"],
  cabelo: [null, "hue-rotate(-50deg)", "hue-rotate(-120deg) saturate(1.2)", "hue-rotate(-190deg) saturate(1.1)", "hue-rotate(60deg)", "sepia(.9) saturate(2.2) hue-rotate(-12deg) brightness(1.25)"],
  arnes: [null, "hue-rotate(-120deg)", "hue-rotate(80deg) brightness(1.15) saturate(1.4)", "hue-rotate(160deg)", "hue-rotate(-50deg)", "hue-rotate(40deg) saturate(1.5)"],
};
const TUTU = [null, "#ff9ad0", "#c9a2ff", "#8fd3ff", "#ffffff"];
const FUNDOS = [
  "⭐ 8 14 30|✨ 90 10 26|⭐ 94 38 24|✨ 4 44 22|🎤 52 52 30",
  "☀️ 88 8 44|🦋 12 22 30|🌷 6 64 28|🌼 94 66 28|🌳 2 40 54",
  "☀️ 10 8 44|⛵ 78 36 34|🌴 92 52 60|🐚 6 74 24|🌊 50 44 30",
  "🪐 12 14 46|🚀 86 22 40|⭐ 50 8 22|✨ 92 56 22|🌙 6 52 34",
  "🎈 8 14 42|🎈 90 12 42|🎉 6 70 30|🎂 92 70 30|✨ 50 8 24",
];
const ATELIE = {
  fundo: [["fundo", "🌈 Cenário", [["🎭", "Palco"], ["🌷", "Jardim"], ["🏖️", "Praia"], ["🚀", "Espaço"], ["🎈", "Festa"]]]],
  sophia: [
    ["cabelo", "💇 Cabelo", [["🩷", "Rosa"], ["💜", "Roxo"], ["💙", "Azul"], ["💚", "Verde"], ["🧡", "Laranja"], ["💛", "Loiro"]]],
    ["top", "👚 Blusa", [["💖", "Corações"], ["🤍", "Branca"], ["🌈", "Colorida"], ["🌌", "Noite"]]],
    ["shorts", "🩳 Shorts", [["🩵", "Jeans"], ["🩷", "Rosa"], ["💚", "Verde"], ["💛", "Amarelo"], ["💜", "Roxo"], ["🖤", "Preto"], ["🤍", "Branco"]]],
    ["saia", "🩰 Tutu", [["🚫", "Nada"], ["🩷", "Rosa"], ["💜", "Lilás"], ["💙", "Azul"], ["🤍", "Branco"]]],
    ["sandalia", "👡 Sandália", [["🩷", "Rosa"], ["💙", "Azul"], ["💛", "Amarelo"], ["💚", "Verde"], ["🤍", "Branca"]]],
    ["cabeca", "👑 Cabeça", [["🚫", "Nada"], ["👑", "Coroa"], ["🎩", "Cartola"], ["🌸", "Flores"], ["🎀", "Laço"], ["🐱", "Orelhinhas"]]],
    ["rosto", "🕶️ Rosto", [["🚫", "Nada"], ["🕶️", "Óculos"], ["🦸", "Máscara"]]],
    ["pescoco", "📿 Colar", [["🚫", "Nada"], ["📿", "Pérolas"], ["⭐", "Estrela"]]],
    ["costas", "🧚 Costas", [["🚫", "Nada"], ["🧚", "Asas"], ["🦸", "Capa"]]],
  ],
  lua: [
    ["arnes", "🦺 Peitoral", [["🩷", "Rosa"], ["💙", "Azul"], ["💛", "Amarelo"], ["💚", "Verde"], ["💜", "Roxo"], ["❤️", "Vermelho"]]],
    ["cabeca", "🎩 Cabeça", [["🚫", "Nada"], ["👑", "Coroa"], ["🎉", "Festa"], ["🎀", "Laço"], ["🌸", "Flores"], ["🎩", "Cartola"]]],
    ["rosto", "🕶️ Rosto", [["🚫", "Nada"], ["🕶️", "Óculos"]]],
    ["pescoco", "🧣 Pescoço", [["🚫", "Nada"], ["🧣", "Bandana"], ["🎀", "Gravata"]]],
    ["costas", "🦸 Costas", [["🚫", "Nada"], ["🦸", "Capa"]]],
  ],
};
const PADRAO = () => ({
  fundo: 0,
  sophia: { cabelo: 0, top: 0, shorts: 0, saia: 0, sandalia: 0, cabeca: 0, rosto: 0, pescoco: 0, costas: 0 },
  lua: { arnes: 0, cabeca: 0, rosto: 0, pescoco: 0, costas: 0 },
});
let look = PADRAO(),
  aba = "sophia";

// recortes (em coordenadas da imagem) e brilhos reutilizáveis
const cp = (id, w, h, d) =>
  `<clipPath id="${id}" clipPathUnits="objectBoundingBox"><path clip-rule="evenodd" transform="scale(${1 / w} ${1 / h})" d="${d}"/></clipPath>`;
const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="gOuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a0"/><stop offset=".5" stop-color="#ffd23f"/><stop offset="1" stop-color="#b8860b"/></linearGradient>
<linearGradient id="gRosa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc0e0"/><stop offset=".55" stop-color="#ff5fb0"/><stop offset="1" stop-color="#b0005e"/></linearGradient>
<linearGradient id="gRoxo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4bd0"/><stop offset="1" stop-color="#2b1b4a"/></linearGradient>
<linearGradient id="gAsa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#bde3ff"/><stop offset="1" stop-color="#ffd6ec"/></linearGradient>
<linearGradient id="gCapa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4d6d"/><stop offset="1" stop-color="#9b0a4a"/></linearGradient>
<linearGradient id="gVidro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b5b86"/><stop offset=".5" stop-color="#15152a"/><stop offset="1" stop-color="#050510"/></linearGradient>
<linearGradient id="gTulle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="gMiolo"><stop offset="0" stop-color="#fff3a0"/><stop offset="1" stop-color="#ff9f1c"/></radialGradient>
<filter id="suave" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5"/></filter>
<filter id="sombra" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#000" flood-opacity=".35"/></filter>
${cp("cpShorts", 450, 800, "M157 398L190 378L204 354L286 352L296 374L318 392L322 466L300 480L252 470L240 484L190 488L150 470L156 424Z")}
${cp("cpTop", 450, 800, "M160 232L192 212L292 206L312 232L326 300L312 328L250 316L225 326L190 318L158 300Z")}
${cp("cpSandE", 450, 800, "M168 726L200 718L236 728L240 760L200 778L170 770Z")}
${cp("cpSandD", 450, 800, "M274 740L310 722L345 730L382 760L376 772L330 760L280 760Z")}
${cp("cpCabelo", 450, 800, "M124 205L126 170L146 140L152 85L160 48L196 32L246 42L264 68L296 130L304 172L288 205L262 215L258 160L262 105L254 70L215 62L176 70L170 105L172 160L150 236L130 228Z")}
${cp("cpOrelhas", 450, 600, "M200 94L205 22L218 18L236 40L252 75L250 98L225 104ZM105 88L150 104L185 140L182 170L150 175L125 130Z")}
${cp("cpArnes", 450, 600, "M168 292L188 266L236 270L296 250L316 288L312 346L286 402L250 426L206 416L186 380L168 346ZM236 336L262 332L272 368L258 398L240 392L232 360Z")}
</defs></svg>`;

const sombra = (b, t = "") => `<g transform="${t}" filter="url(#sombra)">${b}</g>`;
// sombra de contato: apoia o acessório na cabeça (dá a sensação de volume)
const ao = (x, y, rx, ry, o = 0.32, r = 0) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#000" opacity="${o}" filter="url(#suave)" transform="rotate(${r} ${x} ${y})"/>`;
// Para usar imagens 3D prontas no lugar do desenho, preencha aqui. Exemplo:
// "sophia.cabeca.1": { src: "img/itens/coroa.png", x: 211, y: 62, w: 120, r: -5 }
// (x, y = ponto de apoio na imagem da personagem; w = largura; r = giro em graus)
const PNG = {};
const png = (k) => {
  const i = PNG[k];
  return i
    ? `<image href="${i.src}" x="${i.x - i.w / 2}" y="${i.y - i.w}" width="${i.w}" height="${i.w}" preserveAspectRatio="xMidYMax meet" transform="rotate(${i.r || 0} ${i.x} ${i.y})"/>`
    : null;
};
const flor = (x, y, c, r = 9) =>
  `<g transform="translate(${x} ${y})" filter="url(#sombra)">${[0, 72, 144, 216, 288]
    .map((a) => `<circle cx="${(Math.cos((a * Math.PI) / 180) * r).toFixed(1)}" cy="${(Math.sin((a * Math.PI) / 180) * r).toFixed(1)}" r="${r * 0.8}" fill="${c}" stroke="#0002"/>`)
    .join("")}<circle r="${r * 0.62}" fill="url(#gMiolo)"/><ellipse cx="${-r * 0.2}" cy="${-r * 0.25}" rx="${r * 0.3}" ry="${r * 0.2}" fill="#fff" opacity=".6"/></g>`;
const COROA = `<path d="M-48 0L-54 -46L-27 -22L0 -60L27 -22L54 -46L48 0Z" fill="url(#gOuro)" stroke="#a87908" stroke-width="3" stroke-linejoin="round"/><path d="M-48 0H48V-15H-48Z" fill="url(#gOuro)" stroke="#a87908" stroke-width="3"/><path d="M-44 -8H44" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/><path d="M-30 -24L-26 -34M26 -24L30 -34" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/><g stroke="#fff" stroke-width="1.5"><circle cx="-54" cy="-48" r="6" fill="#ff5fb0"/><circle cy="-62" r="7" fill="#29b6f6"/><circle cx="54" cy="-48" r="6" fill="#ff5fb0"/><circle cy="-7" r="5" fill="#e6007e"/></g><circle cx="-2" cy="-64" r="2.2" fill="#fff"/><circle cx="-56" cy="-50" r="1.8" fill="#fff"/><circle cx="52" cy="-50" r="1.8" fill="#fff"/>`;
const CARTOLA = `<path d="M-42 0L-38 -84Q0 -96 38 -84L42 0Z" fill="url(#gRoxo)"/><path d="M-41 -22H41V-7H-41Z" fill="#ff5fb0"/><path d="M-41 -22H41" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><ellipse cy="-84" rx="38" ry="9" fill="#5a3a98" stroke="#2b1b4a" stroke-width="2"/><path d="M-30 -60Q-22 -74 -12 -66" stroke="#fff" stroke-opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-68 0Q0 22 68 0Q60 -12 0 -14Q-60 -12 -68 0Z" fill="#2b1b4a"/><path d="M-60 -4Q0 14 60 -4" stroke="#7a4bd0" stroke-opacity=".7" stroke-width="3" fill="none"/>`;
const LACO = (c) => `<path d="M0 0C-30-34-52-10-44 10C-40 24-16 14 0 0ZM0 0C30-34 52-10 44 10C40 24 16 14 0 0Z" fill="${c}" stroke="#0003" stroke-width="2"/><path d="M-24 -4Q-30 6-20 10M24 -4Q30 6 20 10" stroke="#0002" stroke-width="2" fill="none"/><circle r="9" fill="${c}" stroke="#0003" stroke-width="2"/><path d="M-32-8Q-22-16-12-7" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="-3" cy="-3" rx="3" ry="2" fill="#fff" opacity=".6"/>`;
const ORELHA = `<path d="M-24 10L-16-46L24-6Z" fill="url(#gRosa)" stroke="#b0005e" stroke-width="2" stroke-linejoin="round"/><path d="M-14 0L-12-30L10-8Z" fill="#ffd6ec"/><path d="M-18-30L-10-42" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>`;
const FESTA = `<path d="M-24 0L0-72L24 0Z" fill="url(#gRosa)" stroke="#b0005e" stroke-width="2" stroke-linejoin="round"/><path d="M-15-24L15-24M-9-46L9-46" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M-10-8L-3-54" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/><circle cy="-74" r="9" fill="url(#gOuro)" stroke="#a87908" stroke-width="2"/>`;
const ESTRELA = (x, y) => `<path d="M0-16L4.7-5 16-4.5 7.6 3 10 14 0 8-10 14-7.6 3-16-4.5-4.7-5Z" fill="url(#gOuro)" stroke="#a87908" stroke-width="2" stroke-linejoin="round" transform="translate(${x} ${y})"/>`;
// óculos escuros: duas lentes + ponte + hastes, tudo no giro do rosto (centro 0,0)
const OCULOS = (d, rx, ry, tr) =>
  `<g transform="${tr}"><g stroke="#0b0b18" stroke-width="5"><ellipse cx="${-d}" rx="${rx}" ry="${ry}" fill="url(#gVidro)"/><ellipse cx="${d}" rx="${rx * 0.85}" ry="${ry * 0.9}" fill="url(#gVidro)"/><path d="M${-d + rx} -2Q0 -8 ${d - rx * 0.85} -2" fill="none"/><path d="M${-d - rx} -2L${-d - rx - 16} 4" fill="none"/></g><path d="M${-d - rx * 0.55} ${-ry * 0.45}Q${-d - rx * 0.1} ${-ry * 0.8} ${-d + rx * 0.35} ${-ry * 0.5}M${d - rx * 0.5} ${-ry * 0.4}Q${d} ${-ry * 0.7} ${d + rx * 0.3} ${-ry * 0.45}" stroke="#fff" stroke-opacity=".75" stroke-width="3.5" stroke-linecap="round" fill="none"/></g>`;
const MASCARA = (d, tr) =>
  `<g transform="${tr}" filter="url(#sombra)"><path fill-rule="evenodd" fill="#e6007e" stroke="#fff" stroke-width="3" d="M${-d - 34} -14Q0 -30 ${d + 34} -14L${d + 30} 14Q${d + 12} 4 ${d} 12Q0 -2 ${-d} 12Q${-d - 12} 4 ${-d - 30} 14ZM${-d - 10} 0a10 8 0 1 0 20 0a10 8 0 1 0 -20 0ZM${d - 10} 0a10 8 0 1 0 20 0a10 8 0 1 0 -20 0Z"/><path d="M${-d - 28} -12Q0 -26 ${d + 28} -12" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none"/></g>`;

function sophiaItens(s) {
  let back = "",
    front = "";
  const P = (k, v) => png(`sophia.${k}.${v}`);
  if (s.costas === 1)
    back =
      P("costas", 1) ||
      `<g opacity=".88" stroke="#fff" stroke-width="3" fill="url(#gAsa)" filter="url(#sombra)">${[`translate(0 0)`, `translate(470 0) scale(-1 1)`]
        .map((t) => `<g transform="${t}"><path d="M160 236C100 140 6 120 18 204C26 264 96 292 160 252Z"/><path d="M160 258C112 300 38 340 70 372C100 392 152 322 164 272Z"/><path d="M150 232C100 170 50 160 34 196M150 270C110 300 70 330 80 356" stroke-opacity=".6" fill="none"/></g>`)
        .join("")}</g>`;
  if (s.costas === 2)
    back =
      P("costas", 2) ||
      `<g filter="url(#sombra)"><path d="M165 205L305 205Q430 400 412 660Q235 700 56 660Q42 400 165 205Z" fill="url(#gCapa)" stroke="#6b0a34" stroke-width="3"/><path d="M200 260Q170 450 120 650M270 260Q300 450 350 650" stroke="#fff" stroke-opacity=".18" stroke-width="6" fill="none"/></g>`;
  if (s.saia) {
    const c = TUTU[s.saia];
    front += `<g filter="url(#sombra)"><path d="M150 372Q238 392 326 372L368 488Q336 512 312 490Q278 514 244 492Q208 514 176 490Q146 510 108 488Z" fill="${c}" opacity=".78"/><path d="M158 372Q238 388 318 372L352 480Q322 500 300 484Q270 506 240 488Q210 506 180 486Q150 500 122 480Z" fill="${c}"/><path d="M158 372Q238 388 318 372L352 480Q322 500 300 484Q270 506 240 488Q210 506 180 486Q150 500 122 480Z" fill="url(#gTulle)"/><path d="M155 372Q238 392 322 372V386Q238 406 155 386Z" fill="#fff" fill-opacity=".85" stroke="#0002"/></g>`;
  }
  if (s.pescoco === 1)
    front +=
      P("pescoco", 1) ||
      `<path d="M205 186Q231 212 258 184" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="0 10" stroke-linecap="round" filter="url(#sombra)"/>`;
  if (s.pescoco === 2)
    front += P("pescoco", 2) || `<g filter="url(#sombra)"><path d="M205 186Q231 212 258 184" fill="none" stroke="url(#gOuro)" stroke-width="3"/>${ESTRELA(231, 210)}</g>`;
  const giro = "translate(214 113) rotate(-20)";
  if (s.rosto === 1) front += P("rosto", 1) || sombra(OCULOS(21, 25, 20, giro));
  if (s.rosto === 2) front += P("rosto", 2) || MASCARA(21, giro);
  if (s.cabeca === 1) front += P("cabeca", 1) || ao(211, 62, 50, 8) + sombra(COROA, "translate(211 60) rotate(-5) scale(.88)");
  if (s.cabeca === 2) front += P("cabeca", 2) || ao(210, 60, 54, 9, 0.38) + sombra(CARTOLA, "translate(210 56) rotate(-5) scale(.86)");

  if (s.cabeca === 3)
    front +=
      P("cabeca", 3) ||
      [[176, 58, "#ff5fb0"], [194, 46, "#fff"], [214, 42, "#ff8a65"], [234, 48, "#c9a2ff"], [250, 62, "#8fd3ff"]].map(([x, y, c]) => flor(x, y, c)).join("");
  if (s.cabeca === 4) front += P("cabeca", 4) || ao(232, 50, 30, 7) + sombra(LACO("#ff5fb0"), "translate(232 46) rotate(10) scale(1.35)");
  if (s.cabeca === 5) front += P("cabeca", 5) || sombra(ORELHA, "translate(190 56) rotate(-8)") + sombra(ORELHA, "translate(240 58) rotate(8) scale(-1 1)");
  return [back, front];
}
function luaItens(l) {
  let back = "",
    front = "";
  const P = (k, v) => png(`lua.${k}.${v}`);
  if (l.costas === 1)
    back = P("costas", 1) || `<g filter="url(#sombra)"><path d="M196 262L300 252Q250 330 150 470Q96 560 40 540Q60 400 196 262Z" fill="url(#gCapa)" stroke="#6b0a34" stroke-width="3"/></g>`;
  if (l.pescoco === 1)
    front +=
      P("pescoco", 1) ||
      `<g filter="url(#sombra)"><path d="M192 244Q250 270 304 252L300 268Q250 288 196 262Z" fill="#ff5fb0" stroke="#fff" stroke-width="3"/><path d="M262 270L304 262L286 312Z" fill="#ff5fb0" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><g fill="#fff"><circle cx="230" cy="262" r="3.5"/><circle cx="262" cy="262" r="3.5"/><circle cx="288" cy="286" r="3.5"/></g></g>`;
  if (l.pescoco === 2)
    front += P("pescoco", 2) || sombra(`<path d="M0 0L-30-20V20ZM0 0L30-20V20Z" fill="#e6007e" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><circle r="8" fill="#ff5fb0" stroke="#fff" stroke-width="2"/>`, "translate(288 262) rotate(-25) scale(1.1)");
  if (l.rosto === 1) front += P("rosto", 1) || sombra(OCULOS(27, 21, 17, "translate(253 135) rotate(-33)"));
  if (l.cabeca === 1) front += P("cabeca", 1) || ao(246, 106, 34, 6, 0.4, -33) + sombra(COROA, "translate(246 105) rotate(-33) scale(.62)");
  if (l.cabeca === 2) front += P("cabeca", 2) || ao(248, 106, 24, 5, 0.4, -33) + sombra(FESTA, "translate(248 105) rotate(-33) scale(1.15)");
  if (l.cabeca === 3) front += P("cabeca", 3) || ao(252, 104, 22, 6, 0.3, -30) + sombra(LACO("#ff5fb0"), "translate(252 100) rotate(-30) scale(.9)");
  if (l.cabeca === 4)
    front += P("cabeca", 4) || [[216, 106, "#ff5fb0"], [234, 97, "#fff"], [252, 97, "#ffd23f"], [270, 103, "#c9a2ff"]].map(([x, y, c]) => flor(x, y, c, 8)).join("");
  if (l.cabeca === 5) front += P("cabeca", 5) || ao(246, 108, 38, 7, 0.42, -33) + sombra(CARTOLA, "translate(246 106) rotate(-33) scale(.55)");
  return [back, front];
}
const pers = (cls, src, vb, itens, rcs, topo = "") =>
  `<div class="pers-at ${cls}"><svg class="ov" viewBox="${vb}" aria-hidden="true">${itens[0]}</svg><img class="base" src="${src}" alt="${cls === "sophia-at" ? "Sophia" : "Lua"}" draggable="false">${rcs
    .filter(([, f]) => f)
    .map(([id, f]) => `<img class="rc" src="${src}" alt="" aria-hidden="true" draggable="false" style="clip-path:url(#${id});filter:${f}">`)
    .join("")}<svg class="ov" viewBox="${vb}" aria-hidden="true">${itens[1]}</svg>${topo ? `<img class="rc" src="${src}" alt="" aria-hidden="true" draggable="false" style="clip-path:url(#${topo})">` : ""}</div>`;

function desenhaAtelie() {
  const s = look.sophia,
    l = look.lua,
    cena = $("#cena");
  if (!$("#defsAtelie")) document.body.insertAdjacentHTML("beforeend", DEFS.replace("<svg ", '<svg id="defsAtelie" '));
  cena.className = "cena f" + look.fundo;
  cena.innerHTML = `<div class="ceu"></div><div class="luzes"></div><div class="decos">${FUNDOS[look.fundo]
    .split("|")
    .map((d, i) => {
      const [e, x, y, z] = d.split(" ");
      return `<span class="deco" style="left:${x}%;top:${y}%;font-size:${z}px;animation-delay:${i * 0.6}s">${e}</span>`;
    })
    .join("")}</div><div class="chao"></div><div class="atores">${pers("sophia-at", IMG_S, "0 0 450 800", sophiaItens(s), [
    ["cpShorts", FIL.shorts[s.shorts]], ["cpTop", FIL.top[s.top]], ["cpCabelo", FIL.cabelo[s.cabelo]], ["cpSandE", FIL.sandalia[s.sandalia]], ["cpSandD", FIL.sandalia[s.sandalia]],
  ])}${pers("lua-at", IMG_L, "0 0 450 600", luaItens(l), [["cpArnes", FIL.arnes[l.arnes]]])}</div>`;
}
const ABAS = [["fundo", "🌈 Cenário"], ["sophia", "👧 Sophia"], ["lua", "🐶 Lua"]];
function montaAbas() {
  $("#abasAtelie").innerHTML = ABAS.map(
    ([k, n]) => `<button type="button" class="aba" id="aba-${k}" data-aba="${k}" role="tab" aria-controls="opcoesAtelie">${n}</button>`,
  ).join("");
  marcaAbas();
}
function marcaAbas() {
  document.querySelectorAll("#abasAtelie .aba").forEach((b) => {
    const on = b.dataset.aba === aba;
    b.classList.toggle("on", on);
    b.setAttribute("aria-selected", on);
    b.tabIndex = on ? 0 : -1;
  });
  $("#opcoesAtelie").setAttribute("aria-labelledby", "aba-" + aba);
}
function painelAtelie() {
  marcaAbas();
  $("#opcoesAtelie").innerHTML = ATELIE[aba]
    .map(
      ([k, rot, ops]) =>
        `<div class="grupo"><b>${rot}</b><div class="chips">${ops
          .map(([e, n], i) => {
            const sel = (aba === "fundo" ? look.fundo : look[aba][k]) === i;
            return `<button type="button" class="chip${sel ? " on" : ""}" data-k="${k}" data-i="${i}" aria-pressed="${sel}"><span aria-hidden="true">${e}</span><small>${n}</small></button>`;
          })
          .join("")}</div></div>`,
    )
    .join("");
}
const avisa = (txt) => ($("#ateStatus").textContent = txt);
function atualizaAtelie() {
  desenhaAtelie();
  painelAtelie();
}
function vestiu(x, y) {
  jogo.looks = (jogo.looks || 0) + 1;
  salvaJogo();
  if (jogo.looks % 4 === 0) ganhaEstrelas(1, x, y);
  if (jogo.looks >= 10) conquista("estilista");
}
MEDALHAS.push({ id: "estilista", e: "👗", nome: "Estilista", dica: "Troque 10 roupas ou acessórios no Ateliê" });
desenhaPainel(false);
$("#abasAtelie").onclick = (e) => {
  const b = e.target.closest("[data-aba]");
  if (b) {
    aba = b.dataset.aba;
    painelAtelie();
  }
};
// teclado nas abas: setas, Home e End (o foco acompanha a aba)
$("#abasAtelie").onkeydown = (e) => {
  const ids = ABAS.map((a) => a[0]),
    i = ids.indexOf(aba),
    k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ids.length - 1 }[e.key];
  if (k === undefined) return;
  e.preventDefault();
  aba = ids[(k + ids.length) % ids.length];
  painelAtelie();
  $("#aba-" + aba).focus();
};
// escolher uma peça só troca a cena e as marcações: o foco do teclado não se perde
$("#opcoesAtelie").onclick = (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  const i = +b.dataset.i;
  if (aba === "fundo") look.fundo = i;
  else look[aba][b.dataset.k] = i;
  desenhaAtelie();
  b.parentElement.querySelectorAll(".chip").forEach((c) => {
    c.classList.toggle("on", c === b);
    c.setAttribute("aria-pressed", c === b);
  });
  avisa(`${b.closest(".grupo").querySelector("b").textContent.replace(/^\S+\s/, "")}: ${b.querySelector("small").textContent}`);
  const r = b.getBoundingClientRect();
  vestiu(r.left + r.width / 2, r.top);
};
const sorte = (n) => Math.floor(Math.random() * n);
const sortear = (g) => Object.fromEntries(ATELIE[g].map(([k, , ops]) => [k, sorte(ops.length)]));
$("#ateSurpresa").onclick = (e) => {
  look = { fundo: sorte(FUNDOS.length), sophia: sortear("sophia"), lua: sortear("lua") };
  atualizaAtelie();
  avisa("Look sorteado!");
  const r = e.currentTarget.getBoundingClientRect();
  confete(r.left + r.width / 2, r.top, 60);
  vestiu(r.left + r.width / 2, r.top);
};
$("#ateLimpar").onclick = () => {
  look = PADRAO();
  atualizaAtelie();
  avisa("Look limpo: voltou ao começo.");
};
// profundidade: o cenário se move um pouquinho com o mouse/dedo e a Lua late ao toque
const cenaEl = $("#cena");
cenaEl.addEventListener("pointermove", (e) => {
  const r = cenaEl.getBoundingClientRect();
  cenaEl.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
  cenaEl.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
});
cenaEl.addEventListener("click", (e) => {
  const a = e.target.closest(".lua-at, .sophia-at");
  if (!a) return;
  pulo(a);
  const r = a.getBoundingClientRect();
  if (a.classList.contains("lua-at")) latir();
  confete(r.left + r.width / 2, r.top + r.height / 3, 30);
});
montaAbas();
atualizaAtelie();

const obsRev = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visivel");
        obsRev.unobserve(e.target);
      }
    }),
  { threshold: 0.15 },
);
document.querySelectorAll(".revela").forEach((el, i) => {
  el.style.transitionDelay = (i % 3) * 0.12 + "s";
  obsRev.observe(el);
});

function aviso(txt) {
  const d = document.createElement("div");
  d.className = "aviso";
  d.setAttribute("role", "status");
  d.textContent = txt;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 3200);
}
const ytOk = /^https:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//.test(
  YOUTUBE_URL,
);
document.querySelectorAll("[data-youtube]").forEach((a) => {
  if (ytOk) {
    a.href = YOUTUBE_URL;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  } else
    a.addEventListener("click", (e) => {
      e.preventDefault();
      aviso("🎬 O canal da Sophia chega aqui em breve!");
    });
});

$("#ano").textContent = new Date().getFullYear();

// ---------- Jogos extras: memória, Cadê a Lua? e quebra-cabeça (usam as fotos da Sophia e da Lua) ----------
const FOTO_S = "img/sophia-rosto.webp",
  FOTO_L = "img/lua-rosto.webp";
MEDALHAS.push(
  { id: "memoria", e: "🃏", nome: "Mestre da Memória", dica: "Ganhe o jogo da memória em até 14 jogadas" },
  { id: "toca", e: "🐶", nome: "Caçadora da Lua", dica: "Faça 20 pontos no jogo Cadê a Lua" },
  { id: "quebra", e: "🧩", nome: "Montadora de Sophia", dica: "Monte o quebra-cabeça" },
);
jogo.rec = jogo.rec || {};
// guarda o recorde (menor = melhor nos jogos de contar jogadas)
function jxRecorde(k, v, menor) {
  const a = jogo.rec[k];
  if (a == null || (menor ? v < a : v > a)) {
    jogo.rec[k] = v;
    salvaJogo();
  }
}
const jxTopo = (el) => {
  const r = el.getBoundingClientRect();
  return [r.left + r.width / 2, r.top];
};

// ----- 1) Jogo da Memória -----
const MEM = [
  { n: "Sophia", f: FOTO_S },
  { n: "Lua", f: FOTO_L },
  { n: "Pompom", e: "🎀" },
  { n: "Troféu", e: "🏆" },
  { n: "Bolo", e: "🍰" },
  { n: "Food truck", e: "🚚" },
];
let memCartas = [],
  memAberta = [],
  memJog = 0,
  memAchou = 0,
  memErradas = [],
  memTimer = null;
// desvira já as duas cartas erradas (usado pelo timer, pelo próximo clique e ao embaralhar)
function memDesvira() {
  clearTimeout(memTimer);
  memTimer = null;
  memErradas.forEach((x) => {
    x.classList.remove("vira");
    x.setAttribute("aria-label", `Carta ${+x.dataset.i + 1}, virada para baixo`);
  });
  memErradas = [];
}
function memTexto() {
  $("#memJog").textContent = `Jogadas: ${memJog}`;
  $("#memPares").textContent = `Pares: ${memAchou}/${MEM.length}`;
  $("#memRec").textContent = jogo.rec.mem ? `· Recorde: ${jogo.rec.mem}` : "";
}
function memNovo() {
  memDesvira();
  memCartas = embaralha([...MEM, ...MEM]);
  memAberta = [];
  memJog = 0;
  memAchou = 0;
  $("#memGrade").innerHTML = memCartas
    .map(
      (c, i) =>
        `<button type="button" class="mem-c" data-i="${i}" aria-label="Carta ${i + 1}, virada para baixo"><span class="mem-in"><span class="mem-costas" aria-hidden="true">🐾</span><span class="mem-frente">${
          c.f ? `<img src="${c.f}" alt="${c.n}" draggable="false">` : `<span role="img" aria-label="${c.n}">${c.e}</span>`
        }</span></span></button>`,
    )
    .join("");
  memTexto();
  $("#memMsg").textContent = "Vire duas cartas iguais!";
}
function memFim() {
  const est = memJog <= 10 ? 4 : memJog <= 14 ? 3 : memJog <= 18 ? 2 : 1;
  const [x, y] = jxTopo($("#memGrade"));
  jxRecorde("mem", memJog, true);
  memTexto();
  $("#memMsg").textContent = `Você achou todos os pares em ${memJog} jogadas! ${"⭐".repeat(est)}`;
  confete(innerWidth / 2, innerHeight / 2, 120);
  somQuiz("vitoria");
  latir();
  ganhaEstrelas(est, x, y);
  if (memJog <= 14) conquista("memoria");
}
$("#memGrade").onclick = (e) => {
  const b = e.target.closest(".mem-c");
  if (!b) return;
  // se ainda há um par errado virado, desvira na hora: nunca trava esperando o tempo
  if (memErradas.length) memDesvira();
  if (b.classList.contains("vira")) return;
  const i = +b.dataset.i;
  b.classList.add("vira");
  b.setAttribute("aria-label", `Carta ${i + 1}: ${memCartas[i].n}`);
  memAberta.push(b);
  if (memAberta.length < 2) return;
  memJog++;
  const [a, c] = memAberta;
  memAberta = [];
  if (memCartas[+a.dataset.i].n === memCartas[+c.dataset.i].n) {
    [a, c].forEach((x) => x.classList.add("par"));
    memAchou++;
    memTexto();
    const [x, y] = jxTopo(c);
    confete(x, y, 25);
    somQuiz("certo");
    $("#memMsg").textContent = `Isso! ${memCartas[+a.dataset.i].n} 💖`;
    if (memAchou === MEM.length) setTimeout(memFim, 500);
  } else {
    memErradas = [a, c];
    memTexto();
    $("#memMsg").textContent = "Quase! Tente outra vez 🐾";
    memTimer = setTimeout(memDesvira, 900);
  }
};
$("#memNovo").onclick = memNovo;
memNovo();

// ----- 2) Cadê a Lua? (toque nela antes que suma) -----
// só a Lua e a Sophia valem ponto; todo o resto é "intruso" e conta como erro
const TOCA_CERTOS = [
  { f: FOTO_L, n: "Lua" },
  { f: FOTO_S, n: "Sophia" },
];
const TOCA_INTRUSOS = [
  { e: "🎀", n: "Pompom" },
  { e: "🏆", n: "Troféu" },
  { e: "🍰", n: "Bolo" },
  { e: "🚚", n: "Food truck" },
  { e: "🐱", n: "Gatinho" },
  { e: "🦋", n: "Borboleta" },
  { e: "🌴", n: "Palmeira" },
];
let tocaPts = 0,
  tocaErros = 0,
  tocaT = 30,
  tocaOn = false,
  tocaRelogio,
  tocaSpawn,
  tocaAcertos = 0;
$("#tocaGrade").innerHTML = Array.from(
  { length: 9 },
  (_, i) => `<button type="button" class="buraco" data-i="${i}" aria-label="Buraco ${i + 1}, vazio"><span class="bicho" aria-hidden="true"></span></button>`,
).join("");
function tocaTexto() {
  $("#tocaPts").textContent = `Pontos: ${tocaPts}`;
  $("#tocaTempo").textContent = `⏱ ${tocaT}s`;
  $("#tocaErros").textContent = `Erros: ${tocaErros}`;
  $("#tocaRec").textContent = jogo.rec.toca ? `· Recorde: ${jogo.rec.toca}` : "";
}
function tocaSobe() {
  const livres = [...document.querySelectorAll(".buraco:not(.sobe)")];
  if (!tocaOn || !livres.length) return;
  const h = livres[sorte(livres.length)],
    certo = Math.random() < 0.6,
    b = certo ? TOCA_CERTOS[Math.random() < 0.65 ? 0 : 1] : TOCA_INTRUSOS[sorte(TOCA_INTRUSOS.length)],
    tk = (h._tk = (h._tk || 0) + 1);
  h.dataset.ok = certo ? "1" : "0";
  h.querySelector(".bicho").innerHTML = b.f ? `<img src="${b.f}" alt="" draggable="false">` : b.e;
  h.setAttribute("aria-label", certo ? `${b.n} apareceu! Toque!` : `${b.n} apareceu. Não toque!`);
  h.classList.add("sobe");
  setTimeout(() => {
    if (h._tk !== tk) return;
    h.classList.remove("sobe");
    h.setAttribute("aria-label", "Buraco, vazio");
  }, Math.max(650, 1100 - (30 - tocaT) * 14));
}
function tocaProximo() {
  if (!tocaOn) return;
  tocaSobe();
  tocaSpawn = setTimeout(tocaProximo, Math.max(420, 780 - (30 - tocaT) * 11));
}
function tocaFim() {
  tocaOn = false;
  clearInterval(tocaRelogio);
  clearTimeout(tocaSpawn);
  document.querySelectorAll(".buraco").forEach((h) => {
    h._tk++;
    h.classList.remove("sobe");
  });
  const est = tocaPts >= 8 ? Math.min(5, Math.floor(tocaPts / 8)) : tocaPts > 0 ? 1 : 0;
  jxRecorde("toca", tocaPts, false);
  tocaT = 0;
  tocaTexto();
  $("#tocaMsg").textContent = (tocaPts >= 20 ? `Uau! ${tocaPts} pontos! Você é craque! 🏆` : `Tempo! Você fez ${tocaPts} pontos. Tente de novo! 💖`) + (tocaErros ? ` (${tocaErros} erro${tocaErros > 1 ? "s" : ""})` : " Sem nenhum erro! ✨");
  $("#tocaIniciar").disabled = false;
  $("#tocaIniciar").textContent = "🔁 Jogar de novo";
  const [x, y] = jxTopo($("#tocaGrade"));
  if (est) ganhaEstrelas(est, x, y);
  if (tocaPts >= 20) {
    confete(innerWidth / 2, innerHeight / 2, 120);
    somQuiz("vitoria");
    conquista("toca");
  } else somQuiz("boa");
}
$("#tocaIniciar").onclick = () => {
  if (tocaOn) return;
  tocaOn = true;
  tocaPts = 0;
  tocaErros = 0;
  tocaT = 30;
  tocaAcertos = 0;
  tocaTexto();
  $("#tocaMsg").textContent = "Vai! Só a Lua e a Sophia valem!";
  $("#tocaIniciar").disabled = true;
  tocaRelogio = setInterval(() => {
    tocaT--;
    tocaTexto();
    if (tocaT <= 0) tocaFim();
  }, 1000);
  tocaProximo();
};
$("#tocaGrade").onclick = (e) => {
  const h = e.target.closest(".buraco");
  if (!tocaOn || !h || !h.classList.contains("sobe")) return;
  const ok = h.dataset.ok === "1",
    [x, y] = jxTopo(h);
  h._tk++;
  h.classList.remove("sobe");
  h.setAttribute("aria-label", "Buraco, vazio");
  if (ok) {
    tocaPts++;
    tocaAcertos++;
    tocaTexto();
    flutua("+1", x, y);
    confete(x, y + 20, 12);
    somQuiz("certo");
    if (tocaAcertos % 6 === 0) latir();
  } else {
    tocaErros++;
    tocaPts = Math.max(0, tocaPts - 1);
    tocaTexto();
    flutua("✖ −1", x, y);
    somQuiz("errado");
    $("#tocaMsg").textContent = "Ops! Só vale a Lua e a Sophia 🐾";
    h.classList.remove("erro");
    void h.offsetWidth;
    h.classList.add("erro");
    setTimeout(() => h.classList.remove("erro"), 450);
  }
};
tocaTexto();

// ----- 3) Quebra-cabeça 3x3 com a foto da Sophia ou da Lua -----
let pzFoto = "img/sophia-puzzle.jpg",
  pz = [],
  pzMov = 0,
  pzFim = false;
const pzViz = (i) => {
  const r = Math.floor(i / 3),
    c = i % 3,
    v = [];
  if (r > 0) v.push(i - 3);
  if (r < 2) v.push(i + 3);
  if (c > 0) v.push(i - 1);
  if (c < 2) v.push(i + 1);
  return v;
};
const pzResolvido = () => pz.every((n, i) => (i === 8 ? n === 0 : n === i + 1));
function pzDesenha() {
  const g = $("#pzGrade");
  g.classList.toggle("completo", pzFim);
  g.innerHTML = pz
    .map((n, p) => {
      if (n === 0 && !pzFim) return '<span class="pz-v" aria-hidden="true"></span>';
      const o = n === 0 ? 8 : n - 1;
      return `<button type="button" class="pz-p" data-p="${p}" style="background-image:url(${pzFoto});background-position:${(o % 3) * 50}% ${Math.floor(o / 3) * 50}%" aria-label="Peça ${n || 9}, linha ${Math.floor(p / 3) + 1}, coluna ${(p % 3) + 1}"${pzFim ? " disabled" : ""}></button>`;
    })
    .join("");
  $("#pzMov").textContent = `Movimentos: ${pzMov}`;
  $("#pzRec").textContent = jogo.rec.pz ? ` · Recorde: ${jogo.rec.pz}` : "";
  $("#pzRef").src = pzFoto;
}
function pzNovo() {
  pz = [1, 2, 3, 4, 5, 6, 7, 8, 0];
  pzMov = 0;
  pzFim = false;
  // embaralha com jogadas válidas, então sempre dá para resolver
  let v = 8,
    ant = -1;
  for (let k = 0; k < 70; k++) {
    const o = pzViz(v).filter((x) => x !== ant),
      n = o[sorte(o.length)];
    [pz[v], pz[n]] = [pz[n], pz[v]];
    ant = v;
    v = n;
  }
  if (pzResolvido()) return pzNovo();
  $("#pzMsg").textContent = "Monte a foto!";
  pzDesenha();
}
function pzGanhou() {
  pzFim = true;
  pzDesenha();
  const est = pzMov <= 30 ? 4 : pzMov <= 60 ? 3 : 2,
    [x, y] = jxTopo($("#pzGrade"));
  jxRecorde("pz", pzMov, true);
  pzDesenha();
  $("#pzMsg").textContent = `Montou em ${pzMov} movimentos! ${"⭐".repeat(est)}`;
  confete(innerWidth / 2, innerHeight / 2, 120);
  somQuiz("vitoria");
  ganhaEstrelas(est, x, y);
  conquista("quebra");
}
$("#pzGrade").onclick = (ev) => {
  const b = ev.target.closest(".pz-p");
  if (!b || pzFim) return;
  const p = +b.dataset.p,
    e = pz.indexOf(0);
  if (!pzViz(p).includes(e)) return;
  [pz[p], pz[e]] = [pz[e], pz[p]];
  pzMov++;
  pzDesenha();
  if (pzResolvido()) return pzGanhou();
  const prox = $(`#pzGrade [data-p="${e}"]`);
  if (prox) prox.focus();
};
document.querySelectorAll(".pz-op").forEach((b) =>
  b.addEventListener("click", () => {
    pzFoto = b.dataset.f;
    document.querySelectorAll(".pz-op").forEach((x) => {
      x.classList.toggle("on", x === b);
      x.setAttribute("aria-pressed", x === b);
    });
    pzNovo();
  }),
);
$("#pzNovo").onclick = pzNovo;
pzNovo();

// ----- 4) Siga a Lua (repita a sequência de patinhas, tipo Simon) -----
MEDALHAS.push({ id: "siga", e: "🐾", nome: "Memória de Elefante", dica: "Chegue na rodada 8 no Siga a Lua" });
const SIGA_NOTAS = [330, 392, 523, 659],
  SIGA_NOMES = ["rosa", "azul", "amarela", "verde"];
let sigaSeq = [],
  sigaIdx = 0,
  sigaVidas = 3,
  sigaEstado = "parado", // parado | mostra | joga | espera
  sigaTimers = [];
let sigaSaida = null,
  sigaTinhaMusica = false;
// a música do site só para durante a partida (do Começar até o fim do jogo)
function sigaPausaMusica() {
  jogoSemMusica = true; // um toque nas teclas não religa a música
  if (musica.paused) return;
  sigaTinhaMusica = true;
  clearInterval(fade.t);
  musica.pause();
  atualizaBtn();
}
function sigaVoltaMusica() {
  jogoSemMusica = false;
  if (!sigaTinhaMusica) return;
  sigaTinhaMusica = false;
  if (querTocar && musica.paused) comecar(1500).catch(() => {});
}
function sigaTom(i) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    if (!sigaSaida) {
      // compressor: deixa as teclas bem altas sem distorcer
      sigaSaida = audio.createDynamicsCompressor();
      sigaSaida.threshold.value = -6;
      sigaSaida.ratio.value = 12;
      sigaSaida.connect(audio.destination);
    }
    nota(SIGA_NOTAS[i], 0, 0.45, "triangle", 0.9, sigaSaida);
    nota(SIGA_NOTAS[i] * 2, 0, 0.3, "square", 0.12, sigaSaida); // brilho: ouve melhor no celular
  } catch (e) {}
}
function sigaPisca(i, ms = 380) {
  const p = $(`#sigaGrade .p${i}`);
  p.classList.add("acesa");
  sigaTom(i);
  if (!reduzir) {
    const l = $("#sigaLua");
    l.classList.remove("pulsa");
    void l.offsetWidth;
    l.classList.add("pulsa");
  }
  setTimeout(() => p.classList.remove("acesa"), ms);
}
function sigaTexto() {
  $("#sigaRodada").textContent = sigaEstado === "parado" ? Math.max(0, sigaSeq.length - 1) : sigaSeq.length;
  $("#sigaRec").textContent = jogo.rec.siga || 0;
  const v = $("#sigaVidas");
  v.textContent = "♥".repeat(sigaVidas) + "♡".repeat(3 - sigaVidas);
  v.setAttribute("aria-label", `${sigaVidas} vida${sigaVidas === 1 ? "" : "s"}`);
}
const sigaEm = (fn, ms) => sigaTimers.push(setTimeout(fn, ms));
function sigaMostra() {
  sigaIdx = 0;
  sigaEstado = "mostra";
  sigaTexto();
  $("#sigaMsg").textContent = "Olhe com atenção... 👀";
  const passo = Math.max(330, 700 - sigaSeq.length * 28);
  sigaSeq.forEach((p, k) => sigaEm(() => sigaPisca(p, passo * 0.6), 700 + k * passo));
  sigaEm(() => {
    sigaEstado = "joga";
    $("#sigaMsg").textContent = "Sua vez! 🐾";
  }, 700 + sigaSeq.length * passo);
}
function sigaProxima() {
  sigaSeq.push(sorte(4));
  sigaMostra();
}
function sigaErro() {
  sigaVidas--;
  somQuiz("errado");
  $("#sigaLua").classList.remove("pulsa");
  if (sigaVidas > 0) {
    // ainda tem vida: repete a mesma sequência
    sigaEstado = "espera";
    sigaTexto();
    $("#sigaMsg").textContent = `Quase! Veja de novo. 💖`;
    sigaEm(sigaMostra, 1100);
    return;
  }
  sigaFim();
}
function sigaFim() {
  const feitas = sigaSeq.length - 1;
  sigaEstado = "parado";
  sigaTimers.forEach(clearTimeout);
  sigaTexto();
  $("#sigaMsg").textContent = feitas > 0 ? `Ops! Você completou ${feitas} rodada${feitas > 1 ? "s" : ""}! 💖` : "Ops! Tente de novo, você consegue! 💖";
  if (feitas > (jogo.rec.siga || 0)) {
    jogo.rec.siga = feitas;
    salvaJogo();
    sigaTexto();
  }
  if (feitas >= 8) {
    confete(innerWidth / 2, innerHeight / 2, 100);
    conquista("siga");
  }
  $("#sigaIniciar").disabled = false;
  $("#sigaIniciar").textContent = "🔁 Jogar de novo";
  sigaTimers.push(setTimeout(sigaVoltaMusica, 1200));
}
function sigaToca(i) {
  if (sigaEstado !== "joga") return;
  sigaPisca(i, 260);
  if (i !== sigaSeq[sigaIdx]) return sigaErro();
  sigaIdx++;
  if (sigaIdx < sigaSeq.length) return;
  // rodada completa
  sigaEstado = "espera";
  const n = sigaSeq.length,
    [x, y] = jxTopo($("#sigaGrade"));
  if (n > (jogo.rec.siga || 0)) {
    jogo.rec.siga = n;
    salvaJogo();
  }
  sigaTexto();
  $("#sigaMsg").textContent = n % 5 === 0 ? `Incrível! ${n} rodadas! 🏆` : sorteio(FALAS_CERTO);
  if (n % 3 === 0) ganhaEstrelas(1, x, y);
  if (n % 5 === 0) {
    confete(x, y, 80);
    latir();
  } else confete(x, y + 60, 20);
  if (n >= 8) conquista("siga");
  sigaEm(sigaProxima, 1100);
}
$("#sigaGrade").onclick = (e) => {
  const b = e.target.closest(".pad");
  if (b) sigaToca(+b.dataset.i);
};
$("#sigaIniciar").onclick = () => {
  if (sigaEstado !== "parado") return;
  sigaTimers.forEach(clearTimeout);
  sigaSeq = [];
  sigaVidas = 3;
  $("#sigaIniciar").disabled = true;
  sigaPausaMusica();
  // encaixa o jogo na tela
  $("#siga").scrollIntoView({ block: "start", behavior: reduzir ? "auto" : "smooth" });
  sigaProxima();
};
sigaTexto();


desenhaPainel(false);
