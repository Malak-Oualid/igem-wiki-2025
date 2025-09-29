  // ...existing code for other bubbles...
  {/* Bottom Right Bubble (orange) - moved to end for visibility */}
  <div style={{ position: "absolute", right: "5vw", bottom: "8vh", zIndex: 10, pointerEvents: "none", animation: "floatBubble 7s ease-in-out infinite" }}>
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="60" fill="url(#orange_bottomright)" />
      <defs>
        <radialGradient id="orange_bottomright" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(80 40) rotate(52.6) scale(80)">
          <stop offset="0.23" stopColor="#FFC66A" />
          <stop offset="1" stopColor="#FF9D00" />
        </radialGradient>
      </defs>
    </svg>
  </div>
import React, { useRef, useEffect, useState } from "react";

export const FadeInCoheraSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (visible) {
      timeout = setTimeout(() => setShowText(true), 600);
    } else {
      setShowText(false);
    }
    return () => clearTimeout(timeout);
  }, [visible]);

  return (
    <div
      ref={ref}
      style={{
        width: "100vw",
        height: "100vh",
        minHeight: "100vh",
        minWidth: "100vw",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#25457a",
        position: "relative",
        margin: 0,
        padding: 0,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(60px)",
        transition: "opacity 1.2s cubic-bezier(.4,0,.2,1), transform 1.2s cubic-bezier(.4,0,.2,1)",
        overflow: "hidden",
      }}
    >
      {/* Bubbles and connecting line */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0 }}>
        {/* SVG line connecting bubbles */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 2 }}
        >
          {/* Lines connecting bubble centers (calculated from CSS positions and sizes) */}
          {/* Polyline connecting all bubbles except the bottom two orange bubbles to each other (no line between them) */}
          <polyline
            points="214,146 960,202 1776,168 1776,924 250,924 250,590 214,146"
            fill="none"
            stroke="#fff"
            strokeWidth="4.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {/* Downward arrow from bottom right bubble to bottom center */}
          <polygon points="960,1040 950,1025 970,1025" fill="#fff" opacity="0.7" />
          {/* Removed line connecting bottom two orange bubbles */}
        </svg>
  {/* Top Left Bubble (blue) */}
  <div style={{ position: "absolute", left: "8vw", top: "8vh", zIndex: 3, pointerEvents: "none", animation: "floatBubble 7s ease-in-out infinite" }}>
    <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="42" cy="42" r="42" fill="url(#paint0_radial_576_143)" />
      <defs>
        <radialGradient id="paint0_radial_576_143" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(52.8889 36.037) rotate(52.6082) scale(51.2318)"><stop stopColor="#A8BDF4" /><stop offset="1" stopColor="#6288E7" /></radialGradient>
      </defs>
    </svg>
  </div>

  {/* Top Right Bubble (blue) */}
  <div style={{ position: "absolute", right: "5vw", top: "10vh", zIndex: 3, pointerEvents: "none", animation: "floatBubble 8s ease-in-out infinite reverse" }}>
    <svg width="120" height="120" viewBox="0 0 108 108" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="54.097" cy="54.0971" r="53.3516" transform="rotate(-152.147 54.097 54.0971)" fill="url(#blue_topright)" />
      <defs>
        <radialGradient id="blue_topright" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(44.6282 64.8656) rotate(-81.7772) scale(43.3042)">
          <stop stopColor="#A8BDF4" />
          <stop offset="1" stopColor="#6288E7" />
        </radialGradient>
      </defs>
    </svg>
  </div>

  {/* Bottom Right Bubble (orange) */}
  <div style={{ position: "absolute", right: "5vw", top: "80%", zIndex: 3, pointerEvents: "none", animation: "floatBubble 8s ease-in-out infinite reverse" }}>
    <svg width="120" height="120" viewBox="0 0 108 108" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="54.097" cy="54.0971" r="53.3516" transform="rotate(-152.147 54.097 54.0971)" fill="url(#orange_bottomright2)" />
      <defs>
        <radialGradient id="orange_bottomright2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(44.6282 64.8656) rotate(-81.7772) scale(43.3042)">
          <stop offset="0.23" stopColor="#FFC66A" />
          <stop offset="1" stopColor="#FF9D00" />
        </radialGradient>
      </defs>
    </svg>
  </div>

  {/* Center Top Bubble (orange, above logo) */}
  <div style={{ position: "absolute", left: "50%", top: "15vh", transform: "translateX(-50%)", zIndex: 3, pointerEvents: "none", animation: "floatBubble 7s ease-in-out infinite" }}>
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="40" fill="url(#orange_center_top)" />
      <defs>
        <radialGradient id="orange_center_top" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(50 30) rotate(52.6) scale(60)">
          <stop offset="0.23" stopColor="#FFC66A" />
          <stop offset="1" stopColor="#FF9D00" />
        </radialGradient>
      </defs>
    </svg>
  </div>

  {/* Bottom Left Bubble (orange) */}
  <div style={{ position: "absolute", left: "10vw", top: "50vh", zIndex: 3, pointerEvents: "none", animation: "floatBubble 8s ease-in-out infinite reverse" }}>
    <svg width="100" height="100" viewBox="0 0 142 142" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="71.1313" cy="71.2002" r="70.6516" transform="rotate(-152.147 71.1313 71.2002)" fill="url(#paint0_radial_576_146)" />
      <defs>
        <radialGradient id="paint0_radial_576_146" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(63.3983 56.2854) rotate(-82.1012) scale(56.2706)"><stop offset="0.235577" stopColor="#FFC66A" /><stop offset="1" stopColor="#FF9D00" /></radialGradient>
      </defs>
    </svg>
  </div>
 
      </div>
      {/* Cohera logo and text */}
      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* Logo (use your own image if needed) */}
        <img 
          src="/mcgill/logo.png" 
          alt="Cohera Logo" 
          style={{ 
            width: 480, 
            maxWidth: '95vw', 
            marginBottom: 48, 
            marginTop: 12, 
            transition: 'width 0.7s cubic-bezier(.4,0,.2,1)',
          }} 
        />
        <div 
          style={{
            color: "#fff",
            fontSize: 32,
            fontWeight: 500,
            marginBottom: 16,
            fontFamily: 'Onest, Open Sans, Arial, sans-serif',
            textAlign: 'center',
            opacity: showText ? 1 : 0,
            transform: showText ? 'none' : 'translateY(40px)',
            transition: 'opacity 0.8s 0.1s cubic-bezier(.4,0,.2,1), transform 0.8s 0.1s cubic-bezier(.4,0,.2,1)',
          }}
        >
          a <span style={{ color: '#FFA726', fontWeight: 700 }}>new foundation</span> for
        </div>
        <div 
          style={{
            color: "#fff",
            fontSize: 64,
            fontWeight: 800,
            fontFamily: 'Onest, Open Sans, Arial, sans-serif',
            textAlign: 'center',
            letterSpacing: 0.5,
            lineHeight: 1.1,
            marginBottom: 18,
            opacity: showText ? 1 : 0,
            transform: showText ? 'none' : 'translateY(40px)',
            transition: 'opacity 0.8s 0.25s cubic-bezier(.4,0,.2,1), transform 0.8s 0.25s cubic-bezier(.4,0,.2,1)',
          }}
        >
          engineered <span style={{ color: '#FFA726' }}>multicellularity</span>
        </div>
        <div 
          style={{
            color: "#fff",
            fontSize: 22,
            fontWeight: 400,
            fontFamily: 'Onest, Open Sans, Arial, sans-serif',
            textAlign: 'center',
            maxWidth: 600,
            marginTop: 8,
            opacity: showText ? 1 : 0,
            transform: showText ? 'none' : 'translateY(40px)',
            transition: 'opacity 0.8s 0.4s cubic-bezier(.4,0,.2,1), transform 0.8s 0.4s cubic-bezier(.4,0,.2,1)',
          }}
        >
          {/* Add any additional text under the title here if needed */}
        </div>
      </div>
    </div>
  );
};