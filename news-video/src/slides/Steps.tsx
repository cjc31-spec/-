import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, FONT_FAMILY, LABEL_STYLE } from "../theme";
import { Frame } from "../components/Frame";
import { Reveal } from "../components/Reveal";

/** 手順スライド: 見出し + 3カラムの番号付きステップ。 */
export const Steps: React.FC<{
  pageNumber: number;
  headingPlain: string;
  headingAccent: string;
  headingTail: string;
  steps: { no: string; title: string }[];
}> = ({ pageNumber, headingPlain, headingAccent, headingTail, steps }) => {
  return (
    <AbsoluteFill
      style={{ background: COLORS.offWhite, fontFamily: FONT_FAMILY }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "170px 170px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Reveal delay={2}>
          <div style={{ fontSize: 84, fontWeight: 900, color: COLORS.text }}>
            {headingPlain}
            <span style={{ color: COLORS.accent }}>{headingAccent}</span>
            {headingTail}
          </div>
        </Reveal>

        <Reveal delay={12} style={{ flex: 1, marginTop: 70 }}>
          <div style={{ display: "flex", gap: 40, height: "100%" }}>
            {steps.map((s, i) => (
              <div
                key={s.no}
                style={{
                  flex: 1,
                  borderTop: `2px solid ${COLORS.text}`,
                  paddingTop: 30,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <span
                  style={{
                    ...LABEL_STYLE,
                    fontSize: 22,
                    fontWeight: 800,
                    color: COLORS.accent,
                  }}
                >
                  STEP {s.no}
                </span>
                <div
                  style={{
                    fontSize: 130,
                    fontWeight: 900,
                    color: COLORS.rule,
                    lineHeight: 1,
                    marginTop: 6,
                  }}
                >
                  {s.no}
                </div>
                <div
                  style={{
                    fontSize: 44,
                    fontWeight: 800,
                    color: COLORS.text,
                    marginTop: "auto",
                  }}
                >
                  {s.title}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Frame pageNumber={pageNumber} />
    </AbsoluteFill>
  );
};
