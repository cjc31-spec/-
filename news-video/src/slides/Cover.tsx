import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, FONT_FAMILY, LABEL_STYLE } from "../theme";
import { Frame } from "../components/Frame";
import { Reveal } from "../components/Reveal";

/**
 * 表紙 / エンドカード共通 (オレンジベタ)。
 * 上に日付小文字、中央に2行見出し (小 + 特大)、下に補足1行。
 */
export const Cover: React.FC<{
  pageNumber: number;
  date: string;
  lineSmall: string;
  lineBig: string;
  sub: string;
}> = ({ pageNumber, date, lineSmall, lineBig, sub }) => {
  return (
    <AbsoluteFill style={{ background: COLORS.accent, fontFamily: FONT_FAMILY }}>
      {/* 上: 日付 */}
      <Reveal
        delay={4}
        style={{
          position: "absolute",
          top: 180,
          width: "100%",
          textAlign: "center",
        }}
      >
        <span
          style={{ ...LABEL_STYLE, fontSize: 20, color: COLORS.invWhite }}
        >
          {date}
        </span>
      </Reveal>

      {/* 中央: 2行見出し */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <Reveal delay={8}>
          <div
            style={{
              fontSize: 46,
              fontWeight: 500,
              color: COLORS.invWhite,
              textAlign: "center",
              letterSpacing: "0.04em",
            }}
          >
            {lineSmall}
          </div>
        </Reveal>
        <Reveal delay={16}>
          <div
            style={{
              fontSize: 172,
              fontWeight: 900,
              color: COLORS.invWhite,
              textAlign: "center",
              lineHeight: 1.0,
              marginTop: 14,
              letterSpacing: "-0.01em",
            }}
          >
            {lineBig}
          </div>
        </Reveal>
      </AbsoluteFill>

      {/* 下: 補足 */}
      <Reveal
        delay={24}
        style={{
          position: "absolute",
          bottom: 200,
          width: "100%",
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontSize: 28,
            fontWeight: 400,
            color: COLORS.invWhite,
            letterSpacing: "0.06em",
          }}
        >
          {sub}
        </span>
      </Reveal>

      <Frame invert pageNumber={pageNumber} />
    </AbsoluteFill>
  );
};
