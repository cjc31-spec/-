#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
AIニュース解説動画用 BGM 自動生成スクリプト。

外部音源を使わず numpy で波形を合成し、44.1kHz / 16bit の WAV を書き出してから
ffmpeg で mp3 化して assets/bgm.mp3 に保存する。

スタイル: ミニマルなテック/ニュース系。BPM 120、4つ打ちキック + ハイハット +
短いベースパルス + 薄いシンセパッド (Am系コードのループ)。

構成にメリハリ (動画のスライド進行に合わせる):
  - 表紙       (0.0 - 3.0s)  : パッドのみ
  - 本編       (3.0 - 20.5s) : キック開始 + ハイハット + ベース + パッド
  - CTA        (20.5 - 23.0s): ハイハットを倍速にして緊張感
  - 締め       (23.0 - 25.5s): フルキット維持
  - エンドカード(25.5 - 28.0s): 要素を減らして終息
  - テール     (28.0 - 30.0s): 余韻 (全体フェードアウト)

キックはビートグリッド (0.5秒=1拍) 上に置かれ、各スライドの開始フレームも
ビートグリッド上 (15フレームの倍数) に揃えてあるため、キックとスライド切り替わりが
概ね揃う。

完了条件: 書き出し前にピークを -3dB 以下に正規化し、クリッピングを防ぐ。
"""

import os
import subprocess
import wave

import numpy as np

# ---------------------------------------------------------------------------
# 基本パラメータ
# ---------------------------------------------------------------------------
SR = 44100            # サンプルレート
BPM = 120             # テンポ
BEAT = 60.0 / BPM     # 1拍の秒数 = 0.5s
BAR = BEAT * 4        # 1小節 = 2.0s

VIDEO_SEC = 28.0      # 動画尺 (840フレーム / 30fps)
TOTAL_SEC = 30.0      # BGM尺 = 動画尺 + 2秒

# セクション境界 (秒) — 動画のスライド開始タイミングと一致
SEC_PAD_ONLY_END = 3.0    # 表紙: パッドのみ
SEC_BODY_END = 20.5       # 本編フルキット終わり (= CTA開始)
SEC_CTA_END = 23.0        # CTA (倍速ハイハット) 終わり
SEC_OUTRO_END = 25.5      # 締め終わり (= エンドカード開始)
SEC_ENDCARD_END = 28.0    # エンドカード終わり

PEAK_DBFS = -3.0          # 正規化ピーク

ASSET_DIR = os.path.join(os.path.dirname(__file__), "..", "assets")
WAV_PATH = os.path.join(ASSET_DIR, "bgm.wav")
MP3_PATH = os.path.join(ASSET_DIR, "bgm.mp3")

rng = np.random.default_rng(20260611)


# ---------------------------------------------------------------------------
# 音源 (ワンショット) 合成
# ---------------------------------------------------------------------------
def _t(dur):
    return np.linspace(0, dur, int(SR * dur), endpoint=False)


def make_kick(dur=0.40):
    """4つ打ち用キック: ピッチが落ちるサイン + 短いクリック。"""
    t = _t(dur)
    # 120Hz 付近から 45Hz へスイープ
    freq = 110.0 * np.exp(-t * 32.0) + 45.0
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = np.exp(-t * 7.5)
    body = np.sin(phase) * env
    click = (rng.random(len(t)) * 2 - 1) * np.exp(-t * 220.0)
    return (body + 0.18 * click).astype(np.float64)


def make_hat(dur=0.07):
    """ハイハット: ハイパス気味のノイズバースト。"""
    t = _t(dur)
    noise = rng.random(len(t)) * 2 - 1
    # 簡易ハイパス (差分) で高域を強調
    hp = np.diff(noise, prepend=0.0)
    env = np.exp(-t * 70.0)
    return (hp * env).astype(np.float64)


def make_bass(freq, dur=0.45):
    """短いベースパルス: サイン + 軽い倍音、プラックエンベロープ。"""
    t = _t(dur)
    attack = 1.0 - np.exp(-t * 240.0)
    decay = np.exp(-t * 5.5)
    env = attack * decay
    wave_d = np.sin(2 * np.pi * freq * t) + 0.25 * np.sin(2 * np.pi * 2 * freq * t)
    return (wave_d * env).astype(np.float64)


def make_pad(freqs, dur):
    """薄いシンセパッド: コード構成音を重ね、緩やかなアタック/リリース。"""
    t = _t(dur)
    n = len(t)
    out = np.zeros(n, dtype=np.float64)
    for f in freqs:
        # わずかなデチューンで厚みを出す
        wave_d = (
            np.sin(2 * np.pi * f * t)
            + 0.5 * np.sin(2 * np.pi * f * 1.003 * t)
            + 0.3 * np.sin(2 * np.pi * f * 2.0 * t)
        )
        out += wave_d
    out /= len(freqs) * 1.8
    # 小節境界のクリックを避ける緩やかな窓 (アタック/リリース)
    attack = np.clip(t / 0.35, 0, 1)
    rel = np.clip((dur - t) / 0.5, 0, 1)
    env = attack * rel
    return out * env


# ---------------------------------------------------------------------------
# コード進行 (Aマイナー系): Am - F - C - G を1小節ずつループ
# ---------------------------------------------------------------------------
def note(name):
    """音名 -> 周波数 (A4=440)。"""
    names = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
    pitch = name[:-1]
    octave = int(name[-1])
    semitone = names.index(pitch) + (octave - 4) * 12 - 9  # A4基準
    return 440.0 * (2 ** (semitone / 12.0))


PAD_CHORDS = [
    ["A3", "C4", "E4"],   # Am
    ["F3", "A3", "C4"],   # F
    ["C3", "E3", "G3"],   # C
    ["G3", "B3", "D4"],   # G
]
# ベースは各小節のルート音
BASS_ROOTS = ["A1", "F1", "C2", "G1"]


# ---------------------------------------------------------------------------
# ミックスダウン
# ---------------------------------------------------------------------------
def place(buf, sample, start_sec, gain=1.0):
    """buf の start_sec 位置に sample を加算する。"""
    start = int(start_sec * SR)
    end = start + len(sample)
    if start >= len(buf):
        return
    if end > len(buf):
        sample = sample[: len(buf) - start]
        end = len(buf)
    buf[start:end] += sample * gain


def build():
    n_total = int(TOTAL_SEC * SR)
    pad_buf = np.zeros(n_total, dtype=np.float64)
    kick_buf = np.zeros(n_total, dtype=np.float64)
    hat_buf = np.zeros(n_total, dtype=np.float64)
    bass_buf = np.zeros(n_total, dtype=np.float64)

    # --- パッド: 全編に薄く敷く (表紙はこれのみ) ---
    bar = 0
    t = 0.0
    while t < TOTAL_SEC:
        chord = PAD_CHORDS[bar % len(PAD_CHORDS)]
        freqs = [note(x) for x in chord]
        seg = make_pad(freqs, BAR)
        place(pad_buf, seg, t, gain=1.0)
        t += BAR
        bar += 1

    # --- キック: 本編〜締めの4つ打ち (毎拍) ---
    kick = make_kick()
    t = SEC_PAD_ONLY_END
    while t < SEC_OUTRO_END:
        place(kick_buf, kick, t, gain=1.0)
        t += BEAT

    # --- ベース: 各拍にルート音パルス (本編〜締め) ---
    t = SEC_PAD_ONLY_END
    beat_idx = 0
    while t < SEC_OUTRO_END:
        bar_idx = int((t - SEC_PAD_ONLY_END) / BAR)
        root = BASS_ROOTS[bar_idx % len(BASS_ROOTS)]
        # 1拍目と3拍目を強く
        g = 1.0 if beat_idx % 2 == 0 else 0.6
        place(bass_buf, make_bass(note(root)), t, gain=g)
        t += BEAT
        beat_idx += 1

    # --- ハイハット ---
    hat = make_hat()
    # 本編: 8分 (オフビート中心)
    t = SEC_PAD_ONLY_END
    i = 0
    while t < SEC_BODY_END:
        g = 0.5 if i % 2 == 0 else 0.8  # 裏拍を強調
        place(hat_buf, hat, t, gain=g)
        t += BEAT / 2
        i += 1
    # CTA: 16分 (倍速) で緊張感
    t = SEC_BODY_END
    i = 0
    while t < SEC_CTA_END:
        g = 0.9 if i % 4 == 0 else 0.6
        place(hat_buf, hat, t, gain=g)
        t += BEAT / 4
        i += 1
    # 締め: 8分に戻す
    t = SEC_CTA_END
    i = 0
    while t < SEC_OUTRO_END:
        g = 0.5 if i % 2 == 0 else 0.8
        place(hat_buf, hat, t, gain=g)
        t += BEAT / 2
        i += 1

    # --- エンドカード: 要素を減らす (パッド + 1拍目キックのみ) ---
    t = SEC_OUTRO_END
    while t < SEC_ENDCARD_END:
        if int(round((t - SEC_OUTRO_END) / BEAT)) % 4 == 0:
            place(kick_buf, kick, t, gain=0.8)
        t += BEAT

    # ミックス (各要素のバランス)
    mix = (
        0.30 * pad_buf
        + 0.95 * kick_buf
        + 0.18 * hat_buf
        + 0.45 * bass_buf
    )

    # --- 全体エンベロープ: 冒頭1秒フェードイン / ラスト2秒フェードアウト ---
    env = np.ones(n_total)
    fade_in = int(1.0 * SR)
    fade_out = int(2.0 * SR)
    env[:fade_in] = np.linspace(0, 1, fade_in)
    env[-fade_out:] = np.linspace(1, 0, fade_out)
    mix *= env

    # --- 正規化: ピークを -3dB 以下に (クリッピング防止) ---
    peak = np.max(np.abs(mix))
    target = 10 ** (PEAK_DBFS / 20.0)  # -3dB ≒ 0.708
    if peak > 0:
        mix *= target / peak

    return mix


def write_wav(samples):
    os.makedirs(ASSET_DIR, exist_ok=True)
    pcm = np.clip(samples, -1.0, 1.0)
    pcm16 = (pcm * 32767.0).astype(np.int16)
    with wave.open(WAV_PATH, "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm16.tobytes())
    print(f"WAV書き出し: {WAV_PATH} ({len(samples) / SR:.2f}s)")


def to_mp3():
    cmd = [
        "ffmpeg", "-y", "-i", WAV_PATH,
        "-codec:a", "libmp3lame", "-b:a", "192k",
        MP3_PATH,
    ]
    subprocess.run(cmd, check=True, capture_output=True)
    print(f"MP3書き出し: {MP3_PATH}")


def main():
    samples = build()
    peak_db = 20 * np.log10(np.max(np.abs(samples)) + 1e-12)
    print(f"ピーク: {peak_db:.2f} dBFS (目標 {PEAK_DBFS} dB以下)")
    assert peak_db <= PEAK_DBFS + 0.01, "正規化に失敗 (ピークが目標を超過)"
    write_wav(samples)
    to_mp3()
    print("BGM生成完了。")


if __name__ == "__main__":
    main()
