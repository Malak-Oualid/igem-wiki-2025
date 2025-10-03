import { useEffect, useState } from "react";
import { FadeInCoheraSection } from "../components/FadeInCoheraSection";
import { AdhesionGrid } from "../components/AdhesionGrid";
import { NatureEngineeringSection } from "../components/NatureEngineeringSection";
import { CellsBecomeBricksSection } from "../components/CellsBecomeBricksSection";
import { BubbleNavHome } from "../components/BubbleNavHome";
import { EiffelSection } from "../components/EiffelSection";

export function Home() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflowY: "auto",
        overflowX: "hidden",
        scrollSnapType: "y mandatory",
        scrollBehavior: "smooth",
        marginLeft: "calc(-50vw + 50%)",
        marginRight: "calc(-50vw + 50%)",
      
        scrollbarWidth: "none", // Firefox
        msOverflowStyle: "none", // IE/Edge
      }}
      className="hide-scrollbar"
    >
      <section style={{ scrollSnapAlign: "start", minHeight: "100vh", width: "100vw", background: "#FEFDF5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}>
        <HomeHero />
      </section>
      <section style={{ scrollSnapAlign: "start", minHeight: "100vh", width: "100vw", background: "#FEFDF5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            width: "100vw",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#274F89",
            textAlign: "center",
            fontFamily: "Onest",
            fontSize: "2.625rem",
            fontStyle: "normal",
            fontWeight: 600,
            lineHeight: "normal",
            padding: "1em 2em",
            background: "#FEFDF5",
          }}
        >
          In nature, cell-cell adhesion is a prerequisite for many key biological interactions.
        </div>
      </section>
      <EiffelSection />
      <section style={{ scrollSnapAlign: "start", minHeight: "100vh", width: "100vw", background: "#FEFDF5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <FadeInCoheraSection />
      </section>
      <section style={{ scrollSnapAlign: "start", minHeight: "100vh", width: "100vw", background: "#FEFDF5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <AdhesionGrid />
      </section>
      <section style={{ scrollSnapAlign: "start", minHeight: "100vh", width: "100vw", background: "#FEFDF5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <NatureEngineeringSection />
      </section>
      <section style={{ scrollSnapAlign: "start", minHeight: "100vh", width: "100vw", background: "#FEFDF5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <CellsBecomeBricksSection />
      </section>
      <section style={{ scrollSnapAlign: "start", minHeight: "100vh", width: "100vw", background: "#FEFDF5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <BubbleNavHome />
      </section>
    </div>
  );
}
function HomeHero() {
  const [showTagline, setShowTagline] = useState(false);
  const [showMultiText, setShowMultiText] = useState(false);

  useEffect(() => {
    // Show tagline after short delay on mount
    const taglineTimeout = setTimeout(() => setShowTagline(true), 300);
    // Show rest of content after tagline appears
    const multiTimeout = setTimeout(() => setShowMultiText(true), 1100);
    return () => {
      clearTimeout(taglineTimeout);
      clearTimeout(multiTimeout);
    };
  }, []);
  
  return (
    <div
      style={{
        width: "100vw",
        minHeight: "60vh",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 0 2em 0",
        background: "#FEFDF5",
        overflow: "hidden",
      }}
    >
      {/* Bubbles placed around the logo, never behind or on top */}
      {/* Top Left Bubble */}
      <div
        style={{
          position: "absolute",
          left: "8vw",
          top: "8vh",
          zIndex: 1,
          pointerEvents: "none",
          animation: "floatBubble 7s ease-in-out infinite",
        }}
      >
        <svg
          width="84"
          height="84"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="42" cy="42" r="42" fill="url(#paint0_radial_576_143)" />
          <defs>
            <radialGradient
              id="paint0_radial_576_143"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(52.8889 36.037) rotate(52.6082) scale(51.2318)"
            >
              <stop stopColor="#A8BDF4" />
              <stop offset="1" stopColor="#6288E7" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      {/* Top Right Bubble */}
      <div
        style={{
          position: "absolute",
          right: "5vw",
          top: "10vh",
          zIndex: 1,
          pointerEvents: "none",
          animation: "floatBubble 8s ease-in-out infinite reverse",
        }}
      >
        <svg
          width="120"
          height="120"
          viewBox="0 0 108 108"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="54.097"
            cy="54.0971"
            r="53.3516"
            transform="rotate(-152.147 54.097 54.0971)"
            fill="url(#paint0_radial_576_139)"
          />
          <defs>
            <radialGradient
              id="paint0_radial_576_139"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(44.6282 64.8656) rotate(-81.7772) scale(43.3042)"
            >
              <stop offset="0.235577" stopColor="#FFC66A" />
              <stop offset="1" stopColor="#FF9D00" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      {/* Bottom Left Bubble */}
      <div
        style={{
          position: "absolute",
          right: "75vw",
          top: "40vh",
          zIndex: 1,
          pointerEvents: "none",
          animation: "floatBubble 8s ease-in-out infinite reverse",
        }}
      >
        <svg
          width="100"
          height="100"
          viewBox="0 0 142 142"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="71.1313"
            cy="71.2002"
            r="70.6516"
            transform="rotate(-152.147 71.1313 71.2002)"
            fill="url(#paint0_radial_576_146)"
          />
          <defs>
            <radialGradient
              id="paint0_radial_576_146"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(63.3983 56.2854) rotate(-82.1012) scale(56.2706)"
            >
              <stop offset="0.235577" stopColor="#FFC66A" />
              <stop offset="1" stopColor="#FF9D00" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <div
        style={{
          position: "absolute",
          right: "15vw",
          top: "10em",
          zIndex: 1,
          pointerEvents: "none",
          animation: "floatBubble 7s ease-in-out infinite",
        }}
      >
        <svg
          width="80"
          height="80"
          viewBox="0 0 126 126"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="63.2878"
            cy="63.3633"
            r="62.5132"
            transform="rotate(120.294 63.2878 63.3633)"
            fill="url(#paint0_radial_576_140)"
          />
          <defs>
            <radialGradient
              id="paint0_radial_576_140"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(79.495 54.4879) rotate(52.6082) scale(76.2538)"
            >
              <stop stopColor="#A8BDF4" />
              <stop offset="1" stopColor="#6288E7" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      {/* Logo */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 2,
          marginTop: "2em",
          position: "relative",
        }}
      >
        <img
          src="https://static.igem.wiki/teams/5556/home/logo.webp"
          alt="Cohera Logo"
          style={{
            width: "min(700px, 95vw)",
            maxWidth: 900,
            display: "block",
            background: "transparent",
          }}
        />
        {/* Tagline appears on scroll, centered below logo */}
        <div
          style={{
            marginTop: "1.5rem",
            marginLeft: "7em",
            fontSize: "1.5rem",
            fontWeight: 700,
            fontFamily: "Onest, Open Sans, Arial, sans-serif",
            textAlign: "center",
            zIndex: 3,
            opacity: showTagline ? 1 : 0,
            transform: showTagline
              ? "scale(1) translateY(0)"
              : "scale(0.7) translateY(30px)",
            transition: "opacity 0.7s, transform 0.7s",
            pointerEvents: "none",
            width: "100%",
            letterSpacing: "0.01em",
          }}
        >
          <span style={{ color: "#416E91" }}>Engineering unexpected </span>
          <span style={{ color: "#F9A825", fontWeight: 800 }}>
            connections.
          </span>
        </div>

        {/* Multicellularity section */}
        <div
          style={{
            width: "100vw",
            height: "50vh",
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            justifyContent: "center",
            margin: "3em 0 3em 0",
            opacity: showMultiText ? 1 : 0,
            transition: "opacity 0.7s ease",
          }}
        >
          {/* Left: Text */}
          <div
            style={{
              width: "50vw",
              minWidth: 320,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              fontSize: "42px",
              fontWeight: 500,
              fontFamily: "Onest, Open Sans, Arial, sans-serif",
              color: "#111",
              lineHeight: 1.2,
              padding: "2em 1em",
              opacity: showMultiText ? 1 : 0,
              transform: showMultiText ? "translateY(0)" : "translateY(40px)",
              transition: "opacity 0.7s, transform 0.7s",
            }}
          >
            Multicellularity is
            <br />
            the foundation that
            <br />
            makes complex life
            <br />
            possible.
          </div>
          {/* Right: Video */}
          <div
            style={{
              width: "50vw",
              minWidth: 320,
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              padding: "2em 1em",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                marginBottom: "5em",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <iframe
                title="McGill: neurons (2025)"
                width="100%"
                height="100%"
                src="https://video.igem.org/videos/embed/2kPgTY3xM8cQ4F3fVbiK4R?autoplay=1&loop=1&muted=1&controls=0&title=0&warningTitle=0"
                style={{
                  width: "177.8%", // 16:9 aspect ratio scaled to fill height
                  height: "100%",
                  position: "absolute",
                  top: "0%",
                  left: "-38.9%", // Center the wider iframe
                  border: "0px",
                  pointerEvents: "none",
                  objectFit: "contain",
                }}
                allow="autoplay; fullscreen"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
              ></iframe>
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 16,
                left: 0,
                width: "100%",
                textAlign: "center",
                zIndex: 1,
                fontFamily: "Onest",
                fontSize: "32px",
                fontWeight: 500,
              }}
            >
              pattern formation
            </div>
          </div>
        </div>

        <div
          style={{
            width: "100vw",
            height: "50vh",
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            justifyContent: "center",
            marginBottom: "10em",
            background: "#fefdf5",
            opacity: showMultiText ? 1 : 0,
            transition: "opacity 0.7s ease",
          }}
        >
          {/* Left: Video */}
          <div
            style={{
              width: "50vw",
              minWidth: 320,
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              padding: "2em 1em",
            }}
          >
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              <div
                style={{
                  width: "100%",
                  maxWidth: 600,
                  overflow: "hidden",
                  borderRadius: 8,
                  background: "#eee",
                  aspectRatio: "16/9",
                }}
              >
                <iframe
                  title="McGill: tcells (2025)"
                  src="https://video.igem.org/videos/embed/mRCBEQ7Aq3HXti5dV7Hjnt?autoplay=1&loop=1&muted=1&controls=0&title=0&warningTitle=0"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: "0px",
                    display: "block",
                    pointerEvents: "none",
                  }}
                  allow="autoplay; fullscreen"
                  sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                ></iframe>
              </div>
              <span
                style={{
                  fontFamily: "Onest",
                  fontSize: "32px",
                  fontWeight: 500,
                  display: "inline-block",
                  textAlign: "center",
                  width: "100%",
                }}
              >
                division of labour
              </span>
            </div>
          </div>
          {/* Right: Text */}
          <div
            style={{
              width: "50vw",
              minWidth: 320,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              fontSize: "42px",
              fontWeight: 500,
              fontFamily: "Onest, Open Sans, Arial, sans-serif",
              color: "#111",
              lineHeight: 1.2,
              padding: "2em 1em",
              opacity: showMultiText ? 1 : 0,
              transform: showMultiText ? "translateY(0)" : "translateY(40px)",
              transition: "opacity 0.7s, transform 0.7s",
            }}
          >
            It enables organisms
            <br />
            to achieve complexity <br />
            far beyond the reach
            <br />
            of a single cell.
          </div>
        </div>
        
      </div>
    </div>
  );
}
