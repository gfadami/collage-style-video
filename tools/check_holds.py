"""Mede o 'ritmo stop-motion' de um vídeo: fração de quadros repetidos (holds).
Uso: python3 tools/check_holds.py out/video.mp4
Alvo do estilo: 0.45–0.70 (referências: 0.36–0.75)."""
import sys, cv2, numpy as np
cap = cv2.VideoCapture(sys.argv[1]); prev = None; holds = total = 0
while True:
    ok, fr = cap.read()
    if not ok: break
    x = cv2.resize(fr, (160, 90), interpolation=cv2.INTER_AREA).astype(np.int16)
    if prev is not None:
        total += 1; holds += np.abs(x - prev).mean() < 0.6
    prev = x
print(f"holds: {holds}/{total} = {holds/max(total,1):.2f}  (alvo 0.45–0.70)")
