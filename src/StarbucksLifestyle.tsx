import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "./components/AnimatedText";
import { FrappuccinoTrio } from "./components/FrappuccinoTrio";
import { GreenRibbon } from "./components/GreenRibbon";
import { HotCoffeeCup } from "./components/HotCoffeeCup";
import { PalmLeafCluster } from "./components/PalmShadows";
import { SirenEmblem } from "./components/SirenEmblem";
import { StudioBackdrop } from "./components/StudioBackdrop";
import { CozyCafesCard } from "./components/cards/CozyCafesCard";
import { ExperienceCafeCard } from "./components/cards/ExperienceCafeCard";
import { MorningRoutinesCard } from "./components/cards/MorningRoutinesCard";
import { WorkSessionsCard } from "./components/cards/WorkSessionsCard";
import { SANS_FONT, SERIF_FONT } from "./styles/fonts";

const INK_DARK = "#151a17";
const INK_SOFT = "#252d29";

export const StarbucksLifestyle: React.FC = () => {
  const frame = useCurrentFrame();

  // =========================================================================
  // SCENE 1 (0 - 65): "This is how Starbucks built a lifestyle"
  // =========================================================================
  const showScene1 = frame < 66;
  const s1Exit = interpolate(frame, [54, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const s1TranslateY = interpolate(s1Exit, [0, 1], [0, -1180]);
  const s1CanvasRotate = interpolate(frame, [0, 26], [-8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const s1WatermarkScale = interpolate(frame, [0, 24], [1.18, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const s1CupEnter = interpolate(frame, [9, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.25)),
  });
  const s1CupY = interpolate(s1CupEnter, [0, 1], [240, 0]);
  const s1CupScale = interpolate(s1CupEnter, [0, 1], [0.78, 1.0]);
  const s1CupTilt =
    interpolate(s1CupEnter, [0, 1], [-10, -2]) + Math.sin(frame * 0.08) * 0.8;
  const s1RibbonProgress = interpolate(frame, [21, 47], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const s1FloatCornerProgress = interpolate(frame, [26, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // =========================================================================
  // SCENE 2 (58 - 115): "More than just coffee"
  // =========================================================================
  const showScene2 = frame >= 56 && frame < 116;
  const s2Enter = interpolate(frame, [57, 67], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const s2Exit = interpolate(frame, [98, 114], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const s2TranslateY =
    interpolate(s2Enter, [0, 1], [950, 0]) + interpolate(s2Exit, [0, 1], [0, -1180]);
  const s2FanProgress = interpolate(frame, [70, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });
  const s2RingOpacity = interpolate(frame, [66, 76], [0, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s2RingRotation = interpolate(frame, [60, 114], [-10, 32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // SCENE 3 (104 - 179): "They focused on experience"
  // =========================================================================
  const showScene3 = frame >= 102 && frame < 180;
  const s3Enter = interpolate(frame, [104, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const s3Exit = interpolate(frame, [164, 178], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const s3TranslateY =
    interpolate(s3Enter, [0, 1], [1080, 0]) + interpolate(s3Exit, [0, 1], [0, -1180]);
  const s3RibbonProgress = interpolate(frame, [108, 128], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // =========================================================================
  // SCENES 4, 5, 6 (167 - 280): Card Deck ("Morning routines" / "cozy cafés" / "work sessions")
  // =========================================================================
  const showCardDeck = frame >= 166 && frame < 282;
  const deckEnter = interpolate(frame, [168, 181], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const deckExit = interpolate(frame, [271, 277], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const deckTranslateY = interpolate(deckEnter, [0, 1], [1120, 0]);
  const deckScale = interpolate(deckExit, [0, 1], [1.0, 0.9]);
  const deckOpacity = interpolate(deckExit, [0, 1], [1, 0]);
  const deckBlur = interpolate(deckExit, [0, 1], [0, 12]);
  const deckRibbonProgress = interpolate(frame, [172, 192], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Golden light-leak flash transition between Morning Routines (f207) and Cozy Cafes
  const flareOpacity =
    frame >= 202 && frame <= 215
      ? frame < 208
        ? interpolate(frame, [202, 208], [0, 0.96], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        : interpolate(frame, [208, 215], [0.96, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 0;

  const cozyOpacity = interpolate(frame, [206, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const workOpacity = interpolate(frame, [242, 246], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // SCENES 7 & 8 (276 - 361): "It wasn't about coffee" -> "It was about the feeling"
  // =========================================================================
  const showFinale = frame >= 276;
  const s7Enter = interpolate(frame, [276, 283], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const s7TextFadeOut = interpolate(frame, [306, 312], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dramatic punch-in zoom on the cup from Scene 7 into Scene 8
  const punchProgress = interpolate(frame, [309, 321], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const finaleCupX = interpolate(punchProgress, [0, 1], [360, 62]);
  const finaleCupY =
    interpolate(punchProgress, [0, 1], [635, 646]) + Math.sin(frame * 0.06) * 3.5;
  const finaleCupScale = interpolate(punchProgress, [0, 1], [0.95, 2.32]);
  const finaleWatermarkX = interpolate(punchProgress, [0, 1], [360, 290]);
  const finaleWatermarkScale = interpolate(punchProgress, [0, 1], [0.96, 1.56]);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#dfe6e2" }}>
      <StudioBackdrop />

      {/* =====================================================================
          SCENE 1: "This is how Starbucks built a lifestyle"
          ===================================================================== */}
      {showScene1 && (
        <AbsoluteFill
          style={{
            transform: `translateY(${s1TranslateY}px) rotate(${s1CanvasRotate}deg)`,
            filter: s1Exit > 0.05 ? `blur(${s1Exit * 10}px)` : "none",
          }}
        >
          {/* Giant subtle Siren watermark behind cup */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) scale(${s1WatermarkScale})`,
            }}
          >
            <SirenEmblem
              size={640}
              color="#7b8e84"
              secondaryColor="#edf2ef"
              opacity={0.11}
            />
          </div>

          {/* Flowing emerald green S-curve ribbon */}
          <GreenRibbon progress={s1RibbonProgress} variant="down-right" />

          {/* Peripheral blurred floating cups drifting in corners */}
          <div
            style={{
              position: "absolute",
              right: -28 + (1 - s1FloatCornerProgress) * 90,
              top: -42 + (1 - s1FloatCornerProgress) * -60,
              transform: "rotate(-138deg) scale(0.46)",
              filter: "blur(3.5px)",
              opacity: s1FloatCornerProgress * 0.9,
            }}
          >
            <HotCoffeeCup height={340} showMicroText={false} />
          </div>
          <div
            style={{
              position: "absolute",
              left: -38 + (1 - s1FloatCornerProgress) * -80,
              bottom: -58 + (1 - s1FloatCornerProgress) * 70,
              transform: "rotate(26deg) scale(0.5)",
              filter: "blur(3px)",
              opacity: s1FloatCornerProgress * 0.9,
            }}
          >
            <HotCoffeeCup height={340} showMicroText={false} />
          </div>

          {/* Upper-right Typography: "This is how / Starbucks" */}
          <div
            style={{
              position: "absolute",
              right: 84,
              top: 326,
              textAlign: "right",
            }}
          >
            <AnimatedText
              frame={frame}
              startFrame={11}
              duration={12}
              style={{
                fontFamily: SANS_FONT,
                fontStyle: "italic",
                fontWeight: 300,
                fontSize: 30,
                color: INK_SOFT,
                letterSpacing: "-0.01em",
                marginBottom: -6,
              }}
            >
              This is how
            </AnimatedText>
            <AnimatedText
              frame={frame}
              startFrame={15}
              duration={12}
              style={{
                fontFamily: SERIF_FONT,
                fontStyle: "italic",
                fontWeight: 600,
                fontSize: 64,
                color: INK_DARK,
                letterSpacing: "-0.02em",
                lineHeight: 1.05,
              }}
            >
              Starbucks
            </AnimatedText>
          </div>

          {/* Center Hero White Hot Coffee Cup */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) translateY(${s1CupY}px) rotate(${s1CupTilt}deg) scale(${s1CupScale})`,
              opacity: Math.min(1, s1CupEnter * 1.4),
            }}
          >
            <HotCoffeeCup height={370} />
          </div>

          {/* Lower Typography: "built a / lifestyle" */}
          <div
            style={{
              position: "absolute",
              left: 150,
              top: 822,
            }}
          >
            <AnimatedText
              frame={frame}
              startFrame={29}
              duration={10}
              style={{
                fontFamily: SANS_FONT,
                fontStyle: "italic",
                fontWeight: 300,
                fontSize: 30,
                color: INK_SOFT,
                marginBottom: -4,
              }}
            >
              built a
            </AnimatedText>
            <AnimatedText
              frame={frame}
              startFrame={35}
              duration={12}
              style={{
                fontFamily: SERIF_FONT,
                fontStyle: "italic",
                fontWeight: 600,
                fontSize: 68,
                color: INK_DARK,
                letterSpacing: "-0.02em",
                marginLeft: 56,
                lineHeight: 1.04,
              }}
            >
              lifestyle
            </AnimatedText>
          </div>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 2: "More than just coffee"
          ===================================================================== */}
      {showScene2 && (
        <AbsoluteFill
          style={{
            transform: `translateY(${s2TranslateY}px)`,
            filter: s2Exit > 0.1 ? `blur(${s2Exit * 8}px)` : "none",
          }}
        >
          {/* Centered subtle watermark */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <SirenEmblem
              size={530}
              color="#7d8f86"
              secondaryColor="#edf2ef"
              opacity={0.1}
            />
          </div>

          {/* Foreground blurred palm leaf shadows */}
          <PalmLeafCluster x={700} y={55} rotation={-110} scale={1.25} swayPhase={0.5} />
          <PalmLeafCluster x={18} y={1185} rotation={58} scale={1.25} swayPhase={2.2} />

          {/* "More than" above dashed ring */}
          <div
            style={{
              position: "absolute",
              width: "100%",
              top: 388,
              textAlign: "center",
            }}
          >
            <AnimatedText
              frame={frame}
              startFrame={63}
              duration={10}
              style={{
                fontFamily: SANS_FONT,
                fontStyle: "italic",
                fontWeight: 300,
                fontSize: 34,
                color: INK_SOFT,
                letterSpacing: "0.01em",
              }}
            >
              More than
            </AnimatedText>
          </div>

          {/* Frappuccino Trio + Rotating Dashed Orbit */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <FrappuccinoTrio
              fanProgress={s2FanProgress}
              ringRotation={s2RingRotation}
              ringOpacity={s2RingOpacity}
            />
          </div>

          {/* "just coffee" below dashed ring */}
          <div
            style={{
              position: "absolute",
              width: "100%",
              top: 868,
              textAlign: "center",
            }}
          >
            <AnimatedText
              frame={frame}
              startFrame={76}
              duration={12}
              style={{
                fontFamily: SERIF_FONT,
                fontStyle: "italic",
                fontWeight: 500,
                fontSize: 48,
                color: INK_DARK,
                letterSpacing: "-0.01em",
              }}
            >
              just coffee
            </AnimatedText>
          </div>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENE 3: "They focused on experience"
          ===================================================================== */}
      {showScene3 && (
        <AbsoluteFill
          style={{
            transform: `translateY(${s3TranslateY}px)`,
          }}
        >
          {/* Diagonal green ribbon rising behind card */}
          <GreenRibbon progress={s3RibbonProgress} variant="up-right" />

          {/* Foreground blurred palm leaf shadows */}
          <PalmLeafCluster x={32} y={76} rotation={135} scale={1.22} swayPhase={1.1} />
          <PalmLeafCluster x={695} y={1175} rotation={-45} scale={1.24} swayPhase={3.0} />

          {/* Word-by-word caption above card */}
          <div
            style={{
              position: "absolute",
              width: "100%",
              top: 298,
              display: "flex",
              justifyContent: "center",
              gap: 11,
              fontFamily: SANS_FONT,
              fontStyle: "italic",
              fontWeight: 300,
              fontSize: 36,
              color: INK_DARK,
              letterSpacing: "-0.01em",
            }}
          >
            {[
              { word: "They", start: 108 },
              { word: "focused", start: 112 },
              { word: "on", start: 116 },
              { word: "experience", start: 120 },
            ].map((item) => (
              <AnimatedText
                key={item.word}
                frame={frame}
                startFrame={item.start}
                duration={8}
                yFrom={10}
                blurFrom={6}
              >
                {item.word}
              </AnimatedText>
            ))}
          </div>

          {/* Rounded Editorial Card Frame */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 710,
              width: 510,
              height: 700,
              transform: "translate(-50%, -50%)",
              borderRadius: 28,
              overflow: "hidden",
              boxShadow:
                "0 30px 64px rgba(15, 25, 20, 0.34), 0 10px 24px rgba(15, 25, 20, 0.18)",
            }}
          >
            <ExperienceCafeCard localFrame={Math.max(0, frame - 104)} />
          </div>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENES 4, 5, 6: Editorial Card Deck
          ("Morning routines" -> "cozy cafés" -> "work sessions")
          ===================================================================== */}
      {showCardDeck && (
        <AbsoluteFill
          style={{
            transform: `translateY(${deckTranslateY}px) scale(${deckScale})`,
            opacity: deckOpacity,
            filter: deckBlur > 0.2 ? `blur(${deckBlur}px)` : "none",
          }}
        >
          {/* Diagonal green ribbon behind card */}
          <GreenRibbon progress={deckRibbonProgress} variant="steep-down-right" />

          {/* Foreground blurred palm leaf shadow top-right */}
          <PalmLeafCluster x={698} y={84} rotation={-128} scale={1.22} swayPhase={4.2} />

          {/* Dynamic Caption above Card */}
          <div
            style={{
              position: "absolute",
              width: "100%",
              top: 238,
              textAlign: "center",
              fontFamily: SANS_FONT,
              fontStyle: "italic",
              fontWeight: 300,
              fontSize: 40,
              color: INK_DARK,
              letterSpacing: "-0.01em",
            }}
          >
            {frame < 208 && (
              <AnimatedText frame={frame} startFrame={172} duration={10}>
                Morning routines
              </AnimatedText>
            )}
            {frame >= 208 && frame < 244 && (
              <AnimatedText frame={frame} startFrame={208} duration={8}>
                cozy cafés
              </AnimatedText>
            )}
            {frame >= 244 && (
              <AnimatedText frame={frame} startFrame={244} duration={8}>
                work sessions
              </AnimatedText>
            )}
          </div>

          {/* Rounded Editorial Card Container */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 664,
              width: 510,
              height: 700,
              transform: "translate(-50%, -50%)",
              borderRadius: 28,
              overflow: "hidden",
              boxShadow:
                "0 30px 64px rgba(15, 25, 20, 0.34), 0 10px 24px rgba(15, 25, 20, 0.18)",
            }}
          >
            {/* Scene 4: Morning Routines */}
            <AbsoluteFill>
              <MorningRoutinesCard localFrame={Math.max(0, frame - 168)} />
            </AbsoluteFill>

            {/* Scene 5: Cozy Cafes */}
            {cozyOpacity > 0 && (
              <AbsoluteFill style={{ opacity: cozyOpacity }}>
                <CozyCafesCard localFrame={Math.max(0, frame - 207)} />
              </AbsoluteFill>
            )}

            {/* Scene 6: Work Sessions */}
            {workOpacity > 0 && (
              <AbsoluteFill style={{ opacity: workOpacity }}>
                <WorkSessionsCard localFrame={Math.max(0, frame - 243)} />
              </AbsoluteFill>
            )}

            {/* Warm Golden Light-Leak Flare Transition (f202 - f215) */}
            {flareOpacity > 0 && (
              <AbsoluteFill
                style={{
                  opacity: flareOpacity,
                  background:
                    "radial-gradient(circle at 46% 48%, #ffffff 0%, #fff1be 26%, #ffb648 58%, #d96b1c 100%)",
                  mixBlendMode: "screen",
                }}
              />
            )}
          </div>
        </AbsoluteFill>
      )}

      {/* =====================================================================
          SCENES 7 & 8: "It wasn't about coffee" -> "It was about the feeling"
          ===================================================================== */}
      {showFinale && (
        <AbsoluteFill style={{ opacity: s7Enter }}>
          {/* Centered -> Punch-In Giant Siren Watermark */}
          <div
            style={{
              position: "absolute",
              left: finaleWatermarkX,
              top: 642,
              transform: `translate(-50%, -50%) scale(${finaleWatermarkScale})`,
            }}
          >
            <SirenEmblem
              size={530}
              color="#7a8c83"
              secondaryColor="#edf2ef"
              opacity={0.11}
            />
          </div>

          {/* Foreground blurred palm leaf shadow in top-right */}
          <PalmLeafCluster x={700} y={64} rotation={-122} scale={1.22} swayPhase={5.1} />

          {/* Hero White Hot Cup (Centers in Scene 7, Punch-In Left in Scene 8) */}
          <div
            style={{
              position: "absolute",
              left: finaleCupX,
              top: finaleCupY,
              transform: `translate(-50%, -50%) scale(${finaleCupScale})`,
            }}
          >
            <HotCoffeeCup height={350} />
          </div>

          {/* Scene 7 Text: "It wasn't / about coffee" */}
          {s7TextFadeOut > 0 && (
            <AbsoluteFill style={{ opacity: s7TextFadeOut }}>
              {/* Upper: "It wasn't" */}
              <div
                style={{
                  position: "absolute",
                  width: "100%",
                  top: 386,
                  display: "flex",
                  justifyContent: "center",
                  gap: 12,
                  fontFamily: SANS_FONT,
                  fontStyle: "italic",
                  fontWeight: 300,
                  fontSize: 36,
                  color: INK_SOFT,
                }}
              >
                <AnimatedText frame={frame} startFrame={278} duration={8}>
                  It
                </AnimatedText>
                <AnimatedText frame={frame} startFrame={283} duration={9}>
                  wasn&apos;t
                </AnimatedText>
              </div>

              {/* Lower: "about / coffee" */}
              <div
                style={{
                  position: "absolute",
                  left: 222,
                  top: 846,
                }}
              >
                <AnimatedText
                  frame={frame}
                  startFrame={291}
                  duration={9}
                  style={{
                    fontFamily: SANS_FONT,
                    fontStyle: "italic",
                    fontWeight: 300,
                    fontSize: 28,
                    color: INK_SOFT,
                    marginBottom: -10,
                  }}
                >
                  about
                </AnimatedText>
                <AnimatedText
                  frame={frame}
                  startFrame={296}
                  duration={11}
                  style={{
                    fontFamily: SERIF_FONT,
                    fontStyle: "italic",
                    fontWeight: 600,
                    fontSize: 64,
                    color: INK_DARK,
                    marginLeft: 42,
                    letterSpacing: "-0.02em",
                  }}
                >
                  coffee
                </AnimatedText>
              </div>
            </AbsoluteFill>
          )}

          {/* Scene 8 Editorial Finale Text: "It was / about / the / feeling" */}
          {frame >= 312 && (
            <div
              style={{
                position: "absolute",
                left: 346,
                top: 470,
              }}
            >
              {/* Line 1: "It was" */}
              <div
                style={{
                  display: "flex",
                  gap: 14,
                  fontFamily: SANS_FONT,
                  fontStyle: "italic",
                  fontWeight: 300,
                  fontSize: 52,
                  color: INK_SOFT,
                  lineHeight: 1.05,
                }}
              >
                <AnimatedText frame={frame} startFrame={314} duration={8}>
                  It
                </AnimatedText>
                <AnimatedText frame={frame} startFrame={318} duration={8}>
                  was
                </AnimatedText>
              </div>

              {/* Line 2: "about" */}
              <AnimatedText
                frame={frame}
                startFrame={324}
                duration={9}
                style={{
                  fontFamily: SANS_FONT,
                  fontStyle: "italic",
                  fontWeight: 400,
                  fontSize: 60,
                  color: INK_DARK,
                  marginLeft: 52,
                  marginTop: -6,
                  lineHeight: 1.05,
                }}
              >
                about
              </AnimatedText>

              {/* Line 3: "the" */}
              <AnimatedText
                frame={frame}
                startFrame={330}
                duration={8}
                style={{
                  fontFamily: SANS_FONT,
                  fontStyle: "italic",
                  fontWeight: 300,
                  fontSize: 32,
                  color: INK_SOFT,
                  marginLeft: 26,
                  marginTop: 4,
                  marginBottom: -14,
                }}
              >
                the
              </AnimatedText>

              {/* Line 4: "feeling" */}
              <AnimatedText
                frame={frame}
                startFrame={334}
                duration={12}
                yFrom={18}
                blurFrom={10}
                style={{
                  fontFamily: SERIF_FONT,
                  fontStyle: "italic",
                  fontWeight: 600,
                  fontSize: 94,
                  color: INK_DARK,
                  letterSpacing: "-0.025em",
                  marginLeft: -22,
                  lineHeight: 1.02,
                }}
              >
                feeling
              </AnimatedText>
            </div>
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
