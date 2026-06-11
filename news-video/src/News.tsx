import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import "./fonts";
import { COLORS, CROSSFADE } from "./theme";
import { SLIDES, type Slide } from "./data";
import { Cover } from "./slides/Cover";
import { Benchmark } from "./slides/Benchmark";
import { Quote } from "./slides/Quote";
import { Strengths } from "./slides/Strengths";
import { Pricing } from "./slides/Pricing";
import { Steps } from "./slides/Steps";
import { CTA } from "./slides/CTA";
import { Closing } from "./slides/Closing";

/**
 * 各スライドを slot 内でクロスフェードさせるラッパー。
 * スライドは slot + CROSSFADE フレーム描画され、
 * 最初の CROSSFADE フレームでフェードイン、最後の CROSSFADE フレームでフェードアウト。
 * 次スライドが slot 終端から立ち上がるため、その重なりがクロスフェードになる。
 */
const FadeSlot: React.FC<{
  slot: number;
  isLast: boolean;
  children: React.ReactNode;
}> = ({ slot, isLast, children }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, CROSSFADE], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = isLast
    ? 1
    : interpolate(frame, [slot, slot + CROSSFADE], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  return (
    <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut) }}>
      {children}
    </AbsoluteFill>
  );
};

const renderSlide = (slide: Slide, page: number): React.ReactNode => {
  switch (slide.type) {
    case "cover":
    case "endcard":
      return (
        <Cover
          pageNumber={page}
          date={slide.date}
          lineSmall={slide.lineSmall}
          lineBig={slide.lineBig}
          sub={slide.sub}
        />
      );
    case "benchmark":
      return (
        <Benchmark
          pageNumber={page}
          headingPlain={slide.headingPlain}
          headingAccent={slide.headingAccent}
          conclusion={slide.conclusion}
          countUp={slide.countUp}
        />
      );
    case "quote":
      return (
        <Quote
          pageNumber={page}
          pre={slide.pre}
          accent={slide.accent}
          post={slide.post}
        />
      );
    case "strengths":
      return (
        <Strengths
          pageNumber={page}
          ghost={slide.ghost}
          label={slide.label}
          headingPlain={slide.headingPlain}
          headingAccent={slide.headingAccent}
          headingTail={slide.headingTail}
          points={slide.points}
        />
      );
    case "pricing":
      return (
        <Pricing
          pageNumber={page}
          ghost={slide.ghost}
          label={slide.label}
          headingPlain={slide.headingPlain}
          headingAccent={slide.headingAccent}
          columns={slide.columns}
          conclusion={slide.conclusion}
        />
      );
    case "steps":
      return (
        <Steps
          pageNumber={page}
          headingPlain={slide.headingPlain}
          headingAccent={slide.headingAccent}
          headingTail={slide.headingTail}
          steps={slide.steps}
        />
      );
    case "cta":
      return (
        <CTA pageNumber={page} label={slide.label} lineBig={slide.lineBig} />
      );
    case "closing":
      return <Closing pageNumber={page} line={slide.line} />;
  }
};

export const News: React.FC = () => {
  // 各スライドの開始フレームを事前計算 (ビートグリッド上に揃う)
  const starts: number[] = [];
  SLIDES.reduce((acc, s, i) => {
    starts[i] = acc;
    return acc + s.durationInFrames;
  }, 0);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.offWhite }}>
      {SLIDES.map((slide, i) => {
        const isLast = i === SLIDES.length - 1;
        const dur = slide.durationInFrames + (isLast ? 0 : CROSSFADE);
        return (
          <Sequence key={i} from={starts[i]} durationInFrames={dur}>
            <FadeSlot slot={slide.durationInFrames} isLast={isLast}>
              {renderSlide(slide, i + 1)}
            </FadeSlot>
          </Sequence>
        );
      })}

      {/* 自動生成BGM (音量0.35) */}
      <Audio src={staticFile("bgm.mp3")} volume={0.35} />
    </AbsoluteFill>
  );
};
