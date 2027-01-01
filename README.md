# Empty Scene

Removes moving people from a video recorded on a tripod and creates a clean photo of the background.

<!-- Add your before/after images to a docs/ folder, then remove these comment marks
| Before | After |
| --- | --- |
| ![Before](docs/before.png) | ![After](docs/after.png) |
-->

## Web version

The `web/` folder runs the same median technique in the browser with JavaScript. Videos are not uploaded to any server.

**Live demo:** _paste your Vercel link here_

To test locally, run `python -m http.server 8000 -d web` and open http://localhost:8000. To deploy on Vercel, set **Root Directory** to `web`.

## How it works

The script takes about 40 frames spread across the video and calculates the **median** value of each pixel. The background stays still while people move, so the background is what remains.

## Requirements

- Python 3
- OpenCV
- NumPy

## Installation

```bash
git clone https://github.com/engelandressa/empty-scene.git
cd empty-scene
python -m pip install opencv-python numpy
```

## Usage

1. Put your video in the project folder and name it `video.mp4`.
2. Run:
```bash
python empty_scene.py
```
3. The result is saved as `empty.png`.

## Tips for best results

- Keep the camera completely still.
- Record under stable lighting.
- Each part of the background should be visible in more than half of the sampled frames.
- People who stand still for a long time may remain in the photo or look like "ghosts". A longer video helps.

## Author

Developed by Andressa Engel: [LinkedIn](https://www.linkedin.com/in/andressa-engel/) · [GitHub](https://github.com/engelandressa) · [Website](https://andressaengel.com/)
