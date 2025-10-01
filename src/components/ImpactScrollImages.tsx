import React, { useEffect, useRef, useState } from "react";

export const ImpactScrollImages: React.FC<{
  images: string[];
  height?: number;
}> = ({ images, height = 350 }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Listen to horizontal scroll to update activeIndex
  useEffect(() => {
    const onScroll = () => {
      const el = scrollRef.current;
      if (!el) return;
      const scrollLeft = el.scrollLeft;
      const width = el.offsetWidth;
      const idx = Math.round(scrollLeft / width);
      setActiveIndex(Math.min(Math.max(idx, 0), images.length - 1));
    };
    const el = scrollRef.current;
    if (el) el.addEventListener("scroll", onScroll);
    return () => {
      if (el) el.removeEventListener("scroll", onScroll);
    };
  }, [images.length]);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 900,
        margin: "0 auto 2em auto",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        ref={scrollRef}
        style={{
          display: "flex",
          flexDirection: "row",
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          width: "100%",
          minWidth: "100%",
          height,
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          alignItems: "center",
          justifyContent: "flex-start",
        }}
        className="impact-horizontal-scroll"
      >
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`Impact Step ${i + 1}`}
            style={{
              width: "100%",
              minWidth: "100%",
              maxWidth: 900,
              height: "100%",
              objectFit: "contain",
              flex: "0 0 100%",
              scrollSnapAlign: "center",
              pointerEvents: "none",
              userSelect: "none",
              display: "block",
              margin: "0 auto",
            }}
          />
        ))}
      </div>
      {/* Navigation bubbles */}
      <div
        style={{
          marginTop: 24,
          display: "flex",
          flexDirection: "row",
          gap: 16,
          zIndex: 10,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {images.map((_, i) => (
          <div
            key={i}
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              background: i === activeIndex ? "#416E91" : "#dbeafe",
              border: i === activeIndex ? "2px solid #416E91" : "2px solid #dbeafe",
              boxShadow: i === activeIndex ? "0 0 0 2px #fff" : undefined,
              transition: "background 0.3s, border 0.3s",
            }}
          />
        ))}
      </div>
      {/* Hide scrollbar with CSS */}
      <style>{`
        .impact-horizontal-scroll::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};
