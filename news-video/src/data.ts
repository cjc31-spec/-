/**
 * ニュース内容の全文言・全数値・各スライド尺をこの1ファイルに集約する。
 * ここを差し替えるだけで別ニュースの動画を量産できる。
 *
 * 各スライドの durationInFrames はビートグリッド (1拍 = 15フレーム / BPM120) に
 * 揃えてあり、合計 840フレーム = 28秒 (BGMは +2秒の30秒)。キックとスライド
 * 切り替わりが概ね揃う。
 */

// --- 全スライド共通の固定フレーム文言 ---------------------------------------
export const META = {
  date: "2026.06.11",
  brandLeft: "AI-BOW ｜ AI NEWS",
  brandRight: "CLAUDE CODE — ANTHROPIC",
  verticalRight: "EXPLAINED IN 27 SECONDS",
  tagline: "THE FINAL CALL IS YOURS",
  totalPages: 10,
} as const;

// --- ベンチマークカード -----------------------------------------------------
export interface BenchRow {
  name: string; // 行ラベル (Claude Code / 手作業 など)
  value: number; // 数値 (カウントアップ対象)
  unit: string; // 単位 (分 / 種 / % など)
  bar: number; // バー長さ 0..1 (単位が異なるため見た目用に正規化済み)
  main?: boolean; // メインスコア行か
}

export interface BenchCard {
  label: string; // 英字ラベル (オレンジ)
  category: string; // 日本語カテゴリ
  metric: string; // 指標名 (小・グレー)
  rows: BenchRow[]; // 先頭がメインスコア行
  diff: string; // 最下部の差分 (オレンジ)
}

export const BENCH_CARDS: BenchCard[] = [
  {
    label: "CODING SPEED",
    category: "実装速度",
    metric: "社内検証",
    rows: [
      { name: "Claude Code", value: 10, unit: "分", bar: 0.18, main: true },
      { name: "手作業", value: 90, unit: "分", bar: 1.0 },
      { name: "他ツール", value: 35, unit: "分", bar: 0.42 },
    ],
    diff: "9倍速",
  },
  {
    label: "TASK RANGE",
    category: "対応業務",
    metric: "カテゴリ数",
    rows: [
      { name: "Claude Code", value: 12, unit: "種", bar: 1.0, main: true },
      { name: "手作業", value: 3, unit: "種", bar: 0.25 },
      { name: "他ツール", value: 6, unit: "種", bar: 0.5 },
    ],
    diff: "+6種",
  },
  {
    label: "LEARNING COST",
    category: "学習コスト",
    metric: "習得目安",
    rows: [
      { name: "Claude Code", value: 1, unit: "日", bar: 0.04, main: true },
      { name: "プログラミング学習", value: 6, unit: "ヶ月", bar: 1.0 },
      { name: "ノーコード", value: 2, unit: "週間", bar: 0.16 },
    ],
    diff: "-99%",
  },
  {
    label: "AUTOMATION",
    category: "自動化率",
    metric: "定型業務",
    rows: [
      { name: "Claude Code", value: 80, unit: "%", bar: 0.8, main: true },
      { name: "手作業", value: 0, unit: "%", bar: 0.0 },
      { name: "マクロ", value: 30, unit: "%", bar: 0.3 },
    ],
    diff: "+50pt",
  },
];

export const BENCH_CAPTION = "出典：社内検証(2026年6月／同一タスクで比較)";

