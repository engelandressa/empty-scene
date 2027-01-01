import cv2
import numpy as np

video = cv2.VideoCapture("video.mp4")
total = int(video.get(cv2.CAP_PROP_FRAME_COUNT))
step = max(1, total // 40)  # usa cerca de 40 frames do vídeo todo
frames = []

for n in range(0, total, step):
    video.set(cv2.CAP_PROP_POS_FRAMES, n)
    ok, img = video.read()
    if ok:
        frames.append(img)

video.release()

if not frames:
    raise SystemExit("Não consegui ler o vídeo. Confira o nome e a pasta.")

picture = np.median(frames, axis=0).astype("uint8")
cv2.imwrite("empty.png", picture)
print("Pronto: empty.png")