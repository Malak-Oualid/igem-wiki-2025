import React, { useRef, useEffect, useState } from "react";


export const AdhesionGrid: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = gridRef.current;
    if (!node) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={gridRef}
      style={{
        width: "100vw",
        minHeight: "70vh",
        background: "#fefdf5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "6em 0 7em 0",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr 1fr",
          rowGap: "7em",
          columnGap: "6em",
          width: "min(950px, 98vw)",
          background: "#fefdf5",
        }}
      >
        {/* Top Left */}
        <div className={`adhesion-fade-row adhesion-fade-row-1${visible ? " adhesion-fade-in" : ""}`} style={{ textAlign: "center", fontFamily: "Onest, Arial, sans-serif", fontWeight: 700, fontSize: 28, alignSelf: "center", lineHeight: 1.25 }}>
          Creates bonds strong<br />enough to resist heavy<br />agitation.
        </div>
        {/* Top Right */}
        <div className={`adhesion-fade-row adhesion-fade-row-1${visible ? " adhesion-fade-in" : ""}`} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img src="/mcgill/muscle.png" alt="muscle icon" style={{ width: 120, height: 120, opacity: 0.9 }} />
        </div>
        {/* Bottom Left */}
        <div className={`adhesion-fade-row adhesion-fade-row-2${visible ? " adhesion-fade-in" : ""}`} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img src="/mcgill/refresh.png" alt="refresh icon" style={{ width: 100, height: 100, opacity: 0.9 }} />
        </div>
        {/* Bottom Right */}
        <div className={`adhesion-fade-row adhesion-fade-row-2${visible ? " adhesion-fade-in" : ""}`} style={{ textAlign: "center", fontFamily: "Onest, Arial, sans-serif", fontWeight: 700, fontSize: 28, alignSelf: "center", lineHeight: 1.25 }}>
          Allows for adhesion<br />with flexibility
        </div>
        {/* Lower Left Text */}
        <div className={`adhesion-fade-row adhesion-fade-row-3${visible ? " adhesion-fade-in" : ""}`} style={{ textAlign: "center", fontFamily: "Onest, Arial, sans-serif", fontWeight: 700, fontSize: 28, alignSelf: "center", lineHeight: 1.25 }}>
          Connects diverse<br />organisms
        </div>
        {/* Lower Right Icon */}
        <div className={`adhesion-fade-row adhesion-fade-row-3${visible ? " adhesion-fade-in" : ""}`} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img src="/mcgill/network.png" alt="network icon" style={{ width: 120, height: 120, opacity: 0.9 }} />
        </div>
      </div>
    </div>
  );
};

// Fade-in effect styles
const style = document.createElement('style');
style.innerHTML = `
.adhesion-fade-row {
  opacity: 0;
  transform: translateY(40px);
}
.adhesion-fade-in {
  animation: fadeInUpAdhesion 1.1s forwards;
}
.adhesion-fade-row-1.adhesion-fade-in { animation-delay: 0.1s; }
.adhesion-fade-row-2.adhesion-fade-in { animation-delay: 0.5s; }
.adhesion-fade-row-3.adhesion-fade-in { animation-delay: 0.9s; }
@keyframes fadeInUpAdhesion {
  to {
    opacity: 1;
    transform: none;
  }
}
`;
if (typeof window !== 'undefined' && !document.head.querySelector('style[data-adhesion-fade]')) {
  style.setAttribute('data-adhesion-fade', 'true');
  document.head.appendChild(style);
}
