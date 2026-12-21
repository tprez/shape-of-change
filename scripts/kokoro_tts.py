"""Kokoro worker for scripts/voiceover.mjs (--engine=kokoro). Runs locally, free, no API key.

Reads one JSON job per line on stdin: {"key": ..., "text": ..., "out": "<path>.mp3"}
Writes one JSON result per line on stdout: {"key": ..., "sec": <duration>} or {"key": ..., "error": ...}

Setup (once, from the project folder):
  python -m venv .venv
  .venv\\Scripts\\python -m pip install kokoro-onnx soundfile
  model files in .kokoro\\ : kokoro-v1.0.onnx and voices-v1.0.bin
    (https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0)
  ffmpeg on PATH (used to encode MP3)
"""
import json
import os
import subprocess
import sys

import numpy as np
from kokoro_onnx import Kokoro

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_DIR = os.path.join(ROOT, '.kokoro')
VOICE = os.environ.get('KOKORO_VOICE', 'am_michael')
SPEED = float(os.environ.get('KOKORO_SPEED', '1.0'))
LANG = 'en-gb' if VOICE.startswith('b') else 'en-us'

kokoro = Kokoro(os.path.join(MODEL_DIR, 'kokoro-v1.0.onnx'), os.path.join(MODEL_DIR, 'voices-v1.0.bin'))
print(json.dumps({'ready': True}), flush=True)


def encode_mp3(samples, sr, out):
    pcm = (np.clip(samples, -1, 1) * 32767).astype('<i2').tobytes()
    subprocess.run(
        ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', 'pipe:0',
         '-codec:a', 'libmp3lame', '-b:a', '64k', out],
        input=pcm, check=True)


for line in sys.stdin:
    line = line.strip()
    if not line:
        continue
    job = json.loads(line)
    try:
        samples, sr = kokoro.create(job['text'], voice=VOICE, speed=SPEED, lang=LANG)
        # a short tail of silence so the end of a sentence is never clipped
        samples = np.concatenate([samples, np.zeros(int(sr * 0.15), dtype=samples.dtype)])
        encode_mp3(samples, sr, job['out'])
        print(json.dumps({'key': job['key'], 'sec': round(len(samples) / sr, 2)}), flush=True)
    except Exception as e:  # report and keep going
        print(json.dumps({'key': job['key'], 'error': str(e)[:300]}), flush=True)