// --- 各スライドのデータ -----------------------------------------------------
export type Slide =
  | {
      type: "cover";
      durationInFrames: number;
      date: string;
      lineSmall: string;
      lineBig: string;
      sub: string;
    }
  | {
      type: "benchmark";
      durationInFrames: number;
      headingPlain: string;
      headingAccent: string;
      conclusion: string;
      countUp: boolean; // 数値を小→確定値へカウントアップするか
    }
  | {
      type: "quote";
      durationInFrames: number;
      pre: string;
      accent: string;
      post: string;
    }
  | {
      type: "strengths";
      durationInFrames: number;
      ghost: string;
      label: string;
      headingPlain: string;
      headingAccent: string;
      headingTail: string;
      points: { no: string; text: string }[];
    }
  | {
      type: "pricing";
      durationInFrames: number;
      ghost: string;
      label: string;
      headingPlain: string;
      headingAccent: string;
      columns: {
        value: string;
        label: string;
        note: string;
        accent?: boolean;
      }[];
      conclusion: string;
    }
  | {
      type: "steps";
      durationInFrames: number;
      headingPlain: string;
      headingAccent: string;
      headingTail: string;
      steps: { no: string; title: string }[];
    }
  | {
      type: "cta";
      durationInFrames: number;
      label: string;
      lineBig: string;
    }
  | {
      type: "closing";
      durationInFrames: number;
      line: string;
    }
  | {
      type: "endcard";
      durationInFrames: number;
      date: string;
      lineSmall: string;
      lineBig: string;
      sub: string;
    };

export const SLIDES: Slide[] = [
  {
    type: "cover",
    durationInFrames: 90,
    date: "2026.06.11",
    lineSmall: "書かないでつくる時代へ",
    lineBig: "Claude Code",
    sub: "エンジニアじゃなくても、もう作れる",
  },
  {
    type: "benchmark",
    durationInFrames: 90,
    headingPlain: "数字で見る ",
    headingAccent: "導入インパクト",
    conclusion: "作業時間が桁で変わる",
    countUp: false,
  },
  {
    type: "benchmark",
    durationInFrames: 90,
    headingPlain: "数字で見る ",
    headingAccent: "導入インパクト",
    conclusion: "作業時間が桁で変わる",
    countUp: true,
  },
  {
    type: "quote",
    durationInFrames: 75,
    pre: "指示するだけで、",
    accent: "動くもの",
    post: "が返ってくる。",
  },
  {
    type: "strengths",
    durationInFrames: 90,
    ghost: "02",
    label: "STRENGTHS",
    headingPlain: "何が ",
    headingAccent: "すごい",
    headingTail: "のか",
    points: [
      { no: "01", text: "自然言語だけで開発" },
      { no: "02", text: "ファイル操作も自動" },
      { no: "03", text: "エラーも自己修正" },
      { no: "04", text: "スキルで定型業務を再現" },
    ],
  },
  {
    type: "pricing",
    durationInFrames: 90,
    ghost: "03",
    label: "PRICING & PLANS",
    headingPlain: "価格と ",
    headingAccent: "始め方",
    columns: [
      { value: "$20", label: "PRO / 月額", note: "まず試すなら" },
      { value: "$100", label: "MAX / 月額", note: "本気で使うなら" },
      { value: "5分", label: "SETUP / 導入時間", note: "アプリ版なら", accent: true },
    ],
    conclusion: "デスクトップアプリなら設定はほぼ不要",
  },
  {
    type: "steps",
    durationInFrames: 90,
    headingPlain: "始め方は ",
    headingAccent: "3",
    headingTail: "ステップ",
    steps: [
      { no: "01", title: "アプリを入れる" },
      { no: "02", title: "フォルダを開く" },
      { no: "03", title: "日本語で頼む" },
    ],
  },
  {
    type: "cta",
    durationInFrames: 75,
    label: "YOUR MOVE — TODAY",
    lineBig: "触らずに語るのは、もう終わり。",
  },
  {
    type: "closing",
    durationInFrames: 75,
    line: "次の月曜、あなたの業務がひとつ消える",
  },
  {
    type: "endcard",
    durationInFrames: 75,
    date: "2026.06.11",
    lineSmall: "書かないでつくる時代へ",
    lineBig: "Claude Code",
    sub: "エンジニアじゃなくても、もう作れる",
  },
];

// 合計フレーム数 (クロスフェードは TransitionSeries が内部で詰めない実装のため
// 各スライドの slot 合計がそのまま尺になる)。
export const TOTAL_FRAMES = SLIDES.reduce(
  (a, s) => a + s.durationInFrames,
  0,
);
