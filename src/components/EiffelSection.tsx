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
  const eifellRef = useRef<HTMLVideoElement>(null);
  const eifell2Ref = useRef<HTMLVideoElement>(null);
  const [showText1, setShowText1] = useState(false);
  const [showText2, setShowText2] = useState(false);

  // Autoplay first video on mount
  useEffect(() => {
    if (eifellRef.current) eifellRef.current.play();
  }, []);

  // Play/pause and reset videos based on which section is in view
  useEffect(() => {
    const section1 = document.getElementById("eiffel-section-1");
    const section2 = document.getElementById("eiffel-section-2");
    const video1 = eifellRef.current;
    const video2 = eifell2Ref.current;
    if (!section1 || !section2 || !video1 || !video2) return;
    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === section1) {
            if (entry.isIntersecting) {
              video1.play();
              video2.pause();
              video2.currentTime = 0;
              setShowText1(true);
            } else {
              setShowText1(false);
            }
          } else if (entry.target === section2) {
            if (entry.isIntersecting) {
              video2.play();
              video1.pause();
              video1.currentTime = 0;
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
        <p
          style={{
            color: "#000",
            fontFamily: "Onest",
            fontSize: 32,
            fontWeight: 500,
            textAlign: "left",
            marginBottom: "1em",
            
            maxWidth: 900,
            ...(showText1 ? fadeInStyle : { opacity: 0 }),
          }}
        >
          Cellular networks exhibit <span style={{ fontWeight: 700 }}>stability </span> to retain function...
        </p>
        <div style={{ margin: "1em 0" }}>
          <video
            ref={eifellRef}
            src="/mcgill/eiffel.mov"
            muted
            playsInline
            autoPlay
            loop
            style={{
              width: 400,
              height: 400,
              objectFit: "contain",
            }}
          >
            <source src="/mcgill/eiffel.mov" type="video/quicktime" />
            <source src="/mcgill/eiffel.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <p
          style={{
            color: "#000",
            fontFamily: "Onest",
            fontSize: 32,
            fontWeight: 500,
            textAlign: "right",
            marginTop: "1em",
            maxWidth: 900,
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
            fontSize: 36,
            fontWeight: 500,
            textAlign: "center",
            
            maxWidth: 900,
            ...(showText2 ? fadeInStyle : { opacity: 0 }),
          }}
        >
          however,<span style={{ fontWeight: 700 }}> current methods fall short </span>of the standard nature sets.
        </p>
        <div style={{ margin: "2em 0" }}>
          <video
            ref={eifell2Ref}
            src="/mcgill/eiffel2.mov"
            muted
            playsInline
            autoPlay
            loop
            style={{
              width: 500,
              height: 500,
              objectFit: "contain",
             
             
            }}
          >
            <source src="/mcgill/eiffel2.mov" type="video/quicktime" />
            <source src="/mcgill/eiffel2.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>
    </>
  );
};
