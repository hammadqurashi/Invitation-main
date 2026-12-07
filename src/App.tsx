import React, { useCallback, useState, useEffect } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { EnvelopeCover } from "./components/EnvelopeCover";
import { FallingLeaves } from "./components/FallingLeaves";
import { FlowerFlushBurst } from "./components/FlowerFlushBurst";
import { ScratchDateCard } from "./components/ScratchDateCard";
import { VenueMapSection } from "./components/VenueMapSection";
import { ContactSection } from "./components/ContactSection";
import { WaterDropDivider, WaterDropStep } from "./components/WaterDropDivider";
import {
  playEnvelopeOpenSound,
  playFlowerFlushSound,
  unlockAudio,
} from "./utils/celebrationSound";

const TOTAL_DROP_STEPS = 10;

function GoldCornerOrnament({ style }: { style: React.CSSProperties }) {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      style={{ position: "absolute", pointerEvents: "none", ...style }}
    >
      <path
        d="M3 53V18C3 9.71573 9.71573 3 18 3H53"
        stroke="#D4AF37"
        strokeWidth="1.4"
        strokeOpacity="0.7"
      />
      <path
        d="M9 44V20C9 13.9249 13.9249 9 20 9H44"
        stroke="#D4AF37"
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      <path
        d="M17 17 C21 12, 27 11, 30 14 C26 17, 21 18, 17 17 Z"
        fill="#D9B44A"
        fillOpacity="0.5"
      />
      <path
        d="M17 17 C12 21, 11 27, 14 30 C17 26, 18 21, 17 17 Z"
        fill="#D9B44A"
        fillOpacity="0.5"
      />
      <circle cx="15.5" cy="15.5" r="2.2" fill="#C99E32" fillOpacity="0.85" />
    </svg>
  );
}

function GoldCrownFlourish() {
  return (
    <svg
      width="180"
      height="28"
      viewBox="0 0 180 28"
      fill="none"
      aria-hidden="true"
      style={{ display: "block", margin: "0 auto 6px" }}
    >
      <path
        d="M12 18 Q48 6 76 16 M168 18 Q132 6 104 16"
        stroke="#C99E32"
        strokeWidth="1.2"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
      <path
        d="M90 3 C93 9, 97 12, 102 14 C97 16, 93 19, 90 25 C87 19, 83 16, 78 14 C83 12, 87 9, 90 3 Z"
        fill="#DFBC57"
        fillOpacity="0.85"
        stroke="#B88A2C"
        strokeWidth="0.9"
      />
      <circle cx="52" cy="12" r="2" fill="#D4AF37" fillOpacity="0.7" />
      <circle cx="128" cy="12" r="2" fill="#D4AF37" fillOpacity="0.7" />
    </svg>
  );
}

