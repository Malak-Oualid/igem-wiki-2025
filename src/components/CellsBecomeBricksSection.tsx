import React, { useRef, useEffect, useState } from "react";

import "../styles/cellsBecomeBricks.css";

export const CellsBecomeBricksSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      style={{
        width: "100vw",
  height: "auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
  justifyContent: "flex-start",
  position: "relative",
  paddingTop: "2em",
  overflow: "visible",
  background: "#FEFDF5",
      }}
    >
      {/* Decorative icons/arrows with fly/zoom animation */}
      <img
        src="https://static.igem.wiki/teams/5556/home/arrow-blue.webp"
        alt="arrow blue"
        className={`cbb-fly cbb-fly-blue${visible ? " cbb-fly-in" : ""}`}
        style={{ width: 110, height: 110 }}
      />
      <img
        src="https://static.igem.wiki/teams/5556/home/arrow-orange.webp"
        alt="arrow orange"
        className={`cbb-fly cbb-fly-orange${visible ? " cbb-fly-in" : ""}`}
        style={{ width: 115, height: 120 }}
      />
      <img
        src="https://static.igem.wiki/teams/5556/home/arrow-red.svg"
        alt="arrow red"
        className={`cbb-fly cbb-fly-red${visible ? " cbb-fly-in" : ""}`}
        style={{ width: 130, height: 130 }}
      />
      <img
        src="https://static.igem.wiki/teams/5556/home/arrow-cyan.webp"
        alt="arrow cyan"
        className={`cbb-fly cbb-fly-cyan${visible ? " cbb-fly-in" : ""}`}
        style={{ width: 200, height: 200 }}
      />

      <div
        style={{
          color: "#111",
          fontFamily: "Onest, Arial, sans-serif",
          fontWeight: 600,
          fontSize: 48,
          textAlign: "center",
          lineHeight: 1.3,
        width: "100%",
          position: "relative",
          zIndex: 10,
          marginTop: 0,
        }}
      >
        With Cohera, entire <b>cells become bricks</b>,<br />
        expanding the toolbox for cellular architects.
      </div>
    </div>
  );
};
