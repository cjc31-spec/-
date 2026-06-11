import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, FONT_FAMILY, LABEL_STYLE } from "../theme";
import { Frame } from "../components/Frame";
import { Reveal } from "../components/Reveal";

/**
 * 価格スライド。
 * ゴースト数字 + 英字ラベル + 見出し + 3カラム特大数値 + 結論1行。
 */
export const Pricing: React.FC<{
  pageNumber: number;
  ghost: string;
  label: string;
  headingPlain: string;
  headingAccent: string;
  columns: { value: string; label: string; note: string; accent?: boolean }[];
  conclusion: string;
}> = ({
  pageNumber,
  ghost,
  label,
  headingPlain,
  headingAccent,
  columns,
  conclusion,
}) => {
  return (
    <AbsoluteFill
      style={{ background: COLORS.offWhite, fontFamily: FONT_FAMILY }}
    >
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
          padding: "160px 170px 140px",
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
          </div>
        </Reveal>

        {/* 3カラム */}
        <Reveal delay={14} style={{ flex: 1, marginTop: 50 }}>
          <div style={{ display: "flex", gap: 0, height: "100%" }}>
            {columns.map((c, i) => (
              <div
                key={c.label}
                style={{
                  flex: 1,
                  padding: "0 48px",
                  borderLeft:
                    i === 0 ? "none" : `1px solid ${COLORS.rule}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{ ...LABEL_STYLE, fontSize: 14, color: COLORS.sub }}
                >
                  {c.label}
                </span>
                <div
                  style={{
                    fontSize: 130,
                    fontWeight: 900,
                    lineHeight: 1,
                    color: c.accent ? COLORS.accent : COLORS.text,
                    margin: "14px 0 16px",
                  }}
                >
                  {c.value}
                </div>
                <span
                  style={{ fontSize: 24, fontWeight: 600, color: COLORS.sub }}
                >
                  {c.note}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={24} style={{ marginTop: 10 }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: COLORS.text }}>
            <span style={{ color: COLORS.accent, marginRight: 10 }}>—</span>
            {conclusion}
          </div>
        </Reveal>
      </div>

      <Frame pageNumber={pageNumber} />
    </AbsoluteFill>
  );
};
