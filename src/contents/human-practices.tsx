import { useEffect, useRef, useState } from "react";
import { DropdownSection } from "../components/DropdownSection";
import { DescriptionBox } from "../components/DescriptionBox";
import { SectionHeader } from "../components/SectionHeader";
import { HumanPracticesHeader } from "../components/Header";
import { TimelineSection } from "../components/TimelineSection";
import { PageNavigation } from "../components";

export function HumanPractices() {
  const [currentStatsIndex, setCurrentStatsIndex] = useState(0);

  const [statsFading, setStatsFading] = useState(false);
  const [isMapHovered, setIsMapHovered] = useState(false);
  const mapSectionRef = useRef<HTMLDivElement>(null);

  const mapImages = [
    "https://static.igem.wiki/teams/5556/team/collaboration/hp-map.webp",
    "https://static.igem.wiki/teams/5556/home/mcgill.webp",
  ];

  const mapStats = [
    { number: "30000+", text: "people reached" },
    { number: "150+", text: "interviews conducted" },
    { number: "25", text: "countries visited" },
    { number: "500+", text: "surveys completed" },
  ];
  // Define the navigation structure
  const navigationHeadings = [
    {
      id: "heading-section",
      title: "CRC",
      subHeadings: [
        { id: "subheading-1-section", title: "Subheading" },
        { id: "subheading-2-section", title: "Subheading 2" },
      ],
    },
    {
      id: "heading2-section",
      title: "Biomanufacturing",
      subHeadings: [{ id: "heading2-subheading-section", title: "Subheading" }],
    },
  ];

  // Style objects
  const styles = {
    headingContainer: {
      marginTop: "40px",
      marginBottom: "30px",
    },
    heading: {
      color: "#121212",
      margin: 0,
      fontSize: "2.5rem",
      fontWeight: "bold" as const,
      display: "flex",
      alignItems: "center",
      gap: "15px",
    },
    separator: {
      backgroundColor: "#374D82",
      height: "4px",
      width: "100%",
      marginBottom: "30px",
    },
    paragraph: {
      color: "#31373F",
      fontFamily: "Onest",
      fontSize: "1.75rem",
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "normal",
      marginBottom: "20px",
    },
    highlight: {
      backgroundColor: "#8BB6E8",
      padding: "2px 4px",
    },
    highlightOrange: {
      backgroundColor: "#F4A261",
      padding: "2px 4px",
    },
    icon: {
      width: "60px",
      height: "60px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "2rem",
    },
    buttonContainer: {
      display: "flex",
      justifyContent: "center",
      gap: "5rem",
      marginTop: "2rem",
      flexWrap: "wrap" as const,
    },
    applicationButton: {
      borderRadius: "1.25rem",
      padding: "3rem 3rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      textDecoration: "none",
      border: "none",
      width: "20rem",
      height: "80px",
    },
    buttonText: {
      fontSize: "1.5rem",
      fontWeight: "bold" as const,
      fontFamily: "Onest",
      color: "#374D82",
      textAlign: "center" as const,
    },
  };

  // Only change stats/text on scroll (not image)
  useEffect(() => {
    const mapDiv = mapSectionRef.current?.querySelector(".world-map-section");
    if (!mapDiv) return;

    const handleWheel = (e: Event) => {
      const wheelEvent = e as WheelEvent;
      wheelEvent.preventDefault();
      setStatsFading(true);
      setTimeout(() => {
        setStatsFading(false);
        if (wheelEvent.deltaY > 0) {
          setCurrentStatsIndex((prevIdx) =>
            Math.min(prevIdx + 1, mapStats.length - 1)
          );
        } else if (wheelEvent.deltaY < 0) {
          setCurrentStatsIndex((prevIdx) => Math.max(prevIdx - 1, 0));
        }
      }, 150);
    };

    mapDiv.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      mapDiv.removeEventListener("wheel", handleWheel);
    };
  }, [mapStats.length]);

  return (
    <>
      <div className="page-wrapper">
        <HumanPracticesHeader />
        <div className="container">
          {/* Single container for everything */}
          {/* Description Box */}
          <DescriptionBox id="overview-section">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </DescriptionBox>
          {/* Navigation Tips Section */}
          <div className="row">
            <div className="col-12">
              <DropdownSection title="Navigation Tips">
                <p>
                  <a href="#" className="navigation-link">
                    Duis aute irure dolor in reprehenderit in voluptate velit,
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum.
                  </a>
                </p>
              </DropdownSection>
            </div>
          </div>
          {/* World Map Section */}
          <div className="row mb-5" ref={mapSectionRef}>
            <div className="col-12">
              <div className="world-map-section">
                <div
                  className="map-image-container"
                  style={{
                    perspective: "1000px",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  onMouseEnter={() => setIsMapHovered(true)}
                  onMouseLeave={() => setIsMapHovered(false)}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "400px",
                      maxWidth: "600px",
                      transformStyle: "preserve-3d",
                      transition: "transform 0.6s",
                      transform: isMapHovered
                        ? "rotateY(180deg)"
                        : "rotateY(0deg)",
                      transformOrigin: "center center",
                    }}
                  >
                    {/* Front Image */}
                    <img
                      src={mapImages[0]}
                      alt="World Map"
                      className="world-map-image scroll-changing"
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        objectPosition: "center",
                        backfaceVisibility: "hidden",
                        transform: "scaleX(-1)",
                      }}
                    />

                    {/* Back Image */}
                    <img
                      src={mapImages[1]}
                      alt="World Map Alternative"
                      className="world-map-image scroll-changing"
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        objectPosition: "center",
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg) scaleX(-1)",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Full-Page Stats Snap Sections */}
          <div
            style={{
              width: "100vw",
              marginLeft: "calc(-50vw + 50%)",
              marginRight: "calc(-50vw + 50%)",
              height: "100vh",
              overflowY: "auto",
              scrollSnapType: "y mandatory",
              scrollBehavior: "smooth",
              position: "relative",
              scrollbarWidth: "none", // Firefox
              msOverflowStyle: "none", // IE/Edge
            }}
            className="hide-scrollbar"
          >
            {mapStats.map((stat, index) => (
              <section
                key={index}
                style={{
                  scrollSnapAlign: "start",
                  minHeight: "100vh",
                  width: "100vw",
                  background: "#FEFDF5",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    opacity: statsFading && currentStatsIndex === index ? 0 : 1,
                    transform: statsFading && currentStatsIndex === index ? 'translateY(20px)' : 'translateY(0)',
                    transition: 'opacity 0.5s ease, transform 0.5s ease',
                  }}
                >
                  <div
                    style={{
                      fontSize: "6rem",
                      fontWeight: 800,
                      color: "#374D82",
                      fontFamily: "Onest, sans-serif",
                      marginBottom: "2rem",
                      transform: statsFading && currentStatsIndex === index ? 'translateX(-50px)' : 'translateX(0)',
                      transition: 'transform 0.5s ease',
                    }}
                  >
                    {stat.number}
                  </div>
                  <div
                    style={{
                      fontSize: "3rem",
                      fontWeight: 500,
                      color: "#F29807",
                      fontFamily: "Onest, sans-serif",
                      marginBottom: "3rem",
                      transform: statsFading && currentStatsIndex === index ? 'translateX(50px)' : 'translateX(0)',
                      transition: 'transform 0.5s ease',
                    }}
                  >
                    {stat.text}
                  </div>
                </div>
              </section>
            ))}
          </div>
          
          <style>{`
            .hide-scrollbar::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          {/* Callout Sections */}
          <div className="row mt-4">
            <div className="col-12">
              <div className="row mt-5">
                <div className="col-12">
                  <div className="applications-section">
                    <SectionHeader title="Applications" color="#121212" />

                    <div
                      className="applications-content"
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        flexWrap: "nowrap",
                        gap: "20px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          flex: "1 1 0",
                          minWidth: "0",
                        }}
                      >
                        <div className="application-circle">
                          <img
                            src="https://static.igem.wiki/teams/5556/home/mcgill.webp"
                            alt="Application 1"
                            className="application-image"
                          />
                          <div className="hover-overlay">
                            <button
                              className="hover-button"
                              onClick={() => {
                                window.location.href =
                                  "/mcgill/colorectal-cancer-therapeutic";
                              }}
                            >
                              Read More
                            </button>
                          </div>
                        </div>
                        <div
                          className="application-subtitle"
                          style={{
                            width: "100%",
                            textAlign: "center",
                            wordWrap: "break-word",
                            overflowWrap: "break-word",
                          }}
                        >
                          Gastrointestinal Therapeutic
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          flex: "1 1 0",
                          minWidth: "0",
                        }}
                      >
                        <div className="application-circle">
                          <img
                            src="https://static.igem.wiki/teams/5556/home/mcgill.webp"
                            alt="Application 2"
                            className="application-image"
                          />
                          <div className="hover-overlay">
                            <button
                              className="hover-button"
                              onClick={() => {
                                window.location.href =
                                  "/mcgill/natural-rubber-manufacturing";
                              }}
                            >
                              Read More
                            </button>
                          </div>
                        </div>
                        <div
                          className="application-subtitle"
                          style={{
                            width: "100%",
                            textAlign: "center",
                            wordWrap: "break-word",
                            overflowWrap: "break-word",
                          }}
                        >
                          Natural Rubber Manufacturing
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          flex: "1 1 0",
                          minWidth: "0",
                        }}
                      >
                        <div className="application-circle">
                          <img
                            src="https://static.igem.wiki/teams/5556/home/mcgill.webp"
                            alt="Application 3"
                            className="application-image"
                          />
                          <div className="hover-overlay">
                            <button
                              className="hover-button"
                              onClick={() => {
                                window.location.href =
                                  "/mcgill/wastewater-treatment";
                              }}
                            >
                              Read More
                            </button>
                          </div>
                        </div>
                        <div
                          className="application-subtitle"
                          style={{
                            width: "100%",
                            textAlign: "center",
                            wordWrap: "break-word",
                            overflowWrap: "break-word",
                          }}
                        >
                          Wastewater Treatment
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Timeline Section */}
          <div style={{ marginTop: "3rem" }}>
            <SectionHeader title="Human Practices" color="#374D82" />
          </div>
          <TimelineSection />
          {/* Sidebar Navigation and Main Content */}
          <div className="row">
            {/* Sidebar Navigation */}
            <PageNavigation headings={navigationHeadings} />

            {/* Main Content */}
            <div className="col-lg-9">
              {/* CRC Section */}
              <div id="heading-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  CRC
                </h2>
              </div>
              <div style={styles.separator}></div>

              <div
                style={{
                  backgroundColor: "#E8F0FE",
                  border: "2px solid #6288E7",
                  borderRadius: "15px",
                  padding: "30px",
                  marginBottom: "30px",
                }}
              >
                <p style={styles.paragraph}>
                  Lorem ipsum <span style={styles.highlight}>dolor sit</span>{" "}
                  amet, consectetur adipiscing elit, sed do eiusmod tempor{" "}
                  <span style={styles.highlightOrange}>incididunt</span> ut
                  labore et dolore magna aliqua. Ut enim ad minim veniam, quis
                  nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                  commodo consequat. Duis aute irure dolor in reprehenderit in
                  voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa
                  qui officia deserunt mollit anim id est laborum.
                </p>
              </div>

              {/* Subheading 1 using DropdownSection */}
              <DropdownSection title="Subheading">
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur. Excepteur sint
                  occaecat cupidatat non proident, sunt in culpa qui officia
                  deserunt mollit anim id est laborum.
                </p>
              </DropdownSection>

              {/* Biomanufacturing Section */}
              <div id="heading2-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  Biomanufacturing
                </h2>
              </div>
              <div style={styles.separator}></div>

              <p style={styles.paragraph}>
                Lorem ipsum <span style={styles.highlight}>dolor sit</span>{" "}
                amet, consectetur adipiscing elit, sed do eiusmod tempor{" "}
                <span style={styles.highlightOrange}>incididunt</span> ut labore
                et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut aliquip ex ea commodo
                consequat. Duis aute irure dolor in reprehenderit in voluptate
                velit esse cillum dolore eu fugiat nulla pariatur. Excepteur
                sint occaecat cupidatat non proident, sunt in culpa qui officia
                deserunt mollit anim id est laborum.
              </p>

              {/* Subheading for Biomanufacturing */}
              <DropdownSection title="Subheading">
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur. Excepteur sint
                  occaecat cupidatat non proident, sunt in culpa qui officia
                  deserunt mollit anim id est laborum.
                </p>
              </DropdownSection>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
