import React, { useRef, useEffect, useState } from "react";

export const ProblemStatement: React.FC = () => {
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
          gridTemplateColumns: "1fr",
          gridTemplateRows: "1fr 1fr",
          rowGap: "3em",
          columnGap: "4em",
          width: "min(1000px, 90vw)",
          height: "min(600px, 80vh)",
          background: "#fefdf5",
        }}
      >
        {/* Top */}
        <div
          className={`adhesion-fade-row adhesion-fade-row-1${visible ? " adhesion-fade-in" : ""}`}
          style={{
            textAlign: "center",
            fontFamily: "Onest, Arial, sans-serif",
            fontWeight: 900,
            fontSize: 30,
            alignSelf: "center",
            lineHeight: 1.25,
          }}
        >
          <b>
            Nature generates remarkable assemblies, but synthetic biologists
            currently cannot engineer such cellular cooperation.
          </b>
        </div>
        {/* Bottom Right */}
        <div
          className={`adhesion-fade-row adhesion-fade-row-2${visible ? " adhesion-fade-in" : ""}`}
          style={{
            textAlign: "center",
            fontFamily: "Onest, Arial, sans-serif",
            fontWeight: 700,
            fontSize: 30,
            alignSelf: "center",
            lineHeight: 1.25,
          }}
        >
          Imagine a tool that could harness the full potential of cell-cell
          adhesion…
        </div>
      </div>
    </div>
  );
};

// Fade-in effect styles
const style = document.createElement("style");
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
if (
  typeof window !== "undefined" &&
  !document.head.querySelector("style[data-adhesion-fade]")
) {
  style.setAttribute("data-adhesion-fade", "true");
  document.head.appendChild(style);
}
