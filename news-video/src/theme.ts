/**
 * デザインシステム (厳守)。色・フォント・余白などをここに集約する。
 * data.ts と合わせてここを触ればトーンを一括変更できる。
 */
export const COLORS = {
  offWhite: "#FAF9F5", // 背景: オフホワイト
  accent: "#D97757", // アクセントオレンジ (Claudeブランド)
  accentDark: "#C2410C", // 濃いオレンジ (濃淡用)
  text: "#262624", // ダークブラウン寄りの黒
  sub: "#9B9B95", // 補足グレー
  rule: "#E0DFD8", // 1pxグレー罫線
  // オレンジベタスライド上での反転色 (白基調)
  invWhite: "#FFFFFF",
  invSub: "rgba(255,255,255,0.72)",
  invRule: "rgba(255,255,255,0.35)",
} as const;

export const FONT_FAMILY = "'Noto Sans JP', sans-serif";

// 英字ラベル共通: 大文字 + letter-spacing 0.3em
export const LABEL_STYLE: React.CSSProperties = {
  fontFamily: FONT_FAMILY,
  textTransform: "uppercase",
  letterSpacing: "0.3em",
  fontWeight: 700,
};

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

// スライド間クロスフェードのフレーム数 (8〜10)
export const CROSSFADE = 9;
