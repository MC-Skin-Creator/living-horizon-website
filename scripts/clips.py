#!/usr/bin/env python3
"""
Turns the mod's presentation clips and stills into the files the site and other platforms use.

Usage: python3 scripts/clips.py <folder> [clip...]

<folder> holds the masters, at any depth (the archives unzipped as they are):

- `<clip>.mp4`, 1920x1080, and `<clip>.jpg`, its best moment without any text on it;
- `<clip>.gif`, when there is already one: it is kept as it is;
- `versus-<scene>-without.jpg` and `versus-<scene>-with.jpg`, the two sides of the
  before / after slider.

It writes, in `public/media/`:

- `<clip>.mp4`: 1280x720, 30 frames a second, no sound, 3 MB at most. What the site plays.
- `<clip>.gif`: 5 MB at most, for the pages that only take pictures (CurseForge, a README).
- `<clip>-animated.avif`, 4 MB at most, for the clips of `ANIMATED` only: a picture too, but
  1280x720 at 15 frames a second, as sharp as the MP4. CurseForge drops the videos of a
  description.
- `<clip>-start.webp`: the first frame, shown until the clip plays, so it starts unnoticed.
- `<clip>.webp`: the still, for visitors who asked for less motion.
- `<clip>-thumb.webp`: the still again, small, for the row under the features' clip.

and the slider's pictures, `public/img/compare/<scene>-before.webp` and `-after.webp`. The
`versus-*` clips only get their MP4 and their GIF: the site shows the slider instead.

With clip names after the folder, only those are made. Needs ffmpeg (with SVT-AV1) and gifsicle.
"""

import os
import shutil
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MEDIA = ROOT / "public/media"
COMPARE = ROOT / "public/img/compare"

MP4_MAX = 3_000_000
# x264 quality, the best first: only a camera moving over a whole meadow needs the last ones.
MP4_CRF = [26, 28, 30, 32, 34]

GIF_MAX = 5_000_000
# Width, frames a second and loss (gifsicle's) of a GIF, the best first: the first one under
# GIF_MAX is kept.
GIF_SIZES = [
    (800, 20, 80),
    (800, 15, 80),
    (640, 15, 80),
    (640, 12, 80),
    (560, 12, 80),
    (480, 12, 80),
    (480, 10, 80),
    (480, 10, 160),
    (400, 10, 160),
]

# The clips shown on the mod's CurseForge page.
ANIMATED = {
    "wild-horses-spyglass",
    "village-1500-blocks",
    "distant-players",
    "offline-players",
    "birds",
    "works-with",
}
ANIMATED_MAX = 4_000_000
# AV1 quality, the best first.
ANIMATED_CRF = [26, 29, 32, 36]


def ffmpeg(*args):
    # SVT-AV1 has a log of its own: errors only.
    subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, args)], check=True,
                   env={**os.environ, "SVT_LOG": "1"})


def webp(source, out, width, quality=80):
    ffmpeg("-i", source, "-frames:v", 1, "-vf", f"scale={width}:-2:flags=lanczos",
           "-c:v", "libwebp", "-quality", quality, "-compression_level", 6, out)


def mp4(source, out):
    for crf in MP4_CRF:
        ffmpeg("-i", source, "-an", "-vf", "fps=30,scale=1280:-2:flags=lanczos",
               "-c:v", "libx264", "-preset", "veryslow", "-crf", crf, "-pix_fmt", "yuv420p",
               "-map_metadata", -1, "-movflags", "+faststart", out)
        if out.stat().st_size <= MP4_MAX:
            return f"crf {crf}"
    sys.exit(f"{out.name}: over {MP4_MAX} bytes even at the lowest quality; shorten the clip")


def gif(source, out):
    # Bytes per pixel shown, from the last size tried: a size that has no chance is skipped.
    weight = 0
    with tempfile.TemporaryDirectory() as tmp:
        raw = Path(tmp) / "raw.gif"
        for width, fps, loss in GIF_SIZES:
            if weight * width * width * fps > GIF_MAX * 1.3:
                continue
            ffmpeg("-i", source, "-vf",
                   f"fps={fps},scale={width}:-2:flags=lanczos,split[a][b];"
                   "[a]palettegen=stats_mode=diff[p];"
                   "[b][p]paletteuse=dither=none:diff_mode=rectangle", raw)
            subprocess.run(["gifsicle", "-O3", f"--lossy={loss}", raw, "-o", out],
                           check=True, stderr=subprocess.DEVNULL)
            size = out.stat().st_size
            if size <= GIF_MAX:
                return f"{width} px, {fps} fps"
            weight = size / (width * width * fps)
    sys.exit(f"{out.name}: over {GIF_MAX} bytes even at the smallest size; shorten the clip")


def animated(source, out):
    for crf in ANIMATED_CRF:
        ffmpeg("-i", source, "-an", "-vf", "fps=15,scale=1280:-2:flags=lanczos,format=yuv420p",
               "-c:v", "libsvtav1", "-preset", 6, "-crf", crf, "-svtav1-params", "tune=0",
               "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
               "-color_range", "tv", "-loop", 0, "-f", "avif", out)
        if out.stat().st_size <= ANIMATED_MAX:
            return f"crf {crf}"
    sys.exit(f"{out.name}: over {ANIMATED_MAX} bytes even at the lowest quality; shorten the clip")


def clip(source, masters):
    name = source.stem
    quality = mp4(source, MEDIA / f"{name}.mp4")
    made = masters.get(f"{name}.gif")
    size = "as given"
    if made:
        shutil.copyfile(made, MEDIA / f"{name}.gif")
    else:
        size = gif(source, MEDIA / f"{name}.gif")
    if name in ANIMATED:
        animated(source, MEDIA / f"{name}-animated.avif")
    if not name.startswith("versus-"):
        still = masters[f"{name}.jpg"]
        webp(source, MEDIA / f"{name}-start.webp", 1280)
        webp(still, MEDIA / f"{name}.webp", 1280)
        webp(still, MEDIA / f"{name}-thumb.webp", 320, 75)
    print(f"{name}: mp4 {(MEDIA / f'{name}.mp4').stat().st_size / 1e6:.1f} MB ({quality}), "
          f"gif {(MEDIA / f'{name}.gif').stat().st_size / 1e6:.1f} MB ({size})", flush=True)


def side(source):
    scene, which = source.stem.removeprefix("versus-").rsplit("-", 1)
    out = COMPARE / f"{scene}-{'before' if which == 'without' else 'after'}.webp"
    webp(source, out, 1920)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    masters = {p.name: p for p in sorted(Path(sys.argv[1]).rglob("*")) if p.is_file()}
    only = sys.argv[2:]
    wanted = lambda name: not only or name in only
    MEDIA.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(4) as pool:
        jobs = [pool.submit(side, p) for n, p in masters.items()
                if n.startswith("versus-") and n.endswith(("-with.jpg", "-without.jpg"))
                and wanted(p.stem.rsplit("-", 1)[0])]
        jobs += [pool.submit(clip, p, masters) for n, p in masters.items()
                 if n.endswith(".mp4") and wanted(p.stem)]
        for job in jobs:
            job.result()


if __name__ == "__main__":
    main()
