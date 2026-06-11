# AIニュース解説動画 自動生成 (Remotion + 自動生成BGM)

スライド10枚のニュース解説動画 (1920×1080 / 30fps / 約28秒) を Remotion で組み立て、
BGM も外部音源を使わず numpy で波形合成して自動生成するプロジェクト。

`src/data.ts` を差し替えるだけで、全文言・全数値を変えて別ニュースの動画を量産できる。

## 必要環境

- Node.js 18+ / npm
- Python 3 + numpy (`pip install numpy`) … BGM生成に使用
- ffmpeg … WAV→mp3 変換に使用

## セットアップ

```bash
npm install
```

## BGMの生成

```bash
npm run bgm        # python3 scripts/generate_bgm.py
```

`scripts/generate_bgm.py` が 44.1kHz/16bit の WAV を合成 →
ffmpeg で `assets/bgm.mp3` に変換する。
書き出し前にピークを **-3dB に正規化**しているのでクリッピングしない。

- BPM120 / 4つ打ちキック + ハイハット + ベースパルス + 薄いシンセパッド(Am系)
- 表紙はパッドのみ → 本編でキック開始 → CTAでハイハット倍速 → エンドカードで要素を減らして終息
- 尺は動画(28秒)+2秒 = 30秒。冒頭1秒フェードイン / ラスト2秒フェードアウト
- スライド尺をビートグリッド(1拍=15フレーム)に揃えてあり、キックとスライド切替が概ね揃う

## 動画の書き出し

```bash
npm run render     # remotion render News out/news.mp4
```

`out/news.mp4` が生成される (BGM入り)。

BGM生成から書き出しまで一括で行う場合:

```bash
npm run build      # npm run bgm && npm run render
```

## プレビュー (Remotion Studio)

```bash
npm run dev
```

## 構成

```
src/
  index.ts          registerRoot
  Root.tsx          Composition 定義 (News / 840フレーム / 30fps / 1920x1080)
  News.tsx          全スライドの組み立て + クロスフェード + <Audio> BGM
  data.ts           ★ニュース内容(全文言・全数値・各スライド尺)を集約
  theme.ts          デザインシステム(色・フォント・余白)
  fonts.ts          Noto Sans JP のローカル読み込み
  components/
    Frame.tsx       全スライド共通の固定フレーム(トンボ/ブランド/ページ番号など)
    Reveal.tsx      フェードイン + spring 上方向スライドの共通アニメ
  slides/           各スライドのコンポーネント
scripts/
  generate_bgm.py   BGM自動生成
assets/
  bgm.mp3           自動生成BGM (npm run bgm で再生成)
  fonts/            Noto Sans JP (OFL / 同梱) ※staticFile の参照先
```

## 別ニュースへの差し替え方

`src/data.ts` の以下を編集するだけ:

- `META` … 共通フレームの文言(ブランド名・日付・ページ総数など)
- `BENCH_CARDS` / `BENCH_CAPTION` … ベンチマークカードの数値・ラベル
- `SLIDES` … 各スライドの見出し・本文・尺(`durationInFrames`)

数値は `value`(表示数値) と `bar`(0〜1のバー長さ。単位が異なるカード間で
見た目を揃えるための正規化値)に分かれている。尺を変えた場合は BGM の
セクション境界 (`scripts/generate_bgm.py` 上部の `SEC_*`) も合わせると、
キックとスライド切替の同期が保てる。

## フォントについて

日本語表示に Noto Sans JP (可変フォント) を `assets/fonts/` に同梱している
(SIL Open Font License 1.1 / `assets/fonts/OFL.txt`)。
レンダリング時に外部ネットワークへ依存しないようにするため。
