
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
            <video
              width="561.75"
              height="316"
              autoPlay
              loop
              muted
              playsInline
              style={{ border: "0px" }}
            >
              <source src="https://static.igem.org/peertube/streaming-playlists/hls/8268eb6b-e712-4b86-87dc-3a66326a6b12/c0db29fa-b4bd-4b85-885e-e08aaccdcf31-480-fragmented.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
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
              <video
                autoPlay
                loop
                muted
                playsInline
                style={{
                  width: "100%",
                  height: "100%",
                  border: "0px",
                  display: "block",
                  pointerEvents: "none",
                }}
              >
                <source src="https://static.igem.org/peertube/streaming-playlists/hls/a8e4c860-5147-489e-b7bd-2791fee1724d/04eea666-f208-4b5f-9047-2c4eecb8e7a9-1080-fragmented.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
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
