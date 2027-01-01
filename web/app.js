const SAMPLES = 40, MAX_WIDTH = 1920;
const $ = (id) => document.getElementById(id);

const waitFor = (video, event) => new Promise((resolve, reject) => {
  video.addEventListener(event, resolve, { once: true });
  video.addEventListener("error", () => reject(new Error("This browser can't read the video. Try an MP4 (H.264).")), { once: true });
});

async function readFrames(file) {
  const video = document.createElement("video");
  video.muted = true;
  video.preload = "auto";
  const url = URL.createObjectURL(file);
  try {
    const loaded = waitFor(video, "loadeddata");
    video.src = url;
    await loaded;
    if (!Number.isFinite(video.duration)) throw new Error("Could not read the video length. Try an MP4.");

    const scale = Math.min(1, MAX_WIDTH / video.videoWidth);
    const width = Math.round(video.videoWidth * scale), height = Math.round(video.videoHeight * scale);
    const canvas = Object.assign(document.createElement("canvas"), { width, height });
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const frames = [];
    for (let i = 0; i < SAMPLES; i++) {
      const seeked = waitFor(video, "seeked");
      video.currentTime = ((i + 0.5) * video.duration) / SAMPLES;
      await seeked;
      ctx.drawImage(video, 0, 0, width, height);
      frames.push(ctx.getImageData(0, 0, width, height).data);
      $("status").textContent = `Reading frames ${i + 1}/${SAMPLES}...`;
    }
    return { frames, width, height };
  } finally {
    URL.revokeObjectURL(url);
  }
}

// Same idea as np.median(frames, axis=0) in empty_scene.py
async function median(frames, width, height) {
  const out = new ImageData(width, height);
  const values = new Uint8Array(frames.length);
  const mid = frames.length >> 1;
  for (let y = 0; y < height; y++) {
    for (let i = y * width * 4, end = i + width * 4; i < end; i++) {
      if (i % 4 === 3) { out.data[i] = 255; continue; }
      for (let f = 0; f < frames.length; f++) values[f] = frames[f][i];
      values.sort();
      out.data[i] = (values[mid - 1] + values[mid]) >> 1;
    }
    if (y % 40 === 0) {
      $("status").textContent = `Removing people... ${Math.round((y / height) * 100)}%`;
      await new Promise((r) => setTimeout(r));
    }
  }
  return out;
}

$("run").onclick = async () => {
  const file = $("file").files[0];
  if (!file) return ($("status").textContent = "Choose a video first.");
  $("run").disabled = $("file").disabled = true;
  $("result").hidden = true;
  try {
    const { frames, width, height } = await readFrames(file);
    const image = await median(frames, width, height);
    const canvas = $("canvas");
    Object.assign(canvas, { width, height });
    canvas.getContext("2d").putImageData(image, 0, 0);
    $("download").href = canvas.toDataURL("image/png");
    $("result").hidden = false;
    $("status").textContent = "Done!";
  } catch (e) {
    $("status").textContent = e.message;
  } finally {
    $("run").disabled = $("file").disabled = false;
  }
};
