import React, { useEffect, useRef, useState } from "react";

interface EnvelopeCoverProps {
  onOpeningStart: () => void;
  onAnimationDone: () => void;
}

export const EnvelopeCover: React.FC<EnvelopeCoverProps> = ({
  onOpeningStart,
  onAnimationDone,
}) => {
  const [stage, setStage] = useState<"sealed" | "opening" | "done">("sealed");
  const timersRef = useRef<number[]>([]);

  const [recipientName, setRecipientName] =
    useState<string>("Family & Friends");

  useEffect(() => {
    /* Read from the actual browser URL query string */
    const searchParams = new URLSearchParams(window.location.search);
    const name = searchParams.get("name");

    if (name) {
      setRecipientName(name);
    }

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleOpen = () => {
    if (stage !== "sealed") return;
    setStage("opening");
    onOpeningStart();

    timersRef.current.push(
      window.setTimeout(() => {
        setStage("done");
      }, 620),
      window.setTimeout(() => {
        onAnimationDone();
      }, 980),
    );
  };

  return (
    <div
      className={`envelope-overlay ${stage === "done" ? "is-done" : ""}`}
      style={{
        background:
          stage === "sealed"
            ? "radial-gradient(circle at top center, #fffef9 0%, #f9f2e3 58%, #f3ead7 100%)"
            : "transparent",
        transition: "background 0.55s ease, opacity 0.36s ease",
      }}
    >
      {/* Full-Card Luxury Envelope that parts smoothly upward & downward */}
      <div
        className="envelope-shell"
        role="button"
        tabIndex={0}
        aria-label="Tap the seal to open wedding invitation"
        onClick={handleOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleOpen();
          }
        }}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 460,
          height: "min(94dvh, 780px)",
          minHeight: 580,
          borderRadius: 6,
          overflow: "hidden",
          border:
            stage === "sealed"
              ? "1px solid rgba(212, 175, 55, 0.45)"
              : "1px solid rgba(212, 175, 55, 0)",
          boxShadow:
            stage === "sealed"
              ? "0 26px 64px -16px rgba(143, 107, 30, 0.28), 0 8px 24px rgba(42, 33, 24, 0.06)"
              : "none",
          transition: "border-color 0.4s ease, box-shadow 0.4s ease",
          cursor: stage === "sealed" ? "pointer" : "default",
          userSelect: "none",
        }}
      >
        {/* Lower Envelope Pocket Fold — glides smoothly downward */}
        <div
          className={`envelope-bottom-part ${stage !== "sealed" ? "is-open" : ""}`}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            pointerEvents: "none",
          }}
        >
          <svg
            viewBox="0 0 460 780"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ width: "100%", height: "100%", display: "block" }}
          >
            <defs>
              <linearGradient
                id="envSideLeft"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="50%"
              >
                <stop offset="0%" stopColor="#F7EEDC" />
                <stop offset="100%" stopColor="#E8D6B2" />
              </linearGradient>
              <linearGradient
                id="envSideRight"
                x1="100%"
                y1="0%"
                x2="0%"
                y2="50%"
              >
                <stop offset="0%" stopColor="#FFF9EC" />
                <stop offset="100%" stopColor="#E6D1A8" />
              </linearGradient>
              <linearGradient
                id="envBottom"
                x1="50%"
                y1="0%"
                x2="50%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#F8EFDC" />
                <stop offset="100%" stopColor="#E9D7B3" />
              </linearGradient>
            </defs>

            <rect x="0" y="310" width="460" height="470" fill="#FAF1DF" />
            <polygon points="0,310 230,445 0,780" fill="url(#envSideLeft)" />
            <polygon
              points="460,310 230,445 460,780"
              fill="url(#envSideRight)"
            />
            <polygon
              points="0,415 230,365 460,415 460,780 0,780"
              fill="url(#envBottom)"
              stroke="rgba(196, 158, 72, 0.35)"
              strokeWidth="1.2"
            />
            <path
              d="M1 311 L230 445 L459 311"
              fill="none"
              stroke="rgba(255,249,230,0.72)"
              strokeWidth="1.3"
            />
            <path
              d="M1 417 L230 367 L459 417"
              fill="none"
              stroke="rgba(115,79,31,0.24)"
              strokeWidth="1.2"
            />
            <path
              d="M2 420 L230 371 L458 420"
              fill="none"
              stroke="rgba(255,250,231,0.58)"
              strokeWidth="1"
            />
            <path
              d="M2 777 L2 417 M458 777 L458 417"
              fill="none"
              stroke="rgba(255,250,231,0.42)"
              strokeWidth="1"
            />
          </svg>

          {/* Bottom Text Prompt */}
          <div
            style={{
              position: "absolute",
              bottom: "13%",
              left: 0,
              right: 0,
              textAlign: "center",
              padding: "0 24px",
            }}
          >
            <p
              className="font-serif-luxury"
              style={{
                margin: 0,
                fontSize: 21,
                fontStyle: "italic",
                color: "#574837",
              }}
            >
              Dear {recipientName}
            </p>
            <p
              style={{
                margin: "10px 0 0",
                fontSize: 10.5,
                fontWeight: 600,
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                color: "#8D775A",
              }}
            >
              Tap The Seal To Open
            </p>
          </div>
        </div>

        {/* Top Triangular Envelope Flap — glides smoothly upward */}
        <div
          className={`envelope-top-part ${stage !== "sealed" ? "is-open" : ""}`}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "53%",
            zIndex: 3,
            pointerEvents: "none",
          }}
        >
          <svg
            viewBox="0 0 460 412"
            preserveAspectRatio="none"
            style={{
              width: "100%",
              height: "100%",
              display: "block",
              filter: "drop-shadow(0 12px 16px rgba(100, 72, 25, 0.2))",
            }}
          >
            <defs>
              <linearGradient
                id="envTopFlap"
                x1="0%"
                y1="0%"
                x2="88%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FFF9EB" />
                <stop offset="55%" stopColor="#F6EBD4" />
                <stop offset="100%" stopColor="#E7D2AA" />
              </linearGradient>
            </defs>
            <path
              d="M 0,0 L 460,0 L 460,326 L 244,404 Q 230,410 216,404 L 0,326 Z"
              fill="url(#envTopFlap)"
              stroke="rgba(142,105,49,0.33)"
              strokeWidth="1.25"
            />
            <path
              d="M8 8 H452 V320 L243 396 Q230 401 217 396 L8 320 Z"
              fill="none"
              stroke="rgba(255,250,235,0.68)"
              strokeWidth="1.1"
            />
            <path
              d="M18 320 L230 395 L442 320"
              fill="none"
              stroke="rgba(125,77,51,0.2)"
              strokeWidth="2.2"
            />
            <path
              d="M18 317 L230 392 L442 317"
              fill="none"
              stroke="rgba(255,250,234,0.55)"
              strokeWidth="1"
            />
          </svg>

          {/* Subtle Bismillah on upper flap */}
          <div
            style={{
              position: "absolute",
              top: "26%",
              left: 0,
              right: 0,
              textAlign: "center",
            }}
          >
            <p
              className="font-arabic"
              style={{
                margin: 0,
                fontSize: 22,
                color: "#84633A",
              }}
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
          </div>
        </div>

        {/* Center Pressed Burgundy Wax Seal */}
        <div
          className={`envelope-seal-medallion ${stage !== "sealed" ? "is-opening" : ""}`}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: stage === "sealed" ? "translate(-50%, -50%)" : undefined,
            width: 176,
            height: 176,
            zIndex: 5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            filter: "drop-shadow(0 12px 14px rgba(91, 61, 17, 0.32))",
          }}
        >
          <svg
            viewBox="0 0 180 180"
            width="176"
            height="176"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="waxBurgundy" cx="33%" cy="24%" r="78%">
                <stop offset="0%" stopColor="#B85E52" />
                <stop offset="32%" stopColor="#913E37" />
                <stop offset="76%" stopColor="#702B29" />
                <stop offset="100%" stopColor="#4F1D20" />
              </radialGradient>
              <radialGradient id="heartImprint" cx="35%" cy="20%" r="85%">
                <stop offset="0%" stopColor="#C87868" />
                <stop offset="68%" stopColor="#A65046" />
                <stop offset="100%" stopColor="#79302D" />
              </radialGradient>
              <filter
                id="waxTexture"
                x="-10%"
                y="-10%"
                width="120%"
                height="120%"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.72"
                  numOctaves="2"
                  seed="7"
                  result="grain"
                />
                <feColorMatrix
                  in="grain"
                  type="saturate"
                  values="0"
                  result="monoGrain"
                />
                <feComponentTransfer in="monoGrain" result="softGrain">
                  <feFuncA type="table" tableValues="0 0.1" />
                </feComponentTransfer>
                <feBlend in="SourceGraphic" in2="softGrain" mode="soft-light" />
              </filter>
            </defs>

            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
              (angle) => (
                <circle
                  key={angle}
                  cx={90 + 49 * Math.cos((angle * Math.PI) / 180)}
                  cy={90 + 49 * Math.sin((angle * Math.PI) / 180)}
                  r="17"
                  fill="url(#waxBurgundy)"
                  filter="url(#waxTexture)"
                />
              ),
            )}

            <circle
              cx="90"
              cy="90"
              r="56"
              fill="url(#waxBurgundy)"
              stroke="#D18A78"
              strokeOpacity="0.52"
              strokeWidth="1.4"
              filter="url(#waxTexture)"
            />
            <circle
              cx="90"
              cy="90"
              r="45"
              fill="none"
              stroke="#4E1A1D"
              strokeWidth="2"
              strokeOpacity="0.42"
            />
            <circle
              cx="90"
              cy="90"
              r="43"
              fill="none"
              stroke="#D99A87"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            <path
              d="M90 112 C85 107 69 96 69 83 C69 75 75 70 81 70 C85 70 88 73 90 77 C92 73 95 70 99 70 C105 70 111 75 111 83 C111 96 95 107 90 112 Z"
              fill="#431719"
              opacity="0.48"
              transform="translate(0 2)"
            />
            <path
              d="M90 110 C85 105 69 94 69 81 C69 73 75 68 81 68 C85 68 88 71 90 75 C92 71 95 68 99 68 C105 68 111 73 111 81 C111 94 95 105 90 110 Z"
              fill="url(#heartImprint)"
              stroke="#D68A78"
              strokeOpacity="0.56"
              strokeWidth="1.2"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
