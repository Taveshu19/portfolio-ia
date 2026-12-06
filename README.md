# Portfólio IA

Site estático (HTML, CSS e JS puro, sem build) que mostra tudo o que o Gustavo faz com IA. Estilo: hero com paisagem em camadas (parallax que segue o mouse), nome gigante atrás das camadas da frente e uma lanterna que revela um texto escondido.

## Como ver
`python -m http.server 8765` na pasta, depois abra http://localhost:8765

## Como adicionar um projeto
Acrescente um item em [projetos.js](projetos.js). O site monta o cartão sozinho. Preencha também `PERFIL.contato` (LinkedIn, GitHub, e-mail) para aparecerem no rodapé.

## Imagens
Em `assets/`: `backdrop.jpg` (fundo), `mid.png` e `front.png` (camadas recortadas por colorkey do fundo branco com ffmpeg). Geradas no Higgsfield (gpt_image_2_6, 16:9, 3 imagens, cerca de 8 créditos). Para trocar o tema, gere 3 novas com o mesmo enquadramento (meio e frente sobre fundo branco puro) e recorte:
`ffmpeg -i mid_raw.png -vf "format=rgba,colorkey=0xFFFFFF:0.12:0.06" mid.png`

## Ideias de próximas seções
Robô que segue o mouse (vídeo controlado pela posição do mouse), raio-X com duas imagens, mais cartões a cada projeto novo, ADRs em `docs/adr/`.
