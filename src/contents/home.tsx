import { useEffect, useState } from "react";
import { FadeInCoheraSection } from "../components/FadeInCoheraSection";
import { AdhesionGrid } from "../components/AdhesionGrid";
import { AdhesionGridDuplicate } from "../components/AdhesionGridDuplicate";
import { ProblemStatement } from "../components/ProblemStatement";
import { NatureEngineeringSection } from "../components/NatureEngineeringSection";
import { CellsBecomeBricksSection } from "../components/CellsBecomeBricksSection";
import { BubbleNavHome } from "../components/BubbleNavHome";
import { EiffelSection } from "../components/EiffelSection";
import { HomeSlider } from "../components/HomeSlider";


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
  <section style={{ scrollSnapAlign: "start", height: "100vh", width: "100vw", background: "#FEFDF5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}>
        <HomeHero />
      </section>
      <section style={{ scrollSnapAlign: "start", height: "100vh", width: "100vw", background: "#FEFDF5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <HomeSlider />
      </section>
      <EiffelSection />
      <section style={{ scrollSnapAlign: "start", minHeight: "100vh", width: "100vw", background: "#FEFDF5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <ProblemStatement />
      </section>
      <section style={{ scrollSnapAlign: "start", minHeight: "100vh", width: "100vw", background: "#FEFDF5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <FadeInCoheraSection />
      </section>
      <section style={{ scrollSnapAlign: "start", minHeight: "100vh", width: "100vw", background: "#FEFDF5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <AdhesionGrid />
      </section>
      <section style={{ scrollSnapAlign: "start", minHeight: "100vh", width: "100vw", background: "#FEFDF5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <AdhesionGridDuplicate />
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
  const [showLogo, setShowLogo] = useState(false);
  const [showTagline, setShowTagline] = useState(false);
 
  

  useEffect(() => {
    // Show logo first
    const logoTimeout = setTimeout(() => setShowLogo(true), 100);
    // Show tagline after logo appears
    const taglineTimeout = setTimeout(() => setShowTagline(true), 600);
    return () => {
      clearTimeout(logoTimeout);
      clearTimeout(taglineTimeout);
 
    };
  }, []);
  
  return (
    <>
    {/* Logo */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "-15rem",
          marginRight: "10rem",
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
            opacity: showLogo ? 1 : 0,
            transform: showLogo
              ? "scale(1) translateY(0)"
              : "scale(0.8) translateY(20px)",
            transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
          }}
        />
        {/* Tagline appears on scroll, centered below logo */}
        <div
          style={{
            marginTop: "2rem",
            fontSize: "1.5rem",
            fontWeight: 700,
            fontFamily: "Onest, Open Sans, Arial, sans-serif",
            textAlign: "center",
          
            opacity: showTagline ? 1 : 0,
            transform: showTagline
              ? "scale(1) translateY(0)"
              : "scale(0.7) translateY(30px)",
            transition: "opacity 0.7s, transform 0.7s",
            pointerEvents: "none",
            width: "100%",
            marginLeft: "20rem",
            
          }}
        >
          <span style={{ color: "#416E91" }}>Engineering unexpected </span>
          <span style={{ color: "#F9A825", fontWeight: 800 }}>
            connections.
          </span>
        </div>

      
        
      </div>
    
      {/* Bubbles placed around the logo, never behind or on top */}
      {/* Top Left Bubble */}
      <div
        style={{
          position: "absolute",
          left: "5vw",
          top: "10vh",
         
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
          right: "85vw",
          top: "40vh",
    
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
          pointerEvents: "none",
          animation: "floatBubble 7s ease-in-out infinite",
        }}
      >
        <svg
          width="100"
          height="100"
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
      
      {/* Bottom Right Bubble */}
      <div
        style={{
          position: "absolute",
          right: "10vw",
          bottom: "15vh",
          pointerEvents: "none",
          animation: "floatBubble 9s ease-in-out infinite",
        }}
      >
        <svg
          width="180"
          height="120"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="42" cy="42" r="42" fill="url(#paint0_radial_576_144)" />
          <defs>
            <radialGradient
              id="paint0_radial_576_144"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(52.8889 36.037) rotate(52.6082) scale(51.2318)"
            >
              <stop stopColor="#FFC66A" />
              <stop offset="1" stopColor="#FF9D00" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      
      {/* Top Center Bubble */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "12vh",
          transform: "translateX(-50%)",
          pointerEvents: "none",
          animation: "floatBubble 6s ease-in-out infinite reverse",
        }}
      >
        <svg
          width="100"
          height="100"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="42" cy="42" r="42" fill="url(#paint0_radial_576_145)" />
          <defs>
            <radialGradient
              id="paint0_radial_576_145"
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
      

       <div
        style={{
          position: "absolute",
          left: "20%",
          top: "70vh",
          transform: "translateX(-50%)",
          pointerEvents: "none",
          animation: "floatBubble 6s ease-in-out infinite reverse",
        }}
      >
        <svg
          width="100"
          height="100"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="42" cy="42" r="42" fill="url(#paint0_radial_576_145)" />
          <defs>
            <radialGradient
              id="paint0_radial_576_145"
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
      
      {/* Bottom Center Bubble */}
      <div
        style={{
          position: "absolute",
          left: "30%",
          bottom: "10vh",
          pointerEvents: "none",
          animation: "floatBubble 8s ease-in-out infinite",
        }}
      >
        <svg
          width="70"
          height="70"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="42" cy="42" r="42" fill="url(#paint0_radial_576_146)" />
          <defs>
            <radialGradient
              id="paint0_radial_576_146"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(52.8889 36.037) rotate(52.6082) scale(51.2318)"
            >
              <stop stopColor="#FFC66A" />
              <stop offset="1" stopColor="#FF9D00" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      
      {/* Right Side Bubble */}
      <div
        style={{
          position: "absolute",
          right: "3vw",
          top: "30vh",
          pointerEvents: "none",
          animation: "floatBubble 7.5s ease-in-out infinite reverse",
        }}
      >
        <svg
          width="45"
          height="45"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="42" cy="42" r="42" fill="url(#paint0_radial_576_147)" />
          <defs>
            <radialGradient
              id="paint0_radial_576_147"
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
      
      </>
   
  );
}


