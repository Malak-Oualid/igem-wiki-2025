
const slides = [
    {
      content: (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          margin: 0,
        }}
      >
        {/* Left: Text */}
        <div
          style={{
            width: "50vw",
            minWidth: 320,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            fontSize: "42px",
            fontWeight: 500,
            fontFamily: "Onest, Open Sans, Arial, sans-serif",
            color: "#111",
            lineHeight: 1.2,
            padding: "2em 1em",
          }}
        >
          Multicellularity is
          <br />
          the foundation that
          <br />
          makes complex life
          <br />
          possible.
        </div>
        {/* Right: Video */}
        <div
          style={{
            width: "50vw",
            minWidth: 320,
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            padding: "2em 1em",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              overflow: "hidden",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <iframe
              title="McGill: neurons (2025)"
              width="561.75"
              height="316"
              src="https://video.igem.org/videos/embed/h71orwLs8H84M578g3WUBC?autoplay=1&loop=1&muted=1&controls=0&title=0&warningTitle=0"
              allow="fullscreen"
              sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
              style={{ border: "0px" }}
            ></iframe>
          </div>
      
        </div>
      </div>
    ),
  },
  {
    content: (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          margin: 0,
    
          
        }}
      >
        {/* Left: Video */}
        <div
          style={{
            width: "50vw",
         
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-start",
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: 600,
                overflow: "hidden",
                borderRadius: 8,
                background: "#eee",
                aspectRatio: "16/9",
              }}
            >
              <iframe
                title="McGill: tcells (2025)"
                src="https://video.igem.org/videos/embed/mRCBEQ7Aq3HXti5dV7Hjnt?autoplay=1&loop=1&muted=1&controls=0&title=0&warningTitle=0"
                style={{
                  width: "100%",
                  height: "100%",
                  border: "0px",
                  display: "block",
                  pointerEvents: "none",
                }}
                allow="autoplay; fullscreen"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
              ></iframe>
            </div>
       
          </div>
        </div>
        {/* Right: Text */}
        <div
          style={{
            width: "50vw",
          
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            fontSize: "42px",
            fontWeight: 500,
            fontFamily: "Onest, Open Sans, Arial, sans-serif",
            color: "#111",
            lineHeight: 1.2,
           
          }}
        >
          It enables organisms
          <br />
          to achieve complexity <br />
          far beyond the reach
          <br />
          of a single cell.
        </div>
      </div>
    ),
  }
];
export function HomeSlider() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflowY: "auto",
        overflowX: "hidden",
        scrollSnapType: "y mandatory",
        scrollBehavior: "smooth",
        background: "#FEFDF5",
      }}
    >
      {slides.map((slide, idx) => (
        <section
          key={idx}
          style={{
            scrollSnapAlign: "start",
            height: "100vh",
            width: "100vw",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#FEFDF5",
          }}
        >
          {slide.content}
        </section>
      ))}
    </div>
  );
}
