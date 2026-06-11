import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { COLORS, FONT_FAMILY, LABEL_STYLE } from "../theme";
import { Frame } from "../components/Frame";
import { Reveal } from "../components/Reveal";
import {
  BENCH_CARDS,
  BENCH_CAPTION,
  type BenchCard,
  type BenchRow,
} from "../data";

/** 1行 (メイン or 比較) のバー + 数値表示。 */
const Row: React.FC<{ row: BenchRow; cardIndex: number; countUp: boolean }> = ({
  row,
  cardIndex,
  countUp,
}) => {
  const frame = useCurrentFrame();
  // カードごとに少しずつ立ち上がりをずらす
  const base = 12 + cardIndex * 3;
  const grow = interpolate(frame, [base, base + (countUp ? 32 : 14)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // 数値: countUp のときは 0→確定値、そうでなければ確定値固定
  const shown = countUp ? Math.round(row.value * grow) : row.value;
  const barW = row.bar * 100 * grow;

  const isMain = !!row.main;
  const barColor = isMain ? COLORS.accent : COLORS.sub;

  return (
    <div style={{ marginTop: isMain ? 0 : 14 }}>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          marginBottom: 6,
        }}
      >
        <span
          style={{
            fontSize: isMain ? 18 : 15,
            fontWeight: isMain ? 700 : 500,
            color: isMain ? COLORS.text : COLORS.sub,
          }}
        >
          {row.name}
        </span>
        <span
          style={{
            fontSize: isMain ? 52 : 20,
            fontWeight: isMain ? 900 : 700,
            color: isMain ? COLORS.accent : COLORS.text,
            lineHeight: 1,
          }}
        >
          {shown}
          <span style={{ fontSize: isMain ? 22 : 13, fontWeight: 700 }}>
            {row.unit}
          </span>
        </span>
      </div>
      <div
        style={{
          height: isMain ? 10 : 6,
          background: "#EFEEE7",
          borderRadius: 6,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${barW}%`,
            height: "100%",
            background: barColor,
            borderRadius: 6,
          }}
        />
      </div>
    </div>
  );
};

/** スマホ枠風カード1枚。 */
const Card: React.FC<{ card: BenchCard; index: number; countUp: boolean }> = ({
  card,
  index,
  countUp,
}) => {
  return (
    <div
      style={{
        flex: 1,
        background: COLORS.invWhite,
        border: `1px solid ${COLORS.rule}`,
        borderRadius: 26,
        padding: "26px 22px 22px",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 10px 30px rgba(38,38,36,0.05)",
        position: "relative",
      }}
    >
      {/* スマホ枠風ノッチ */}
      <div
        style={{
          position: "absolute",
          top: 12,
          left: "50%",
          transform: "translateX(-50%)",
          width: 54,
          height: 5,
          borderRadius: 3,
          background: COLORS.rule,
        }}
      />
      <span style={{ ...LABEL_STYLE, fontSize: 12, color: COLORS.accent }}>
        {card.label}
      </span>
      <div
        style={{
          fontSize: 26,
          fontWeight: 800,
          color: COLORS.text,
          marginTop: 8,
        }}
      >
        {card.category}
      </div>
      <div style={{ fontSize: 13, color: COLORS.sub, marginTop: 2 }}>
        {card.metric}
      </div>

      <div
        style={{
          height: 1,
          background: COLORS.rule,
          margin: "18px 0 16px",
        }}
      />

      {card.rows.map((row, i) => (
        <Row key={i} row={row} cardIndex={index} countUp={countUp} />
      ))}

      <div style={{ flex: 1 }} />
      <div
        style={{
          marginTop: 18,
          paddingTop: 14,
          borderTop: `1px solid ${COLORS.rule}`,
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
        }}
      >
        <span style={{ ...LABEL_STYLE, fontSize: 11, color: COLORS.sub }}>
          DIFF
        </span>
        <span style={{ fontSize: 30, fontWeight: 900, color: COLORS.accent }}>
          {card.diff}
        </span>
      </div>
    </div>
  );
};

export const Benchmark: React.FC<{
  pageNumber: number;
  headingPlain: string;
  headingAccent: string;
  conclusion: string;
  countUp: boolean;
}> = ({ pageNumber, headingPlain, headingAccent, conclusion, countUp }) => {
  return (
    <AbsoluteFill
      style={{ background: COLORS.offWhite, fontFamily: FONT_FAMILY }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "150px 170px 130px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* 見出し */}
        <Reveal delay={2}>
          <div style={{ fontSize: 52, fontWeight: 800, color: COLORS.text }}>
            {headingPlain}
            <span style={{ color: COLORS.accent }}>{headingAccent}</span>
          </div>
        </Reveal>

        {/* カード4枚横並び */}
        <Reveal delay={8} style={{ flex: 1, marginTop: 34 }}>
          <div style={{ display: "flex", gap: 22, height: "100%" }}>
            {BENCH_CARDS.map((card, i) => (
              <Card key={i} card={card} index={i} countUp={countUp} />
            ))}
          </div>
        </Reveal>

        {/* 出典キャプション + 結論 */}
        <Reveal delay={20} style={{ marginTop: 22 }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontSize: 14, color: COLORS.sub }}>
              {BENCH_CAPTION}
            </span>
            <span
              style={{ fontSize: 24, fontWeight: 800, color: COLORS.text }}
            >
              <span style={{ color: COLORS.accent, marginRight: 10 }}>—</span>
              {conclusion}
            </span>
          </div>
        </Reveal>
      </div>

      <Frame pageNumber={pageNumber} />
    </AbsoluteFill>
  );
};