export function App() {
  const [hasStartedOpen, setHasStartedOpen] = useState(false);
  const [showEnvelopeOverlay, setShowEnvelopeOverlay] = useState(true);
  const [dropStep, setDropStep] = useState(0);
  const [leafBurstCount, setLeafBurstCount] = useState(0);
  const [flowerFlushCount, setFlowerFlushCount] = useState(0);

  // Sequential one-by-one water-drop cascade right after the envelope opens
  useEffect(() => {
    if (!hasStartedOpen) {
      setDropStep(0);
      return;
    }

    let step = 0;
    const startDelay = window.setTimeout(() => {
      step = 1;
      setDropStep(1);

      const interval = window.setInterval(() => {
        step += 1;
        setDropStep(step);
        if (step >= TOTAL_DROP_STEPS) {
          window.clearInterval(interval);
        }
      }, 280);

      cleanupInterval = () => window.clearInterval(interval);
    }, 240);

    let cleanupInterval = () => {};
    return () => {
      window.clearTimeout(startDelay);
      cleanupInterval();
    };
  }, [hasStartedOpen]);

  const handleOpeningStart = useCallback(() => {
    setHasStartedOpen(true);
    setLeafBurstCount((c) => c + 1);
    unlockAudio();
    playEnvelopeOpenSound();
  }, []);

  const handleCloseCard = useCallback(() => {
    setHasStartedOpen(false);
    setDropStep(0);
    setShowEnvelopeOverlay(true);
  }, []);

  const handleDateRevealed = useCallback(() => {
    setLeafBurstCount((c) => c + 1);
    setFlowerFlushCount((c) => c + 1);
    playFlowerFlushSound();
  }, []);

  return (
    <>
      <FallingLeaves burstCount={leafBurstCount} />
      <FlowerFlushBurst triggerKey={flowerFlushCount} />

      {/* Envelope overlay parts smoothly upward & downward right over the invitation */}
      {showEnvelopeOverlay && (
        <EnvelopeCover
          onOpeningStart={handleOpeningStart}
          onAnimationDone={() => setShowEnvelopeOverlay(false)}
        />
      )}

      {/* Main invitation card with sequential one-by-one water-drop reveals */}
      {hasStartedOpen && (
        <main
          className="islamic-pattern-bg"
          style={{
            minHeight: "100dvh",
            padding: "16px 12px 44px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Main Luxury Invitation Card */}
          <article
            className="luxury-paper"
            style={{
              width: "100%",
              maxWidth: 460,
              borderRadius: 28,
              padding: "28px 20px 28px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Gold Filigree Corners */}
            <GoldCornerOrnament style={{ top: 12, left: 12 }} />
            <GoldCornerOrnament
              style={{ top: 12, right: 12, transform: "scaleX(-1)" }}
            />
            <GoldCornerOrnament
              style={{ bottom: 12, left: 12, transform: "scaleY(-1)" }}
            />
            <GoldCornerOrnament
              style={{ bottom: 12, right: 12, transform: "scale(-1, -1)" }}
            />

            <header
              style={{ textAlign: "center", position: "relative", zIndex: 1 }}
            >
              {/* Drop 1: Gold Crown & Bismillah */}
              <WaterDropStep step={1} currentStep={dropStep}>
                <GoldCrownFlourish />
                <p
                  className="font-arabic"
                  style={{
                    margin: 0,
                    fontSize: 25,
                    color: "#9C7522",
                    lineHeight: 1.35,
                  }}
                >
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>
              </WaterDropStep>

              {/* Drop 2: Together With Our Families */}
              <WaterDropStep step={2} currentStep={dropStep}>
                <p
                  style={{
                    margin: "10px 0 0",
                    fontSize: 11,
                    letterSpacing: "0.24em",
                    textTransform: "uppercase",
                    color: "#6C5B46",
                    fontWeight: 600,
                  }}
                >
                  Together With Our Families
                </p>
              </WaterDropStep>

              <div style={{ margin: "14px 0 10px" }}>
                {/* Drop 3: Groom Name */}
                <WaterDropStep step={3} currentStep={dropStep}>
                  <h1
                    className="font-serif-luxury"
                    style={{
                      margin: 0,
                      fontSize: 28,
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      color: "#2A2118",
                      lineHeight: 1.15,
                    }}
                  >
                    Muhammad Owais Qureshi
                  </h1>
                  <p
                    style={{
                      margin: "4px 0 0",
                      fontSize: 10.5,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "#8D7B65",
                    }}
                  >
                    Son of
                  </p>
                  <p
                    className="font-serif-luxury"
                    style={{
                      margin: "2px 0 0",
                      fontSize: 17,
                      fontStyle: "italic",
                      color: "#574837",
                    }}
                  >
                    Mr. &amp; Mrs. Khalid Mehmood Qureshi
                  </p>
                </WaterDropStep>

                {/* Drop 4: Bride Name */}
                <WaterDropStep step={4} currentStep={dropStep}>
                  <div
                    className="font-script gold-text-gradient"
                    style={{
                      margin: "4px 0",
                      fontSize: 30,
                      lineHeight: 1.1,
                    }}
                  >
                    &amp;
                  </div>

                  {/* <h2
                    className="font-serif-luxury"
                    style={{
                      margin: 0,
                      fontSize: 34,
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      color: "#2A2118",
                      lineHeight: 1.15,
                    }}
                  >
                    ZAHRA ZAINAB
                  </h2> */}
                  <p
                    style={{
                      margin: "4px 0 0",
                      fontSize: 10.5,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "#8D7B65",
                    }}
                  >
                    Daughter of
                  </p>
                  <p
                    className="font-serif-luxury"
                    style={{
                      margin: "2px 0 0",
                      fontSize: 17,
                      fontStyle: "italic",
                      color: "#574837",
                    }}
                  >
                    Mr. &amp; Mrs. Shoaib Qureshi
                  </p>
                </WaterDropStep>
              </div>

              {/* Drop 5: Invitation Line */}
              <WaterDropStep step={5} currentStep={dropStep}>
                <p
                  style={{
                    margin: "14px auto 18px",
                    maxWidth: 300,
                    fontSize: 11,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    lineHeight: 1.65,
                    color: "#6C5D4B",
                  }}
                >
                  Joyfully Invite You To Celebrate Our Valima
                </p>
              </WaterDropStep>
            </header>

            {/* Drop 6: Couple Illustration inside Arch */}
            <WaterDropStep step={6} currentStep={dropStep}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    maxWidth: 300,
                    borderRadius: "160px 160px 24px 24px",
                    padding: 8,
                    background:
                      "linear-gradient(160deg, rgba(243,222,155,0.85), rgba(212,175,55,0.45), rgba(255,253,248,0.95))",
                    border: "1.5px solid rgba(212, 175, 55, 0.55)",
                    boxShadow: "0 12px 32px -8px rgba(212, 175, 55, 0.3)",
                  }}
                >
                  <Sparkles
                    size={15}
                    color="#D4AF37"
                    className="sparkle-dot"
                    style={{
                      position: "absolute",
                      top: 18,
                      left: 18,
                      zIndex: 3,
                    }}
                  />
                  <Sparkles
                    size={13}
                    color="#C99E32"
                    className="sparkle-dot"
                    style={{
                      position: "absolute",
                      top: 32,
                      right: 20,
                      zIndex: 3,
                      animationDelay: "1.2s",
                    }}
                  />

                  <div
                    style={{
                      borderRadius: "152px 152px 18px 18px",
                      overflow: "hidden",
                      background: "#FFFDF8",
                      border: "1px solid rgba(255, 255, 255, 0.9)",
                    }}
                  >
                    <img
                      src="/couple.jpg"
                      alt="Cartoon illustration of Muslim groom with smart glasses and bride in white and gold wedding attire"
                      style={{
                        display: "block",
                        width: "100%",
                        height: "auto",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                </div>

                <span
                  style={{
                    marginTop: -13,
                    zIndex: 2,
                    padding: "5px 16px",
                    borderRadius: 9999,
                    background: "#FFFFFF",
                    border: "1px solid rgba(212, 175, 55, 0.5)",
                    boxShadow: "0 4px 12px rgba(143, 107, 30, 0.14)",
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#9A721E",
                  }}
                >
                  Walima
                </span>
              </div>
            </WaterDropStep>

            {/* Drop 7: Heart Scratch Card + Flower Flush + Countdown */}
            <WaterDropStep step={7} currentStep={dropStep} showRipple={false}>
              <WaterDropDivider />
              <ScratchDateCard onRevealed={handleDateRevealed} />
            </WaterDropStep>

            {/* Drop 8: Venue & Google Map Route */}
            <WaterDropStep step={8} currentStep={dropStep} showRipple={false}>
              <WaterDropDivider />
              <VenueMapSection />
            </WaterDropStep>

            {/* Drop 9: Contact Information */}
            {/* <WaterDropStep step={9} currentStep={dropStep} showRipple={false}>
              <WaterDropDivider />
              <ContactSection />
            </WaterDropStep> */}

            {/* Drop 10: Footer Blessing */}
            {/* <WaterDropStep step={10} currentStep={dropStep}>
              <WaterDropDivider />
              <footer style={{ textAlign: "center", marginTop: 4 }}>
                <p
                  className="font-serif-luxury"
                  style={{
                    margin: 0,
                    fontSize: 15,
                    fontStyle: "italic",
                    color: "#8D7B65",
                  }}
                >
                  Barakallahu Lakuma wa Baraka &lsquo;Alaykuma wa Jama&rsquo;a
                  Baynakuma fi Khayr
                </p>
                <p
                  style={{ margin: "6px 0 0", fontSize: 11, color: "#A3927D" }}
                ></p>
              </footer>
            </WaterDropStep> */}
          </article>

          {/* Bottom Centered Close Card Button */}
          <div
            style={{
              marginTop: 22,
              display: "flex",
              justifyContent: "center",
              width: "100%",
            }}
          >
            <button
              type="button"
              onClick={handleCloseCard}
              className="btn-outline-gold"
              style={{
                borderRadius: 9999,
                padding: "9px 20px",
                fontSize: 12.5,
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                cursor: "pointer",
              }}
            >
              <RotateCcw size={14} />
              Close Card
            </button>
          </div>
        </main>
      )}
    </>
  );
}

export default App;
