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
 Cohera enables us to bring the power of multicellularity to diverse fields of synthetic biology.      </div>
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
          { 
            src: "https://static.igem.wiki/teams/5556/home/field1.webp", 
            alt: "Field 1",
            text: "Manufacturing"
          },
          { 
            src: "https://static.igem.wiki/teams/5556/home/field2.webp", 
            alt: "Field 2",
            text: "Healthcare"
          },
          { 
            src: "https://static.igem.wiki/teams/5556/home/field3.webp", 
            alt: "Field 3",
            text: "Environment"
          }
        ].map((item, index) => (
          <div
            key={index}
            style={{
              width: 300,
              height: 300,
              perspective: "1000px",
              cursor: "pointer",
            }}
            onMouseEnter={() => setHoveredImage(index)}
            onMouseLeave={() => setHoveredImage(null)}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
                transformStyle: "preserve-3d",
                transition: "transform 0.6s ease-in-out",
                transform: hoveredImage === index ? "rotateY(180deg)" : "rotateY(0deg)",
                boxShadow: hoveredImage === index 
                  ? "0 20px 40px rgba(0, 0, 0, 0.3)"
                  : "0 8px 24px rgba(0, 0, 0, 0.2)",
              }}
            >
              {/* Front of card - Image */}
              <div
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  backfaceVisibility: "hidden",
                  borderRadius: "12px",
                  overflow: "hidden",
                }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              
              {/* Back of card - Text */}
              <div
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  background: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
                  borderRadius: "12px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "2rem",
                  color: "#ffffff",
                  fontFamily: "Onest, Arial, sans-serif",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    lineHeight: 1.4,
                    whiteSpace: "pre-line",
                  }}
                >
                  {item.text}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
