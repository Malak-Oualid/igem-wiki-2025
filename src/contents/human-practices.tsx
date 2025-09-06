import { Inspirations, InspirationLink } from "../components/Inspirations";
import React, { useEffect, useRef, useState } from "react";

import "../../styles/hp.css";

export function HumanPractices() {
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);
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

  const links: InspirationLink[] = [
    { year: 2024, teamName: "JU-Krakow", pageName: "human-practices" },
    { year: 2024, teamName: "EPFL", pageName: "human-practices" },
    { year: 2024, teamName: "Freiburg", pageName: "human-practices" },
    { year: 2024, teamName: "Marburg", pageName: "human-practices" },
    { year: 2024, teamName: "CJUH-JLU-China", pageName: "human-practices" },
    { year: 2024, teamName: "Stanford", pageName: "human-practices" },
  ];

  return (
    <div className="page-wrapper">
      <div className="container">
        {" "}
        {/* Single container for everything */}
      {/* Description Box */}
      <div className="row" id="overview-section">
        <div className="col-12">
          <div className="desc-container mb-5">
            <div className="desc-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </div>
          </div>
        </div>
      </div>
      {/* Navigation Tips Section */}
      <div className="row">
        <div className="col-12">
          <div className="navigation-dropdown mb-5">
            <div
              className="navigation-header"
              onClick={() => setIsNavigationOpen(!isNavigationOpen)}
            >
              <h3>Navigation Tips</h3>
              <svg
                className={`dropdown-arrow ${isNavigationOpen ? "open" : ""}`}
                width="30"
                height="19"
                viewBox="0 0 36 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M20.7734 23.3972C19.3724 25.2172 16.6276 25.2172 15.2266 23.3972L1.5532 5.63498C-0.218487 3.33349 1.42219 0 4.32662 0L31.6734 0C34.5778 0 36.2185 3.33349 34.4468 5.63498L20.7734 23.3972Z"
                  fill="#FEFDF5"
                />
              </svg>
            </div>

            {/* Expandable Content */}
            <div
              className={`navigation-content ${isNavigationOpen ? "expanded" : ""}`}
            >
              <div className="navigation-text">
                <p>
                  <a href="#" className="navigation-link">
                    Duis aute irure dolor in reprehenderit in voluptate velit,
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum.
                  </a>
                </p>
              </div>
            </div>
          </div>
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
