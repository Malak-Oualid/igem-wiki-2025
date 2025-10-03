import React, { useState, useEffect, useRef } from "react";


export const NatureEngineeringSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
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
        background: "#25457a",
        padding: "4em 0 5em 0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(100px)",
        transition: "opacity 1.5s ease, transform 1.5s ease",
      }}
    >
      <div
        style={{
          color: "#fff",
          fontFamily: "Onest, Arial, sans-serif",
          fontWeight: 700,
          fontSize: 28,
          textAlign: "center",
          marginBottom: "2.5em",
          maxWidth: 900,
          lineHeight: 1.25,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(50px)",
          transition: "opacity 1.2s ease, transform 1.2s ease",
          transitionDelay: isVisible ? "0.5s" : "0s",
        }}
      >
        This enables us to bring nature's engineering powers to diverse<br />fields of synthetic biology.
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "5em",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(60px)",
          transition: "opacity 1.5s ease, transform 1.5s ease",
          transitionDelay: isVisible ? "1s" : "0s",
        }}
      >
        {[
          { src: "https://static.igem.wiki/teams/5556/home/field1.webp", alt: "Field 1" },
          { src: "https://static.igem.wiki/teams/5556/home/field2.webp", alt: "Field 2" },
          { src: "https://static.igem.wiki/teams/5556/home/field3.webp", alt: "Field 3" }
        ].map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.alt}
            style={{
              width: 300,
              height: 300,
              objectFit: "cover",
        
              transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              transform: hoveredImage === index ? "scale(1.05) translateY(-8px)" : "scale(1)",
              boxShadow: hoveredImage === index 
                ? "0 20px 40px rgba(0, 0, 0, 0.3), 0 0 0 4px rgba(255, 255, 255, 0.1)"
                : "0 8px 24px rgba(0, 0, 0, 0.2)",
              cursor: "pointer",
              filter: hoveredImage === index ? "brightness(1.1)" : "brightness(1)",
            }}
            onMouseEnter={() => setHoveredImage(index)}
            onMouseLeave={() => setHoveredImage(null)}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = "scale(0.98) translateY(-6px)";
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = hoveredImage === index 
                ? "scale(1.05) translateY(-8px)" 
                : "scale(1)";
            }}
          />
        ))}
      </div>
    </div>
  );
};
