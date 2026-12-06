# Laboratório

Cada pasta é um experimento que roda sozinho (abra o `index.html` por um servidor local: `python -m http.server`).
A lista que aparece no site fica em [../labs.js](../labs.js). Pesquisa e fila de ideias em [../docs/pesquisa](../docs/pesquisa/2026-12-06-projetos-3d.md).

| Pasta | O que é | Teste |
|---|---|---|
| `particulas-mao` | Partículas 3D que respondem à mão pela webcam (MediaPipe) | Modo mouse testado no navegador. **Webcam: não testada ao vivo** (precisa de permissão da câmera), o carregamento do MediaPipe depende de internet |
| `nave-estelar` | Jogo 3D de desviar de asteroides | Abre, joga, pontua e perde vidas, testado no navegador |
| `galaxia-sonora` | Galáxia em shader reagindo a música sintetizada | Abre, toca e reage ao som, testado no navegador. Microfone não testado |

Bibliotecas por CDN: Three.js 0.160 e MediaPipe Tasks Vision 0.10.14.
