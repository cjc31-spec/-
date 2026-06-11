import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, FONT_FAMILY, LABEL_STYLE } from "../theme";
import { Frame } from "../components/Frame";
import { Reveal } from "../components/Reveal";

/** CTA (オレンジベタ): 上に小さなラベル、中央に特大白文字。 */
export const CTA: React.FC<{
  pageNumber: number;
  label: string;
  lineBig: string;
}> = ({ pageNumber, label, lineBig }) => {
  return (
    <AbsoluteFill style={{ background: COLORS.accent, fontFamily: FONT_FAMILY }}>
      <Reveal
        delay={4}
        style={{
          position: "absolute",
          top: 190,
          width: "100%",
          textAlign: "center",
        }}
      >
        <span style={{ ...LABEL_STYLE, fontSize: 22, color: COLORS.invWhite }}>
          {label}
        </span>
      </Reveal>

      <AbsoluteFill
        style={{ justifyContent: "center", alignItems: "center" }}
      >
        <Reveal delay={10}>
          <div
            style={{
              fontSize: 92,
              fontWeight: 900,
              color: COLORS.invWhite,
              textAlign: "center",
              lineHeight: 1.3,
              letterSpacing: "0.01em",
              maxWidth: 1560,
            }}
          >
            {lineBig}
          </div>
        </Reveal>
      </AbsoluteFill>

      <Frame invert pageNumber={pageNumber} />
    </AbsoluteFill>
  );
};
