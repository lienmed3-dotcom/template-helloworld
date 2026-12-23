
import React from "react";
import {
  AbsoluteFill,
  Video,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  staticFile,
} from "remotion";

export const GamePromo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Тряска начинается на 3-й секунде
  const shakeProgress = interpolate(
    frame,
    [90, 94, 115, 130],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const shakeX =
    Math.sin(frame * 2.7) * 24 * shakeProgress;

  const shakeY =
    Math.cos(frame * 3.1) * 20 * shakeProgress;

  const zoom = interpolate(
    frame,
    [0, 90, 105, 150, 300],
    [1, 1, 1.12, 1.05, 1.08],
    { extrapolateRight: "clamp" }
  );

  const textProgress = spring({
    frame: Math.max(0, frame - 75),
    fps,
    config: {
      damping: 12,
      stiffness: 150,
    },
  });

  const opacity = interpolate(
    frame,
    [75, 90, 255, 285],
    [0, 1, 1, 0],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050510",
        overflow: "hidden",
      }}
    >
      {/* Gameplay */}
      <AbsoluteFill
        style={{
          transform: `
            translate(${shakeX}px, ${shakeY}px)
            scale(${zoom})
          `,
        }}
      >
        <Video
          src={staticFile("gameplay.mp4")}
          muted
          startFrom={0}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      {/* Cinematic затемнение */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,.05) 35%, rgba(0,0,0,.75))",
        }}
      />

      {/* Заголовок */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          opacity,
          transform: `scale(${0.65 + textProgress * 0.35})`,
        }}
      >
        <div
          style={{
            color: "white",
            fontSize: 104,
            fontWeight: 1000,
            fontFamily: "Arial Black, Arial",
            textAlign: "center",
            lineHeight: 1.05,
            letterSpacing: -4,
            textShadow:
              "0 0 20px #8b5cf6, 0 0 55px #7c3aed",
          }}
        >
          ИГРАЙ
          <br />
          <span style={{ color: "#a78bfa" }}>
            СЕЙЧАС
          </span>
        </div>

        <div
          style={{
            marginTop: 35,
            color: "white",
            fontSize: 35,
            fontWeight: 800,
            letterSpacing: 9,
          }}
        >
          •
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
