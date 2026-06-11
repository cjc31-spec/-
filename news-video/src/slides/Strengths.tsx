import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, FONT_FAMILY, LABEL_STYLE } from "../theme";
import { Frame } from "../components/Frame";
import { Reveal } from "../components/Reveal";

/**
 * セクション扉 + 要点。
 * 背景に特大ゴースト数字、英字ラベル、見出し、要点4つを2列の番号リストで。
 */
export const Strengths: React.FC<{
  pageNumber: number;
  ghost: string;
  label: string;
  headingPlain: string;
  headingAccent: string;
  headingTail: string;
  points: { no: string; text: string }[];
}> = ({
  pageNumber,
  ghost,
  label,
  headingPlain,
  headingAccent,
  headingTail,
  points,
}) => {
  return (
    <AbsoluteFill
      style={{ background: COLORS.offWhite, fontFamily: FONT_FAMILY }}
    >
      {/* 特大ゴースト数字 */}
      <div
        style={{
          position: "absolute",
          right: 120,
          top: -120,
          fontSize: 920,
          fontWeight: 900,
          color: COLORS.accent,
          opacity: 0.06,
          lineHeight: 1,
          userSelect: "none",
        }}
      >
        {ghost}
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "180px 170px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Reveal delay={2}>
          <span style={{ ...LABEL_STYLE, fontSize: 18, color: COLORS.accent }}>
            {label}
          </span>
        </Reveal>
        <Reveal delay={6} style={{ marginTop: 12 }}>
          <div style={{ fontSize: 84, fontWeight: 900, color: COLORS.text }}>
            {headingPlain}
            <span style={{ color: COLORS.accent }}>{headingAccent}</span>
            {headingTail}
          </div>
        </Reveal>

        {/* 要点 2列 */}
        <Reveal delay={14} style={{ marginTop: 56 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              columnGap: 90,
              rowGap: 34,
              maxWidth: 1280,
            }}
          >
            {points.map((p) => (
              <div
                key={p.no}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 22,
                  borderBottom: `1px solid ${COLORS.rule}`,
                  paddingBottom: 18,
                }}
              >
                <span
                  style={{
                    ...LABEL_STYLE,
                    fontSize: 26,
                    fontWeight: 800,
                    color: COLORS.accent,
                  }}
                >
                  {p.no}
                </span>
                <span
                  style={{ fontSize: 36, fontWeight: 700, color: COLORS.text }}
                >
                  {p.text}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Frame pageNumber={pageNumber} />
    </AbsoluteFill>
  );
};
