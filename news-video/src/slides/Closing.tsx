import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, FONT_FAMILY } from "../theme";
import { Frame } from "../components/Frame";
import { Reveal } from "../components/Reveal";

/** 締め (白): 中央に短い1行。 */
export const Closing: React.FC<{ pageNumber: number; line: string }> = ({
  pageNumber,
  line,
}) => {
  return (
    <AbsoluteFill
      style={{
        background: COLORS.offWhite,
        fontFamily: FONT_FAMILY,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Reveal delay={4}>
        <div
          style={{
            fontSize: 76,
            fontWeight: 800,
            color: COLORS.text,
            textAlign: "center",
            letterSpacing: "0.02em",
          }}
        >
          {line}
        </div>
      </Reveal>

      <Frame pageNumber={pageNumber} />
    </AbsoluteFill>
  );
};
