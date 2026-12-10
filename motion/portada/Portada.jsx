import React from "react";
import {
  AbsoluteFill,
  Composition,
  Easing,
  Img,
  interpolate,
  registerRoot,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const cream = "#FFF8F0";
const orange = "#EE3C06";
const ink = "#121417";
const entrance = Easing.bezier(0.23, 1, 0.32, 1);
const travel = Easing.bezier(0.77, 0, 0.175, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

function House() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <Img
        src={staticFile("hero-propiedad.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "48% center",
          scale: interpolate(frame, [0, 2 * fps, 7 * fps - 1], [1, 1.045, 1.09], { ...clamp, easing: travel }),
        }}
      />
    </AbsoluteFill>
  );
}

function Headline({ title }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: "linear-gradient(0deg, #121417 0%, #121417d9 26%, #12141752 60%, transparent 90%)",
          opacity: interpolate(frame, [0, 0.48 * fps], [0, 0.92], { ...clamp, easing: entrance }),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "15%",
          right: "15%",
          bottom: "17%",
          color: cream,
          opacity: interpolate(frame, [0.1 * fps, 0.62 * fps], [0, 1], { ...clamp, easing: entrance }),
          translate: `0 ${interpolate(frame, [0.1 * fps, 0.62 * fps], [16, 0], { ...clamp, easing: entrance })}px`,
        }}
      >
        <div style={{ width: 52, height: 5, marginBottom: 22, background: orange, borderRadius: 3 }} />
        <div style={{ fontSize: 61, fontWeight: 740, lineHeight: 1.05, letterSpacing: "-0.04em", maxWidth: 640 }}>
          {title}
        </div>
      </div>
    </AbsoluteFill>
  );
}

function EndCard({ location }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: cream,
        color: ink,
        paddingInline: "15%",
        alignItems: "center",
        justifyContent: "center",
        opacity: interpolate(frame, [0, 0.35 * fps], [0, 1], { ...clamp, easing: entrance }),
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          maxWidth: "100%",
          translate: `0 ${interpolate(frame, [0, 0.5 * fps], [12, 0], { ...clamp, easing: entrance })}px`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", width: 292 }}>
          <Img src={staticFile("LOGOTIPO.webp")} style={{ width: "100%" }} />
          <div style={{ marginTop: 5, fontSize: 18, fontWeight: 700, letterSpacing: "0.3em" }}>CAPITAL</div>
        </div>
        <div style={{ width: 38, height: 4, borderRadius: 2, margin: "26px 0 18px", backgroundColor: orange }} />
        <div style={{ fontSize: 30, fontWeight: 570, textAlign: "center", lineHeight: 1.25 }}>{location}</div>
      </div>
    </AbsoluteFill>
  );
}

function Portada({ title, location }) {
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: ink, fontFamily: "Geist, sans-serif", overflow: "hidden" }}>
      <style>{`@font-face { font-family: Geist; src: url("${staticFile("geist-latin.woff2")}") format("woff2"); font-weight: 100 900; }`}</style>
      <Sequence from={0} durationInFrames={durationInFrames} name="Vivienda">
        <House />
      </Sequence>
      <Sequence from={2 * fps} durationInFrames={durationInFrames - 2 * fps} name="Titular">
        <Headline title={title} />
      </Sequence>
      <Sequence from={5 * fps} durationInFrames={durationInFrames - 5 * fps} name="Cierre de marca">
        <EndCard location={location} />
      </Sequence>
    </AbsoluteFill>
  );
}

function Root() {
  return (
    <Composition
      id="Portada"
      component={Portada}
      durationInFrames={210}
      fps={30}
      width={960}
      height={720}
      defaultProps={{
        title: "Financiamiento con respaldo inmobiliario",
        location: "Atención en Tingo María y Huánuco",
      }}
    />
  );
}

registerRoot(Root);
