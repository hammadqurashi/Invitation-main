import React, { useState } from "react";
import { ExternalLink, MapPin, Navigation, Route } from "lucide-react";

const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&origin=Thihariya+Junction,+Sri+Lanka&destination=Royal+Chance+Palace+Banquets,+Horagolla+Rd,+Yakkala,+Sri+Lanka&travelmode=driving";

const VENUE_PIN_URL = "https://maps.app.goo.gl/SmdeqmHELx1q1QKy6";

const EMBED_ROUTE_URL =
  "https://maps.google.com/maps?saddr=Thihariya+Junction,+Sri+Lanka&daddr=Royal+Chance+Palace+Banquets,+Horagolla+Rd,+Yakkala,+Sri+Lanka&output=embed";

const EMBED_VENUE_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3617.258280856286!2d67.0479743!3d24.9573257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb3415c8ddbd971%3A0x4c44a632c1732f49!2sMarryland%20Luxury%20Banquet!5e0!3m2!1sen!2s!4v1796641234275!5m2!1sen!2s";

export const VenueMapSection: React.FC = () => {
  const [mapMode, setMapMode] = useState<"route" | "pin">("pin");

  return (
    <section
      style={{
        marginTop: 26,
        padding: "22px 16px",
        borderRadius: 20,
        background: "#FFFFFF",
        border: "1px solid rgba(212, 175, 55, 0.35)",
        boxShadow: "0 10px 28px -14px rgba(143, 107, 30, 0.18)",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: 14 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "4px 12px",
            borderRadius: 9999,
            background: "#FFFDF6",
            border: "1px solid rgba(212, 175, 55, 0.35)",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#9A721E",
            marginBottom: 12,
          }}
        >
          <MapPin size={13} />
          Wedding Venue &amp; Route
        </div>

        {/* Borderless Watercolor Palace Venue Illustration */}
        <img
          src="/venue-palace.jpg"
          alt="Marryland Luxury Banquet"
          style={{
            display: "block",
            width: "100%",
            height: "auto",
            margin: "4px auto 8px",
            mixBlendMode: "multiply",
            maskImage:
              "radial-gradient(ellipse 88% 84% at 50% 50%, black 66%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 88% 84% at 50% 50%, black 66%, transparent 100%)",
          }}
        />

        <h3
          className="font-serif-luxury"
          style={{
            margin: 0,
            fontSize: 25,
            fontWeight: 700,
            color: "#2A2118",
            lineHeight: 1.2,
          }}
        >
          Marryland Luxury Banquet
        </h3>
        <p style={{ margin: "4px 0 0", fontSize: 13.5, color: "#6E5F4E" }}>
          B 34, Block T North Nazimabad Town, Karachi, Pakistan
        </p>
      </div>

      {/* Route Highlight Pill: Thihariya Junction -> Venue */}
      {/* <div
        style={{
          background: "linear-gradient(135deg, #FFFDF7 0%, #FAF1DB 100%)",
          border: "1px solid rgba(212, 175, 55, 0.38)",
          borderRadius: 14,
          padding: "12px 14px",
          marginBottom: 14,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 12.5,
            fontWeight: 600,
            color: "#8E6B20",
            marginBottom: 8,
          }}
        >
          <Route size={15} />
          <span>Directions from Thihariya Junction (~10 min · ~4.5 km)</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 6,
            fontSize: 12,
            color: "#5B4C3B",
            paddingLeft: 4,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#D4AF37",
                flexShrink: 0,
              }}
            />
            <span>
              <strong>Start:</strong> Thihariya Junction (Colombo–Kandy Rd / A1)
            </span>
          </div>
          <div
            style={{
              marginLeft: 3.5,
              height: 12,
              borderLeft: "1.5px dashed rgba(212, 175, 55, 0.7)",
            }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#8E6B20",
                flexShrink: 0,
              }}
            />
            <span>
              <strong>Destination:</strong> Royal Chance Palace Banquets,
              Horagolla Rd, Yakkala
            </span>
          </div>
        </div>
      </div> */}

      {/* Map Mode Switcher */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: 6,
          padding: 4,
          borderRadius: 12,
          background: "#FAF4E6",
          border: "1px solid rgba(212, 175, 55, 0.25)",
          marginBottom: 12,
        }}
      >
        {/* <button
          type="button"
          onClick={() => setMapMode("route")}
          style={{
            border: "none",
            borderRadius: 9,
            padding: "8px 6px",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            background: mapMode === "route" ? "#FFFFFF" : "transparent",
            color: mapMode === "route" ? "#8E6B20" : "#7C6A55",
            boxShadow:
              mapMode === "route"
                ? "0 2px 8px rgba(143, 107, 30, 0.14)"
                : "none",
            transition: "all 0.2s ease",
          }}
        >
          Thihariya → Venue
        </button> */}
        <button
          type="button"
          onClick={() => setMapMode("pin")}
          style={{
            border: "none",
            borderRadius: 9,
            padding: "8px 6px",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            background: mapMode === "pin" ? "#FFFFFF" : "transparent",
            color: mapMode === "pin" ? "#8E6B20" : "#7C6A55",
            boxShadow:
              mapMode === "pin" ? "0 2px 8px rgba(143, 107, 30, 0.14)" : "none",
            transition: "all 0.2s ease",
          }}
        >
          Venue Pin
        </button>
      </div>

      {/* Embedded Google Map */}
      <div
        style={{
          width: "100%",
          height: 250,
          borderRadius: 14,
          overflow: "hidden",
          border: "1px solid rgba(212, 175, 55, 0.4)",
          background: "#FBF7EC",
        }}
      >
        <iframe
          title={
            mapMode === "route"
              ? "Google Maps Route from Thihariya Junction to Royal Chance Palace Banquets Yakkala"
              : "Royal Chance Palace Banquets Horagolla Rd Yakkala Location"
          }
          src={mapMode === "route" ? EMBED_ROUTE_URL : EMBED_VENUE_URL}
          width="100%"
          height="100%"
          style={{ border: 0, display: "block" }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      {/* Direct Google Maps Actions */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: 10,
          marginTop: 14,
        }}
      >
        {/* <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
          style={{
            textDecoration: "none",
            borderRadius: 12,
            padding: "13px 16px",
            fontSize: 13.5,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <Navigation size={16} />
          Navigate: Thihariya Jct → Venue
        </a> */}

        <a
          href={VENUE_PIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-gold"
          style={{
            textDecoration: "none",
            borderRadius: 12,
            padding: "11px 16px",
            fontSize: 13,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 7,
          }}
        >
          <ExternalLink size={15} />
          Open Venue on Google Maps
        </a>
      </div>
    </section>
  );
};
