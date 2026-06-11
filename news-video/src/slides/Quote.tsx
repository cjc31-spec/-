import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, FONT_FAMILY } from "../theme";
import { Frame } from "../components/Frame";
import { Reveal } from "../components/Reveal";

/** 引用スライド: 白背景中央に大きな引用符 + 決め台詞。 */
export const Quote: React.FC<{
  pageNumber: number;
  pre: string;
  accent: string;
  post: string;
}> = ({ pageNumber, pre, accent, post }) => {
  return (
    <AbsoluteFill
      style={{
        background: COLORS.offWhite,
        fontFamily: FONT_FAMILY,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ position: "relative", width: 1480, textAlign: "center" }}>
        <Reveal delay={2}>
          <div
            style={{
              fontSize: 220,
              lineHeight: 0.7,
              fontWeight: 900,
              color: COLORS.accent,
              fontFamily: "Georgia, serif",
              marginBottom: 10,
            }}
          >
            “
          </div>
        </Reveal>
        <Reveal delay={10}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              color: COLORS.text,
              lineHeight: 1.4,
              letterSpacing: "0.01em",
            }}
          >
            {pre}
            <span style={{ color: COLORS.accent }}>{accent}</span>
            {post}
          </div>
        </Reveal>
      </div>

      <Frame pageNumber={pageNumber} />
    </AbsoluteFill>
  );
};
