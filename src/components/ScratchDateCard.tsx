import React, { useCallback, useEffect, useRef, useState } from "react";
import { Calendar, Clock, RotateCcw } from "lucide-react";
import { unlockAudio } from "../utils/celebrationSound";

interface ScratchDateCardProps {
  onRevealed: () => void;
}

const WEDDING_TARGET_ISO = "2026-12-29T21:00:00+05:00";

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdown(): CountdownParts {
  const diff = Math.max(0, new Date(WEDDING_TARGET_ISO).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const HEART_MASK_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 94' preserveAspectRatio='none'%3E%3Cpath d='M 50,86.5 C 44,80.8 4,54.5 4,29.1 C 4,13.2 17,2.8 31,2.8 C 41,2.8 47,8.5 50,14.1 C 53,8.5 59,2.8 69,2.8 C 83,2.8 96,13.2 96,29.1 C 96,54.5 56,80.8 50,86.5 Z' fill='black'/%3E%3C/svg%3E")`;

export const ScratchDateCard: React.FC<ScratchDateCardProps> = ({
  onRevealed,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const hasTriggeredRef = useRef(false);

  const [isRevealed, setIsRevealed] = useState(false);
  const [scratchPct, setScratchPct] = useState(0);
  const [countdown, setCountdown] = useState<CountdownParts>(getCountdown);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const paintFoilLayer = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(240, Math.floor(rect.width));
    const height = Math.max(220, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    // Soft champagne-gold satin foil gradient (matching reference screenshot)
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#DFC487");
    grad.addColorStop(0.32, "#F4E7C3");
    grad.addColorStop(0.55, "#E4CB91");
    grad.addColorStop(0.82, "#F6ECCF");
    grad.addColorStop(1, "#CFAF66");

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle sheen highlights across the foil
    ctx.strokeStyle = "rgba(255, 253, 245, 0.28)";
    ctx.lineWidth = 1;
    for (let y = 0; y < height; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y + (y % 2 === 0 ? 1.5 : -1.5));
      ctx.stroke();
    }

    // Center prompt matching "Scratch here / TO FIND OUR SPECIAL DAY"
    ctx.fillStyle = "#5E4B27";
    ctx.textAlign = "center";
    ctx.font = 'italic 600 24px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Scratch here", width / 2, height * 0.41);

    ctx.fillStyle = "#6E5A33";
    ctx.font = '600 10.5px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("TO FIND OUR", width / 2, height * 0.54);
    ctx.fillText("SPECIAL DAY", width / 2, height * 0.63);
  }, []);

  useEffect(() => {
    paintFoilLayer();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      if (!hasTriggeredRef.current) {
        paintFoilLayer();
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [paintFoilLayer]);

  const measureScratchedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return 0;

    const { width, height } = canvas;
    const imageData = ctx.getImageData(0, 0, width, height).data;
    let transparentPixels = 0;
    const step = 16;
    let totalSampled = 0;

    for (let i = 3; i < imageData.length; i += 4 * step) {
      totalSampled++;
      if (imageData[i] < 128) {
        transparentPixels++;
      }
    }
    return totalSampled === 0 ? 0 : transparentPixels / totalSampled;
  }, []);

  const triggerCompleteReveal = useCallback(() => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;
    setIsRevealed(true);
    setScratchPct(100);
    onRevealed();
  }, [onRevealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || hasTriggeredRef.current) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const dpr = canvas.width / rect.width;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 38;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = { x, y };

    // Heart covers ~60% of its bounding box, so scale visual pct accordingly
    const ratio = measureScratchedRatio();
    const normalizedPct = Math.min(100, Math.round((ratio / 0.27) * 100));
    setScratchPct(normalizedPct);

    if (ratio >= 0.27) {
      triggerCompleteReveal();
    }
  };

  const handleReset = () => {
    hasTriggeredRef.current = false;
    setIsRevealed(false);
    setScratchPct(0);
    lastPointRef.current = null;
    window.requestAnimationFrame(() => {
      paintFoilLayer();
    });
  };

  return (
    <section
      style={{
        marginTop: 26,
        padding: "22px 14px 20px",
        borderRadius: 20,
        background:
          "linear-gradient(180deg, rgba(255,253,248,0.85) 0%, rgba(250,242,223,0.75) 100%)",
        border: "1px solid rgba(212, 175, 55, 0.36)",
        textAlign: "center",
      }}
    >
      <p
        style={{
          margin: "0 0 12px",
          fontSize: 11.5,
          fontWeight: 600,
          letterSpacing: "0.26em",
          textTransform: "uppercase",
          color: "#6E5B45",
        }}
      >
        {isRevealed ? "InshaAllah · Our Special Day" : "Celebrate With Us"}
      </p>

      {/* Gold-Framed Heart Scratch Area */}
      <div
        style={{
          position: "relative",
          width: 268,
          height: 244,
          margin: "0 auto",
          filter: "drop-shadow(0 12px 24px rgba(154, 114, 30, 0.22))",
        }}
      >
        {/* Outer 3D Gold Beveled Heart Border */}
        <svg
          viewBox="0 0 100 94"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            zIndex: 4,
          }}
        >
          <defs>
            <linearGradient
              id="heartRimGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#EBD284" />
              <stop offset="30%" stopColor="#B88928" />
              <stop offset="58%" stopColor="#F5E4A4" />
              <stop offset="100%" stopColor="#9C711B" />
            </linearGradient>
          </defs>
          <path
            d="M 50,86.5 C 44,80.8 4,54.5 4,29.1 C 4,13.2 17,2.8 31,2.8 C 41,2.8 47,8.5 50,14.1 C 53,8.5 59,2.8 69,2.8 C 83,2.8 96,13.2 96,29.1 C 96,54.5 56,80.8 50,86.5 Z"
            fill="none"
            stroke="url(#heartRimGrad)"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M 50,84.4 C 44.5,79.2 6.4,53.8 6.4,29.4 C 6.4,14.8 18.2,5.1 31,5.1 C 40.3,5.1 46.5,10.2 50,15.6 C 53.5,10.2 59.7,5.1 69,5.1 C 81.8,5.1 93.6,14.8 93.6,29.4 C 93.6,53.8 55.5,79.2 50,84.4 Z"
            fill="none"
            stroke="#FFF8DF"
            strokeWidth="0.9"
            strokeOpacity="0.85"
            strokeLinejoin="round"
          />
        </svg>

        {/* Masked Heart Inner Content & Scratch Canvas */}
        <div
          ref={containerRef}
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            maskImage: HEART_MASK_SVG,
            WebkitMaskImage: HEART_MASK_SVG,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            background: "linear-gradient(180deg, #FFFFFF 0%, #FFFBF0 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "18px 24px 28px",
          }}
        >
          {/* Revealed Wedding Date inside Heart */}
          <div style={{ userSelect: "none", marginTop: -8 }}>
            <p
              style={{
                margin: 0,
                fontSize: 10,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#A17A26",
                fontWeight: 600,
              }}
            >
              20 Rajab 1448 AH
            </p>
            <p
              className="font-serif-luxury gold-text-gradient"
              style={{
                margin: "4px 0",
                fontSize: 23,
                fontWeight: 700,
                lineHeight: 1.12,
              }}
            >
              29 Dec 2026
            </p>
            <p
              style={{
                margin: 0,
                fontSize: 12,
                fontWeight: 600,
                color: "#6C5944",
              }}
            >
              Tuesday
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 3,
                marginTop: 7,
                fontSize: 11,
                color: "#5D4E3D",
                fontWeight: 500,
              }}
            >
              <span
                style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
              >
                <Clock size={12} color="#B88A2C" /> Valima: 9:00 PM
              </span>
            </div>
          </div>

          {/* Gold Foil Scratch Canvas */}
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              if (isRevealed) return;
              unlockAudio();
              e.currentTarget.setPointerCapture(e.pointerId);
              isDrawingRef.current = true;
              lastPointRef.current = null;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!isDrawingRef.current || isRevealed) return;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              isDrawingRef.current = false;
              lastPointRef.current = null;
            }}
            onPointerCancel={() => {
              isDrawingRef.current = false;
              lastPointRef.current = null;
            }}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              touchAction: "none",
              cursor: isRevealed ? "default" : "grab",
              opacity: isRevealed ? 0 : 1,
              pointerEvents: isRevealed ? "none" : "auto",
              transition: "opacity 0.55s ease",
            }}
          />
        </div>
      </div>

      {/* Scratch Progress or Reset */}
      {!isRevealed ? (
        <div
          style={{
            marginTop: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            fontSize: 12,
            color: "#7C6A55",
          }}
        >
          <span>Rub heart to scratch ({scratchPct}%)</span>
          <button
            type="button"
            onClick={() => {
              unlockAudio();
              triggerCompleteReveal();
            }}
            style={{
              background: "transparent",
              border: "none",
              padding: "3px 6px",
              color: "#9C731D",
              fontWeight: 600,
              textDecoration: "underline",
              cursor: "pointer",
              fontSize: 12,
            }}
          >
            Tap to reveal
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleReset}
          style={{
            marginTop: 10,
            background: "transparent",
            border: "none",
            color: "#8E6B20",
            fontSize: 12,
            fontWeight: 500,
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            cursor: "pointer",
          }}
        >
          <RotateCcw size={13} /> Scratch again
        </button>
      )}

      {/* 4-Card Countdown Strip (matching reference video bottom tiles) */}
      <div
        style={{
          marginTop: 16,
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 8,
        }}
      >
        {[
          { label: "Days", value: countdown.days },
          { label: "Hours", value: countdown.hours },
          { label: "Minutes", value: countdown.minutes },
          { label: "Seconds", value: countdown.seconds },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              background: "rgba(255, 255, 255, 0.88)",
              border: "1px solid rgba(212, 175, 55, 0.35)",
              borderRadius: 12,
              padding: "10px 4px",
              boxShadow: "0 6px 16px -8px rgba(143, 107, 30, 0.16)",
            }}
          >
            <div
              className="font-serif-luxury"
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: "#3B2F21",
                lineHeight: 1,
              }}
            >
              {String(item.value).padStart(2, "0")}
            </div>
            <div
              style={{
                fontSize: 9.5,
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "#806F5B",
                marginTop: 4,
                fontWeight: 600,
              }}
            >
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
