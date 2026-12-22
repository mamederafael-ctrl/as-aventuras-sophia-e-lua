# Aventuras de Sophia e Lua 🐾

Site infantil com quadrinhos, jogos e músicas. Feito só com HTML, CSS e JavaScript, sem servidor e sem coleta de dados.

## Como abrir no computador
Abra a pasta no VS Code, instale a extensão **Live Server**, clique com o botão direito em `index.html` e escolha *Open with Live Server*.

## Estrutura
- `index.html`, `style.css`, `script.js`: o site
- `polimento.css`, `polimento.js`: acabamento, sons, botões de música e adaptação às telas
- `img/`, `audio/`, `fonts/`: imagens, músicas (em .ogg e .mp3, para tocar em qualquer aparelho) e fontes (tudo local, sem serviços externos)
- `transicao-atelie.js`: abre o Ateliê em tela cheia e toca a música dele (`audio/Sunny_Threadbeat`), devolvendo a música do site ao voltar
- `_headers`: cabeçalhos de segurança para Netlify e Cloudflare Pages
- `manifest.webmanifest`: permite instalar o site na tela inicial

## Publicar no GitHub Pages
1. Envie o projeto para um repositório no GitHub.
2. Em **Settings → Pages**, escolha *Deploy from a branch*, branch `main` e pasta `/ (root)`.
3. Aguarde alguns minutos e abra o endereço que o GitHub mostrar.

A política de segurança (CSP) já está ativa no `index.html` para o GitHub Pages.

## Cuidados
- Não adicione nome completo, escola, cidade ou fotos reais da criança.
- Recadinhos e contador se configuram no começo de `extras.js`.
- Não adicione formulários, comentários ou estatísticas sem avisar e pedir consentimento.
- Mantenha a verificação em duas etapas ativada no GitHub e na hospedagem.
