"""Recorta o fundo branco de uma camada gerada por IA com borda suave (sem serrilhado nem halo branco).
Uso: python ferramentas_recorte.py entrada.png saida.webp [fator] [--crop LxA]
"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

def recortar(entrada, saida, fator=2, caixa=None, pre=None):
    im = Image.open(entrada).convert("RGB")
    if pre:
        im = im.resize(pre, Image.LANCZOS)
    if caixa:
        im = im.crop((0, 0, caixa[0], caixa[1]))
    a = np.asarray(im).astype(np.float32)
    mn = a.min(axis=2)
    suave = np.clip((255 - mn - 5) / (75 - 5), 0, 1)           # alfa nas bordas
    # fundo = branco ligado às bordas da imagem (o interior da peça nunca fica transparente)
    quase = (mn >= 238).astype(np.uint8) * 255
    mask = Image.fromarray(quase)
    h, w = quase.shape
    marca = Image.fromarray(np.zeros_like(quase))
    sementes = [(x, 0) for x in range(0, w, 8)] + [(x, h - 1) for x in range(0, w, 8)] + [(0, y) for y in range(0, h, 8)] + [(w - 1, y) for y in range(0, h, 8)]
    m2 = mask.copy()
    for (x, y) in sementes:
        if m2.getpixel((x, y)) == 255:
            ImageDraw.floodfill(m2, (x, y), 128)
    fundo = (np.asarray(m2) == 128).astype(np.uint8) * 255
    perto = np.asarray(Image.fromarray(fundo).filter(ImageFilter.MaxFilter(7))) > 0
    alfa = np.where(perto, suave, 1.0)
    alfa = np.where(fundo > 0, 0.0, alfa)
    # tira a contaminação do branco nas bordas
    cor = np.where(alfa[..., None] < 0.999, (a - 255 * (1 - alfa[..., None])) / np.maximum(alfa[..., None], 0.08), a)
    cor = np.clip(cor, 0, 255).astype(np.uint8)
    rgb = Image.fromarray(cor).resize((w * fator, h * fator), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2, 60, 2))
    al = Image.fromarray((alfa * 255).astype(np.uint8)).resize((w * fator, h * fator), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.7))
    rgb.putalpha(al)
    rgb.save(saida, "WEBP", quality=92, method=6)

if __name__ == "__main__":
    e, s = sys.argv[1], sys.argv[2]
    f = int(sys.argv[3]) if len(sys.argv) > 3 and sys.argv[3].isdigit() else 2
    recortar(e, s, f)
