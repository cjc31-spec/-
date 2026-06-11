import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, FONT_FAMILY, LABEL_STYLE } from "../theme";
import { META } from "../data";

/**
 * 全スライド共通の固定フレーム。
 * 左上ブランド / 右上クレジット / 四隅トンボ / 右端縦書き英字 /
 * 左下タグライン / 右下ページ番号。
 * オレンジベタスライドでは invert=true で全て白文字に反転する。
 */

const MARGIN = 60;

const TrimMark: React.FC<{
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  color: string;
}> = ({ top, bottom, left, right, color }) => {
  const size = 22;
  const thickness = 1.5;
  return (
    <div
      style={{
        position: "absolute",
        top,
        bottom,
        left,
        right,
        width: size,
        height: size,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: size / 2 - thickness / 2,
          left: 0,
          width: size,
          height: thickness,
          background: color,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: size / 2 - thickness / 2,
          top: 0,
          height: size,
          width: thickness,
          background: color,
        }}
      />
    </div>
  );
};

export const Frame: React.FC<{ invert?: boolean; pageNumber: number }> = ({
  invert = false,
  pageNumber,
}) => {
  const ink = invert ? COLORS.invWhite : COLORS.text;
  const sub = invert ? COLORS.invSub : COLORS.sub;
  const mark = invert ? COLORS.invWhite : COLORS.sub;

  const labelBase: React.CSSProperties = {
    ...LABEL_STYLE,
    fontSize: 15,
    color: ink,
  };

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY, pointerEvents: "none" }}>
      {/* 四隅トンボ */}
      <TrimMark top={MARGIN} left={MARGIN} color={mark} />
      <TrimMark top={MARGIN} right={MARGIN} color={mark} />
      <TrimMark bottom={MARGIN} left={MARGIN} color={mark} />
      <TrimMark bottom={MARGIN} right={MARGIN} color={mark} />

      {/* 左上: ブランド */}
      <div
        style={{
          position: "absolute",
          top: MARGIN - 4,
          left: MARGIN + 44,
          ...labelBase,
        }}
      >
        {META.brandLeft}
      </div>

      {/* 右上: クレジット (グレー) */}
      <div
        style={{
          position: "absolute",
          top: MARGIN - 4,
          right: MARGIN + 44,
          ...LABEL_STYLE,
          fontSize: 13,
          fontWeight: 600,
          color: sub,
        }}
      >
        {META.brandRight}
      </div>

      {/* 右端: 縦書き英字 */}
      <div
        style={{
          position: "absolute",
          right: MARGIN - 6,
          top: "50%",
          transform: "translateY(-50%)",
          writingMode: "vertical-rl",
          ...LABEL_STYLE,
          fontSize: 13,
          fontWeight: 600,
          color: sub,
        }}
      >
        {META.verticalRight}
      </div>

      {/* 左下: タグライン */}
      <div
        style={{
          position: "absolute",
          bottom: MARGIN - 4,
          left: MARGIN + 44,
          ...LABEL_STYLE,
          fontSize: 13,
          fontWeight: 700,
          color: ink,
        }}
      >
        {META.tagline}
      </div>

      {/* 右下: ページ番号 */}
      <div
        style={{
          position: "absolute",
          bottom: MARGIN - 8,
          right: MARGIN + 44,
          ...LABEL_STYLE,
          fontSize: 15,
          fontWeight: 700,
          color: ink,
        }}
      >
        {String(pageNumber).padStart(2, "0")}
        <span style={{ color: sub }}> / {String(META.totalPages)}</span>
      </div>
    </AbsoluteFill>
  );
};
