// Diário do laboratório: replicações rápidas de ideias vistas em vídeos. Cada item cita a fonte.
// Para acrescentar: copie um item, ajuste e salve. A seção "Laboratório" do site se monta sozinha.
window.LABS = [
  { data: "2026-12-06", titulo: "Partículas 3D controladas pela mão",
    texto: "22 mil partículas em 3D que mudam de forma (esfera, toro, galáxia, coração). A mão aberta expande, a fechada contrai e a pinça troca a forma, tudo pela webcam. Sem câmera, funciona com o mouse.",
    tags: ["Three.js", "MediaPipe", "Visão computacional"], url: "labs/particulas-mao/",
    fontes: [["Gesture-Controlled 3D Editor (Bingxo)", "https://www.youtube.com/watch?v=ps25mPM8HP4"], ["3D Particle Hand Tracking (ConceptualCode)", "https://www.youtube.com/watch?v=xwEKail8XmA"]] },
  { data: "2026-12-06", titulo: "Nave Estelar — jogo 3D",
    texto: "Jogo 3D jogável em um único arquivo: desvie de asteroides, atravesse anéis, ganhe velocidade e bata o recorde. Funciona com mouse, toque e teclado.",
    tags: ["Three.js", "Jogo", "Vibe coding"], url: "labs/nave-estelar/",
    fontes: [["Playable 3D Game com Antigravity (Google Gemini)", "https://www.youtube.com/watch?v=F3AdCP6uwGk"], ["2 jogos em 7 prompts (Riley Brown)", "https://www.youtube.com/watch?v=aEdRB2yVK-I"]] },
  { data: "2026-12-06", titulo: "Galáxia Sonora",
    texto: "Uma galáxia de 70 mil estrelas desenhada na placa de vídeo (shader) que pulsa com a música. A música é criada na hora, por um sintetizador feito em código, sem nenhum arquivo de áudio. Também reage ao microfone.",
    tags: ["Three.js", "GLSL", "Web Audio"], url: "labs/galaxia-sonora/",
    fontes: [["Claude + Three.js = Premium 3D Motion Graphics (Matt Penny)", "https://www.youtube.com/watch?v=CCUSpJkAfgU"], ["Three.js + Claude (Nikandr Surkov)", "https://www.youtube.com/watch?v=NH2pyPoNbG8"]] }
];
