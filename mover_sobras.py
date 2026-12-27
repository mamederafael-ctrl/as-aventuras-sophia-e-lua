# Move os arquivos sem uso para a pasta "../Sophia&Lua-sobras" (nada é apagado).
# Rode dentro da pasta do projeto: python mover_sobras.py
import os, shutil

ARQUIVOS = [
    "assets/historias/castelo-do-fantasma/01.jpg",
    "assets/historias/castelo-do-fantasma/02.jpg",
    "assets/historias/castelo-do-fantasma/03.jpg",
    "assets/historias/castelo-do-fantasma/04.jpg",
    "assets/historias/castelo-do-fantasma/05.jpg",
    "assets/historias/castelo-do-fantasma/06.jpg",
    "assets/historias/castelo-do-fantasma/07.jpg",
    "assets/historias/castelo-do-fantasma/08.jpg",
    "assets/historias/concurso-pet-estrela/01.jpg",
    "assets/historias/concurso-pet-estrela/02.jpg",
    "assets/historias/concurso-pet-estrela/03.jpg",
    "assets/historias/concurso-pet-estrela/04.jpg",
    "assets/historias/concurso-pet-estrela/05.jpg",
    "assets/historias/concurso-pet-estrela/06.jpg",
    "assets/historias/concurso-pet-estrela/capa-v2.jpg",
    "assets/historias/concurso-pet-estrela/capa-v3-ep.jpg",
    "assets/historias/concurso-pet-estrela/capa.jpg",
    "assets/historias/dinossauros/01.jpg",
    "assets/historias/dinossauros/02.jpg",
    "assets/historias/dinossauros/03.jpg",
    "assets/historias/dinossauros/04.jpg",
    "assets/historias/dinossauros/05.jpg",
    "assets/historias/dinossauros/06.jpg",
    "assets/historias/dinossauros/07.jpg",
    "assets/historias/dinossauros/capa-v2.jpg",
    "assets/historias/dinossauros/capa.jpg",
    "assets/historias/floresta-encantada/01.jpg",
    "assets/historias/floresta-encantada/02.jpg",
    "assets/historias/floresta-encantada/03.jpg",
    "assets/historias/floresta-encantada/04.jpg",
    "assets/historias/floresta-encantada/05.jpg",
    "assets/historias/floresta-encantada/06.jpg",
    "assets/historias/floresta-encantada/capa-v2.jpg",
    "assets/historias/fundo-do-mar/01.jpg",
    "assets/historias/fundo-do-mar/02.jpg",
    "assets/historias/fundo-do-mar/03.jpg",
    "assets/historias/fundo-do-mar/04.jpg",
    "assets/historias/fundo-do-mar/05.jpg",
    "assets/historias/fundo-do-mar/06.jpg",
    "assets/historias/fundo-do-mar/07.jpg",
    "assets/historias/fundo-do-mar/capa-v2.jpg",
    "assets/historias/fundo-do-mar/capa.jpg",
    "assets/historias/superlua/01.jpg",
    "assets/historias/superlua/02.jpg",
    "assets/historias/superlua/03.jpg",
    "assets/historias/superlua/04.jpg",
    "assets/historias/superlua/05.jpg",
    "assets/historias/superlua/06.jpg",
    "assets/historias/superlua/capa-v2.jpg",
    "assets/historias/superlua/capa-v3.jpg",
    "assets/historias/superlua/capa-v4.jpg",
    "img/Gemini_Generated_Image_a80a1c4718b60091.jpeg",
    "img/atelie/lua-leao-previa.png",
    "img/capa-ep2-v2.jpg",
    "img/sophia-puzzle.jpeg",
]
DESTINO = os.path.join("..", "Sophia&Lua-sobras")

if not os.path.exists("index.html"):
    raise SystemExit("Rode este script dentro da pasta do projeto (onde está o index.html).")
movidos = 0
for f in ARQUIVOS:
    if os.path.exists(f):
        novo = os.path.join(DESTINO, f)
        os.makedirs(os.path.dirname(novo), exist_ok=True)
        shutil.move(f, novo)
        movidos += 1
print(movidos, "arquivos movidos para", DESTINO)
