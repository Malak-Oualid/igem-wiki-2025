import { useEffect, useRef, useState } from "react";
import { DropdownSection } from "../components/DropdownSection";
import { DescriptionBox } from "../components/DescriptionBox";

export function HumanPractices() {
  const [currentMapIndex, setCurrentMapIndex] = useState(0);
  const [currentStatsIndex, setCurrentStatsIndex] = useState(0);
  const mapSectionRef = useRef<HTMLDivElement>(null);

  const mapImages = ["/mcgill/hp-map.jpg", "/mcgill/mcgill.png"];

  const mapStats = [
    { number: "30000+", text: "people reached" },
    { number: "150+", text: "interviews conducted" },
    { number: "25", text: "countries visited" },
    { number: "500+", text: "surveys completed" },
  ];

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const scrollY = window.scrollY;

        // Stats change more frequently than images
        const statsChangePoints = [0, 400, 800, 1200]; // Stats change every 400px
        const imageChangePoints = [0, 1000]; // Images change every 1000px

        // Calculate stats index
        let statsIndex = 0;
        for (let i = 0; i < statsChangePoints.length; i++) {
          if (scrollY >= statsChangePoints[i]) {
            statsIndex = i;
          }
        }

        // Calculate image index (separate from stats)
        let imageIndex = 0;
        for (let i = 0; i < imageChangePoints.length; i++) {
          if (scrollY >= imageChangePoints[i]) {
            imageIndex = i;
          }
        }

        // Cap at available indices
        statsIndex = Math.min(statsIndex, mapStats.length - 1);
        imageIndex = Math.min(imageIndex, mapImages.length - 1);

        setCurrentMapIndex(imageIndex);
        setCurrentStatsIndex(statsIndex);

        // Debug info - you can remove this later
        console.log(
          "Scroll Y:",
          scrollY,
          "Stats index:",
          statsIndex,
          "Image index:",
          imageIndex
        );
      }, 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Initial call
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeoutId);
    };
  }, [mapStats.length, mapImages.length]);



  return (
    <div className="page-wrapper">
      <div className="container">
        {" "}
        {/* Single container for everything */}
      {/* Description Box */}
      <DescriptionBox id="overview-section">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
        eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
        enim ad minim veniam, quis nostrud exercitation ullamco laboris
        nisi ut aliquip ex ea commodo consequat.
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
            <div className="map-image-container">
              <img
                src={mapImages[currentMapIndex]}
                alt="World Map"
                className="world-map-image scroll-changing"
              />
            </div>
            <div className="map-stats-below">
              <div className="map-numbers">
                {mapStats[currentStatsIndex].number}
              </div>
              <div className="map-text">{mapStats[currentStatsIndex].text}</div>
              <div className="stats-indicators">
                {mapStats.map((_, index) => (
                  <div
                    key={index}
                    className={`indicator ${index === currentStatsIndex ? "active" : ""}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Callout Sections */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="row mt-5">
            <div className="col-12">
              <div className="applications-section">
                <div className="applications-header">
                  <div className="header-line"></div>
                  <h2 className="applications-title">Applications</h2>
                  <div className="header-line"></div>
                </div>

                <div className="applications-content">
                  <div className="application-circle">
                    <img
                      src="/mcgill/mcgill.png"
                      alt="Application 1"
                      className="application-image"
                    />
                    <div className="hover-overlay">
                      <button
                        className="hover-button"
                        onClick={() => {
                          const element = document.getElementById(
                            "silver-medal-section"
                          );
                          element?.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                       Read More
                      </button>
                    </div>
                  </div>

                  <div className="application-circle">
                    <img
                      src="/mcgill/mcgill.png"
                      alt="Application 2"
                      className="application-image"
                    />
                    <div className="hover-overlay">
                      <button
                        className="hover-button"
                        onClick={() => {
                          const element = document.getElementById(
                            "best-practices-section"
                          );
                          element?.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                        Read More
                      </button>
                    </div>
                  </div>

                  <div className="application-circle">
                    <img
                      src="/mcgill/mcgill.png"
                      alt="Application 3"
                      className="application-image"
                    />
                    <div className="hover-overlay">
                      <button
                        className="hover-button"
                        onClick={() => {
                          const element =
                            document.getElementById("overview-section");
                          element?.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                       Read More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
