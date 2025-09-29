import { useEffect, useState, useRef } from "react";
import { FadeInCoheraSection } from "../components/FadeInCoheraSection";
import { AdhesionGrid } from "../components/AdhesionGrid";
import { NatureEngineeringSection } from "../components/NatureEngineeringSection";
import { CellsBecomeBricksSection } from "../components/CellsBecomeBricksSection";

export function Home() {
  return <HomeHero />;
}

function HomeHero() {
  // Video refs for both eiffel videos
  const eifellRef = useRef<HTMLVideoElement | null>(null);
  const eifell2Ref = useRef<HTMLVideoElement | null>(null);
  const eifellSectionRef = useRef<HTMLDivElement | null>(null);
  const [showEiffelText, setShowEiffelText] = useState(false);
  const [videoInView, setVideoInView] = useState(false);
  
  // Control which video plays based on text state and visibility
  useEffect(() => {
    const video1 = eifellRef.current;
    const video2 = eifell2Ref.current;
    
    if (!videoInView) {
      // Pause both videos when not in view
      if (video1) video1.pause();
      if (video2) video2.pause();
    } else if (showEiffelText) {
      // Play eiffel2.mov when text changes
      if (video2) video2.play();
      if (video1) video1.pause();
    } else {
      // Play eiffel.mov when original text is showing
      if (video1) video1.play();
      if (video2) video2.pause();
    }
  }, [showEiffelText, videoInView]);

  // Intersection Observer for video visibility
  useEffect(() => {
    const section = eifellSectionRef.current;
    if (!section) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        setVideoInView(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Scroll-based text change logic with optimized performance
  useEffect(() => {
    let ticking = false;
    
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const section = eifellSectionRef.current;
          if (!section || !videoInView) {
            ticking = false;
            return;
          }
          
          const rect = section.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          
          // Change text when video section is more than halfway up the screen
          if (rect.top < windowHeight * 0.3) {
            setShowEiffelText(true);
          } else {
            setShowEiffelText(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [videoInView]);

  const [showTagline, setShowTagline] = useState(false);
  const [showMultiText, setShowMultiText] = useState(false);
  useEffect(() => {
    if (window.scrollY > 60) setShowTagline(true);
    if (window.scrollY > 300) setShowMultiText(true);
    const onScroll = () => {
      if (window.scrollY > 60) setShowTagline(true);
      if (window.scrollY > 300) setShowMultiText(true);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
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
        marginLeft: "calc(50% - 50vw)",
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
        {/* Example SVG, replace with your provided SVG if needed */}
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
              <stop stop-color="#A8BDF4" />
              <stop offset="1" stop-color="#6288E7" />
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
          src="/mcgill/logo.png"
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
          <span style={{ color: "#416E91", fontWeight: 800 }}>unexpected </span>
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
              fontWeight: 600,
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
            <video
              autoPlay
              loop
              muted
              playsInline
              style={{
                width: "100%",
                height: "100%",
                marginBottom: "5em",
              }}
            >
              <source src="/mcgill/neurons2.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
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
                  maxWidth: 500,
                  overflow: "hidden",
                  borderRadius: 8,
                  background: "#eee",
                }}
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{
                    width: "100%",
                    height: 300,
                    objectFit: "cover",
                    transform: "scale(1.35)",
                    display: "block",
               
                   
                  }}
                >
                  <source src="/mcgill/tcells.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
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
              fontWeight: 600,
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
        
        {/* Combined text and video section that matches your screenshots */}
        <div
          ref={eifellSectionRef}
          style={{
            width: "100vw",
            minHeight: "80vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            margin: "6em 0 0 0",
            background: "#fefdf5",
            position: "relative",
            padding: "4em 2em",
          }}
        >
          {/* First state: Triangle + original text */}
          <div
            style={{
              opacity: !showEiffelText ? 1 : 0,
              transition: "opacity 0.3s ease-out",
              position: "absolute",
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            <p
              style={{
                color: "#000",
                fontFamily: "Onest",
                fontSize: "24px",
                fontWeight: 600,
                textAlign: "center",
                marginBottom: "2em",
                maxWidth: "600px",
              }}
            >
              To achieve this, cells in nature require strength to retain function...
            </p>
            <div style={{ margin: "2em 0" }}>
              <video
                ref={eifellRef}
                src="/mcgill/eiffel.mov"
                muted
                playsInline
                style={{
                  width: "200px",
                  height: "200px",
                  objectFit: "contain",
                }}
              >
                <source src="/mcgill/eiffel.mov" type="video/quicktime" />
                <source src="/mcgill/eiffel.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <p
              style={{
                color: "#000",
                fontFamily: "Onest",
                fontSize: "18px",
                fontWeight: 400,
                textAlign: "center",
                marginTop: "2em",
                maxWidth: "600px",
              }}
            >
              ...and flexibility to change and adapt.
            </p>
          </div>

          {/* Second state: Eiffel + new text */}
          <div
            style={{
              opacity: showEiffelText ? 1 : 0,
              transition: "opacity 0.3s ease-out",
              position: "absolute",
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            <p
              style={{
                color: "#000",
                fontFamily: "Onest",
                fontSize: "24px",
                fontWeight: 600,
                textAlign: "center",
                marginBottom: "2em",
                maxWidth: "600px",
              }}
            >
              however, current methods fall short of the standard nature sets
            </p>
            <div style={{ margin: "2em 0" }}>
              <video
                ref={eifell2Ref}
                src="/mcgill/eiffel2.mov"
                muted
                playsInline
                style={{
                  width: "200px",
                  height: "200px",
                  objectFit: "contain",
                }}
              >
                <source src="/mcgill/eiffel2.mov" type="video/quicktime" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </div>
 
      <p
        style={{
          color: "#000",
          textAlign: "center",
          fontFamily: "Onest",
          fontSize: "52px",
          fontStyle: "normal",
          fontWeight: 600,
          lineHeight: "normal",
          opacity: !showEiffelText ? 1 : 0,
          transition: "opacity 0.3s ease-out",
          marginTop: "4em",
        }}
      >
        ...and flexibility to change and adapt.{" "}
      </p>
      <p
        style={{
          color: "#000",
          textAlign: "center",
          fontFamily: "Onest",
          fontSize: "52px",
          fontStyle: "normal",
          fontWeight: 600,
          lineHeight: "normal",
          marginTop: "6em",
        }}
      >
        Imagine a tool that could harness the full potential of cell-cell adhesion…
      </p>

  {/* Fade-in Cohera section */}
  <FadeInCoheraSection />
  {/* Adhesion grid section (4-square visual) */}
  <AdhesionGrid />
  <NatureEngineeringSection />
  <CellsBecomeBricksSection />
    </div>
  );
}
