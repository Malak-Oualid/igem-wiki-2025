import { useEffect, useState, useRef } from "react";

export function Home() {
  return <HomeHero />;
}

function HomeHero() {
  // Intersection Observer for eifell.mov
  const eifellRef = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const video = eifellRef.current;
    if (!video) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play();
        } else {
          video.pause();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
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
          right: "10vw",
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
          left: "60vw",
          bottom: "35vh",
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
                    borderRadius: 8,
                    background: "#eee",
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
        <p
          style={{
            color: "#000",
            fontFamily: "Onest",
            fontSize: "42px",
            fontStyle: "normal",
            fontWeight: 600,
            lineHeight: "normal",
          }}
        >
          To achieve this, cells in nature require strength to retain function...
        </p>

        {/* Eifell.mov video section - plays only when in view, no side borders or controls */}
        <div
          style={{
            width: "100vw",
            height: "60vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            margin: "6em 0 0 0",
            background: "#fefdf5",
          }}
        >
          <video
            ref={eifellRef}
            src="/mcgill/eiffel.mov"
            muted
            playsInline
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              border: "none",
              background: "#fefdf5",
              display: "block",
              margin: 0,
              boxShadow: "none",
            }}
          />
        </div>
      </div>
      </div>
  );
}
