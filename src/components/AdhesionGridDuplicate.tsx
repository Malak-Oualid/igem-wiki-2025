import React, { useRef, useEffect, useState } from "react";

export const AdhesionGridDuplicate: React.FC = () => {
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
        <div className={`adhesion-duplicate-fade-row adhesion-duplicate-fade-row-1${visible ? " adhesion-duplicate-fade-in" : ""}`} style={{ textAlign: "center", fontFamily: "Onest, Arial, sans-serif", fontWeight: 700, fontSize: 24, alignSelf: "center", lineHeight: 1.25 }}>
          Diversity <br />of organisms<br />
        </div>
        {/* Top Right */}
        <div className={`adhesion-duplicate-fade-row adhesion-duplicate-fade-row-1${visible ? " adhesion-duplicate-fade-in" : ""}`} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <video 
            width="280" 
            height="157" 
            autoPlay 
            loop 
            muted 
            playsInline
            style={{border: "0px"}}
          >
            <source src="https://static.igem.org/peertube/streaming-playlists/hls/03773443-d763-473b-9f26-882026771e05/c68bc079-e92e-43ab-8e5a-ad0f5c143b5f-240-fragmented.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        {/* Bottom Left */}
        <div className={`adhesion-duplicate-fade-row adhesion-duplicate-fade-row-1${visible ? " adhesion-duplicate-fade-in" : ""}`} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <video 
            width="280" 
            height="157" 
            autoPlay 
            loop 
            muted 
            playsInline
            style={{border: "0px"}}
          >
            <source src="https://static.igem.org/peertube/streaming-playlists/hls/d65c567f-a9f4-4d41-92b0-09b215bd21b6/96efa115-e522-463e-93db-151d500e26f4-240-fragmented.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        {/* Bottom Right */}
        <div className={`adhesion-duplicate-fade-row adhesion-duplicate-fade-row-2${visible ? " adhesion-duplicate-fade-in" : ""}`} style={{ textAlign: "center", fontFamily: "Onest, Arial, sans-serif", fontWeight: 700, fontSize: 24, alignSelf: "center", lineHeight: 1.25 }}>
          Improved adhesion<br />foundations
        </div>
      </div>
    </div>
  );
};

// Fade-in effect styles with unique class names
const style = document.createElement('style');
style.innerHTML = `
.adhesion-duplicate-fade-row {
  opacity: 0;
  transform: translateY(40px);
}
.adhesion-duplicate-fade-in {
  animation: fadeInUpAdhesionDuplicate 1.1s forwards;
}
.adhesion-duplicate-fade-row-1.adhesion-duplicate-fade-in { animation-delay: 0.1s; }
.adhesion-duplicate-fade-row-2.adhesion-duplicate-fade-in { animation-delay: 0.5s; }
.adhesion-duplicate-fade-row-3.adhesion-duplicate-fade-in { animation-delay: 0.9s; }
@keyframes fadeInUpAdhesionDuplicate {
  to {
    opacity: 1;
    transform: none;
  }
}
`;
if (typeof window !== 'undefined' && !document.head.querySelector('style[data-adhesion-duplicate-fade]')) {
  style.setAttribute('data-adhesion-duplicate-fade', 'true');
  document.head.appendChild(style);
}