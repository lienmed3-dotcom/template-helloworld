
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";

export const HumorVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [0, 70, 100, 150, 200, 260, 299], [
    1, 1, 1.08, 1, 1.15, 1, 1
  ]);

  const shake = frame > 205 && frame < 260
    ? Math.sin(frame * 2.5) * 9
    : 0;

  const intro = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  const textOpacity = (start: number, end: number) =>
    interpolate(frame, [start, start + 8, end - 8, end], [0, 1, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const isMorning = frame >= 200;

  return (
    <AbsoluteFill
      style={{
        background: isMorning
          ? "linear-gradient(180deg, #ffb45e, #ffe4a3)"
          : "linear-gradient(180deg, #090d25, #20244a)",
        overflow: "hidden",
        transform: `scale(${zoom}) translateX(${shake}px)`,
        fontFamily: "Arial, sans-serif",
        color: "white",
      }}
    >
      {/* Луна / солнце */}
      <div
        style={{
          position: "absolute",
          top: 130,
          right: 90,
          width: 110,
          height: 110,
          borderRadius: "50%",
          background: isMorning ? "#fff0a8" : "#e5e8ff",
          boxShadow: "0 0 55px rgba(255,255,255,0.3)",
        }}
      />

      {/* Звёзды */}
      {!isMorning &&
        Array.from({ length: 35 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${(i * 37) % 100}%`,
              top: `${(i * 19) % 55}%`,
              width: 4,
              height: 4,
              borderRadius: "50%",
              background: "white",
              opacity: 0.7,
            }}
          />
        ))}

      {/* Комната */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 620,
          background: isMorning ? "#a66b42" : "#17172b",
          borderTop: "8px solid rgba(255,255,255,0.08)",
        }}
      />

      {/* Герой */}
      <div
        style={{
          position: "absolute",
          bottom: 290,
          left: "50%",
          transform: `translateX(-50%) scale(${intro})`,
          width: 260,
          height: 300,
        }}
      >
        {/* Голова */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 45,
            width: 170,
            height: 175,
            borderRadius: "48% 48% 45% 45%",
            background: "#f0b98d",
            border: "5px solid #28202a",
          }}
        >
          {/* Волосы */}
          <div
            style={{
              position: "absolute",
              top: -8,
              left: 0,
              width: "100%",
              height: 58,
              borderRadius: "50% 50% 20% 20%",
              background: "#25202a",
            }}
          />

          {/* Глаза */}
          <div style={{
            position: "absolute",
            top: 75,
            left: 38,
            width: 20,
            height: 25,
            borderRadius: "50%",
            background: "#171717",
          }} />
          <div style={{
            position: "absolute",
            top: 75,
            right: 38,
            width: 20,
            height: 25,
            borderRadius: "50%",
            background: "#171717",
          }} />

          {/* Рот */}
          <div
            style={{
              position: "absolute",
              top: 120,
              left: 70,
              width: 30,
              height: 18,
              borderRadius: "50%",
              background: "#713b43",
            }}
          />
        </div>

        {/* Тело */}
        <div
          style={{
            position: "absolute",
            top: 155,
            left: 20,
            width: 220,
            height: 180,
            borderRadius: "65px 65px 15px 15px",
            background: "#343b65",
            border: "5px solid #28202a",
          }}
        />

        {/* Телефон */}
        <div
          style={{
            position: "absolute",
            top: 185,
            left: 90,
            width: 80,
            height: 130,
            borderRadius: 15,
            background: "#111",
            border: "5px solid #777",
            transform: `rotate(${Math.sin(frame / 8) * 5}deg)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 7,
              borderRadius: 8,
              background: "linear-gradient(135deg, #8b5cf6, #1d4ed8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
            }}
          >
            ▶
          </div>
        </div>
      </div>

      {/* Надписи */}
      <div
        style={{
          position: "absolute",
          top: 120,
          width: "100%",
          textAlign: "center",
          fontSize: 52,
          fontWeight: 900,
          padding: "0 35px",
          textShadow: "0 5px 15px #000",
          opacity: textOpacity(0, 65),
          transform: `scale(${interpolate(frame, [0, 15], [0.7, 1], {
            extrapolateRight: "clamp",
          })})`,
        }}
      >
        Я ТОЛЬКО НА 5 МИНУТ
      </div>

      <div
        style={{
          position: "absolute",
          top: 220,
          width: "100%",
          textAlign: "center",
          fontSize: 45,
          fontWeight: 900,
          color: "#ffe66d",
          textShadow: "0 4px 12px #000",
          opacity: textOpacity(75, 135),
        }}
      >
        ПОСМОТРЮ ОДНО ВИДЕО
      </div>

      <div
        style={{
          position: "absolute",
          top: 120,
          width: "100%",
          textAlign: "center",
          fontSize: 65,
          fontWeight: 1000,
          color: "#ff4141",
          textShadow: "0 5px 15px #000",
          opacity: textOpacity(145, 195),
        }}
      >
        3 ЧАСА СПУСТЯ...
      </div>

      {frame >= 200 && (
        <div
          style={{
            position: "absolute",
            top: 120,
            width: "100%",
            textAlign: "center",
            fontSize: 65,
            fontWeight: 1000,
            color: "#241a18",
            opacity: textOpacity(200, 299),
          }}
        >
          УЖЕ 7:00 УТРА?!
        </div>
      )}

      {/* Финальная подпись */}
      <div
        style={{
          position: "absolute",
          bottom: 105,
          width: "100%",
          textAlign: "center",
          fontSize: 39,
          fontWeight: 900,
          color: isMorning ? "#241a18" : "white",
          opacity: textOpacity(245, 299),
          padding: "0 20px",
        }}
      >
        А СПАТЬ ЧЕРЕЗ 10 МИНУТ...
      </div>
    </AbsoluteFill>
  );
};
