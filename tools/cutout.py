"""Prepara fotos para colagem: recorta o fundo, aplica contorno de adesivo opcional e salva PNG 2x.
Uso: python3 tools/cutout.py entrada.jpg public/assets/saida.png [--border 14] [--duotone '#121014' '#E4E1DA']
Requer: pip install rembg onnxruntime pillow opencv-python  (o modelo é baixado na 1ª execução)."""
import sys, argparse, numpy as np, cv2
from PIL import Image
ap = argparse.ArgumentParser(); ap.add_argument('src'); ap.add_argument('dst')
ap.add_argument('--border', type=int, default=0); ap.add_argument('--duotone', nargs=2)
ap.add_argument('--no-cut', action='store_true'); a = ap.parse_args()
img = Image.open(a.src).convert('RGBA')
if not a.no_cut:
    from rembg import remove
    img = remove(img)
rgba = np.array(img)
if a.duotone:
    h = lambda c: np.array([int(c[i:i+2], 16) for i in (1, 3, 5)], np.float32)
    ink, paper = h(a.duotone[0]), h(a.duotone[1])
    g = cv2.cvtColor(rgba[..., :3], cv2.COLOR_RGB2GRAY).astype(np.float32) / 255
    g = np.clip((g - 0.5) * 1.35 + 0.5, 0, 1)[..., None]
    rgba[..., :3] = (ink * (1 - g) + paper * g).astype(np.uint8)
if a.border:
    al = rgba[..., 3]; pad = a.border * 2
    rgba = cv2.copyMakeBorder(rgba, pad, pad, pad, pad, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0)); al = rgba[..., 3]
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (a.border * 2 + 1,) * 2)
    edge = cv2.dilate((al > 128).astype(np.uint8) * 255, k)
    base = np.zeros_like(rgba); base[..., :3] = 255; base[..., 3] = edge
    a_ = al[..., None] / 255.0
    out = base.copy(); out[..., :3] = (rgba[..., :3] * a_ + base[..., :3] * (1 - a_)).astype(np.uint8)
    out[..., 3] = np.maximum(edge, al); rgba = out
Image.fromarray(rgba).save(a.dst)
print('ok', a.dst, rgba.shape[1], 'x', rgba.shape[0])
