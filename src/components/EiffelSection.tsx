// Fade-in animation keyframes injection
if (typeof window !== 'undefined' && !document.getElementById('fade-in-keyframes')) {
  const style = document.createElement('style');
  style.id = 'fade-in-keyframes';
  style.innerHTML = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(32px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);
}

const fadeInStyle = {
  animation: 'fadeIn 1.2s ease',
  opacity: 1,
  transition: 'opacity 0.5s',
};

import React, { useRef, useEffect, useState } from "react";

export const EiffelSection: React.FC = () => {
  const eifellRef = useRef<HTMLIFrameElement>(null);
  const [showText1, setShowText1] = useState(false);
  const [showText2, setShowText2] = useState(false);

  // Iframe autoplays via URL parameters
  useEffect(() => {
    // No manual play needed for iframe with autoplay=1
  }, []);

  // Show/hide text based on which section is in view (iframes autoplay via URL params)
  useEffect(() => {
    const section1 = document.getElementById("eiffel-section-1");
    const section2 = document.getElementById("eiffel-section-2");
    if (!section1 || !section2) return;
    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === section1) {
            if (entry.isIntersecting) {
              setShowText1(true);
            } else {
              setShowText1(false);
            }
          } else if (entry.target === section2) {
            if (entry.isIntersecting) {
              setShowText2(true);
            } else {
              setShowText2(false);
            }
          }
        });
      },
      { threshold: 0.6 }
    );
    observer.observe(section1);
    observer.observe(section2);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <section
        id="eiffel-section-1"
        style={{
          width: "100vw",
          minHeight: "100vh",
          height: "100vh",
          background: "#fefdf5",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 2em",
          position: "relative",
          scrollSnapAlign: "start",
          scrollSnapStop: "always",
        }}
      >
        <div
          style={{
            color: "#274F89",
            textAlign: "center",
            fontFamily: "Onest",
            fontSize: "2rem",
            fontStyle: "normal",
            fontWeight: 600,
            lineHeight: "1.2",
            marginBottom: "1em",
            maxWidth: 900,
            padding: "0 1em",
            ...(showText1 ? fadeInStyle : { opacity: 0 }),
          }}
        >
          In nature, cell-cell adhesion is a prerequisite for many key biological interactions.
        </div>
        <p
          style={{
            color: "#000",
            fontFamily: "Onest",
            fontSize: 24,
            fontWeight: 500,
            textAlign: "left",
            marginBottom: "0.5em",
            maxWidth: 900,
            padding: "0 1em",
            ...(showText1 ? fadeInStyle : { opacity: 0 }),
          }}
        >
          Cellular networks exhibit <span style={{ fontWeight: 700 }}>stability </span> to retain function...
        </p>
        <div style={{ margin: "0.5em 0" }}>
          <iframe
            ref={eifellRef}
            src="https://video.igem.org/videos/embed/fz3cDTv5BSUBSDgfuxJgTN?autoplay=1&loop=1&muted=1&controls=0&title=0&warningTitle=0"
            allow="fullscreen"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
            style={{
              width: 300,
              height: 320,
              objectFit: "contain",
              border: "0px",
            }}
          />
        </div>
        <p
          style={{
            color: "#000",
            fontFamily: "Onest",
            fontSize: 24,
            fontWeight: 500,
            textAlign: "right",
            marginTop: "0.5em",
            maxWidth: 900,
            padding: "0 1em",
            ...(showText1 ? fadeInStyle : { opacity: 0 }),
          }}
        >
          ...and <span style={{ fontWeight: 700 }}>flexibility</span> to change and adapt.
        </p>
       
  </section>
  <section
        id="eiffel-section-2"
        style={{
          width: "100vw",
          minHeight: "100vh",
          height: "100vh",
          background: "#fefdf5",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 2em",
          position: "relative",
          scrollSnapAlign: "start",
          scrollSnapStop: "always",
        }}
      >
        <p
          style={{
            color: "#000",
            fontFamily: "Onest",
            fontSize: 24,
            fontWeight: 500,
            textAlign: "center",
            
            maxWidth: 900,
            ...(showText2 ? fadeInStyle : { opacity: 0 }),
          }}
        >
          However,<span style={{ fontWeight: 700 }}> current synthetic adhesion methods fall short </span>of the standard nature sets.
        </p>
        <div style={{ margin: "2em 0" }}>
          <iframe 
            title="McGill: eiffel2 (2025)" 
            width="582" 
            height="400" 
            src="https://video.igem.org/videos/embed/2Ahfh37cQF6pMnvZsMpniV?autoplay=1&loop=1&muted=1&controls=0&title=0&warningTitle=0&start=1s" 
            style={{border: "0px"}} 
            allow="fullscreen" 
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
          />
        </div>
      </section>
    </>
  );
};
