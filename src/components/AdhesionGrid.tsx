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
        height: "100vh",
        background: "#fefdf5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "4em 0",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          rowGap: "3em",
          columnGap: "4em",
          width: "min(1000px, 90vw)",
          height: "min(600px, 80vh)",
          background: "#fefdf5",
        }}
      >
        {/* Top Left */}
        <div className={`adhesion-fade-row adhesion-fade-row-1${visible ? " adhesion-fade-in" : ""}`} style={{ textAlign: "center", fontFamily: "Onest, Arial, sans-serif", fontWeight: 700, fontSize: 24, alignSelf: "center", lineHeight: 1.25 }}>
          Bonds strong <br />enough to withstand<br />agitation
        </div>
        {/* Top Right */}
        <div className={`adhesion-fade-row adhesion-fade-row-1${visible ? " adhesion-fade-in" : ""}`} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <video 
            width="280" 
            height="157" 
            autoPlay 
            loop 
            muted 
            playsInline
            style={{border: "0px"}}
          >
            <source src="

https://static.igem.org/peertube/streaming-playlists/hls/9aca0fa1-f627-4750-855e-359f1afd7526/3fcab762-159b-4e99-ada5-ebf20afb7623-1080-fragmented.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        {/* Bottom Left */}
        <div className={`adhesion-fade-row adhesion-fade-row-1${visible ? " adhesion-fade-in" : ""}`} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <video 
            width="280" 
            height="157" 
            autoPlay 
            loop 
            muted 
            playsInline
            style={{border: "0px"}}
          >
            <source src="https://static.igem.org/peertube/streaming-playlists/hls/7d6b9c9b-e53e-4f88-8f4e-0250ac26ab86/2b3e25f7-490f-4944-bbb2-ef181ce2312c-240-fragmented.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        {/* Bottom Right */}
        <div className={`adhesion-fade-row adhesion-fade-row-2${visible ? " adhesion-fade-in" : ""}`} style={{ textAlign: "center", fontFamily: "Onest, Arial, sans-serif", fontWeight: 700, fontSize: 24, alignSelf: "center", lineHeight: 1.25 }}>
          Fine-tuned control<br />and flexibility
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
