import { useEffect, useRef, useState } from "react";
import { DropdownSection } from "../components/DropdownSection";
import { DescriptionBox } from "../components/DescriptionBox";
import { SectionHeader } from "../components/SectionHeader";
import { TimelineSection } from "../components/TimelineSection";

export function HumanPractices() {
  const [currentMapIndex, setCurrentMapIndex] = useState(0);
  const [currentStatsIndex, setCurrentStatsIndex] = useState(0);
  const [imageFading, setImageFading] = useState(false);
  const [statsFading, setStatsFading] = useState(false);
  const mapSectionRef = useRef<HTMLDivElement>(null);

  const mapImages = ["https://static.igem.wiki/teams/5556/team/collaboration/hp-map.webp", "https://static.igem.wiki/teams/5556/home/mcgill.webp"];

  const mapStats = [
    { number: "30000+", text: "people reached" },
    { number: "150+", text: "interviews conducted" },
    { number: "25", text: "countries visited" },
    { number: "500+", text: "surveys completed" },
  ];

  // Only change stats/text on scroll (not image)
  useEffect(() => {
    const mapDiv = mapSectionRef.current?.querySelector('.world-map-section');
    if (!mapDiv) return;

    const handleWheel = (e: Event) => {
      const wheelEvent = e as WheelEvent;
      wheelEvent.preventDefault();
      setStatsFading(true);
      setTimeout(() => {
        setStatsFading(false);
        if (wheelEvent.deltaY > 0) {
          setCurrentStatsIndex((prevIdx) => Math.min(prevIdx + 1, mapStats.length - 1));
        } else if (wheelEvent.deltaY < 0) {
          setCurrentStatsIndex((prevIdx) => Math.max(prevIdx - 1, 0));
        }
      }, 150);
    };

    mapDiv.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      mapDiv.removeEventListener('wheel', handleWheel);
    };
  }, [mapStats.length]);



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
            <div
              className="map-image-container"
              onMouseEnter={() => {
                setImageFading(true);
                setTimeout(() => {
                  setImageFading(false);
                  setCurrentMapIndex(1 % mapImages.length);
                }, 150);
              }}
              onMouseLeave={() => {
                setImageFading(true);
                setTimeout(() => {
                  setImageFading(false);
                  setCurrentMapIndex(0);
                }, 150);
              }}
            >
              <img
                src={mapImages[currentMapIndex]}
                alt="World Map"
                className={`world-map-image scroll-changing${imageFading ? ' fading' : ''}`}
              />
            </div>
            <div className={`map-stats-below${statsFading ? ' fading' : ''}`}>
              <div className="map-numbers">
                {mapStats[currentStatsIndex].number}
              </div>
              <div className="map-text">
                {mapStats[currentStatsIndex].text}
              </div>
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
                <SectionHeader title="Applications" color="#121212" />

                <div className="applications-content" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'nowrap', gap: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: "column", alignItems: 'center', flex: '1 1 0', minWidth: '0' }}>
                    <div className="application-circle">
                      <img
                        src="https://static.igem.wiki/teams/5556/home/application-1.webp"
                        alt="Application 1"
                        className="application-image"
                      />
                      <div className="hover-overlay">
                        <button
                          className="hover-button"
                          onClick={() => {
                            window.location.href = "/mcgill/natural-rubber-manufacturing";
                          }}
                        >
                         Read More
                        </button>
                      </div>
                    </div>
                    <div className="application-subtitle" style={{ width: '100%', textAlign: 'center', wordWrap: 'break-word', overflowWrap: 'break-word' }}>
                      Natural Rubber Manufacturing
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: "column", alignItems: 'center', flex: '1 1 0', minWidth: '0' }}>
                    <div className="application-circle">
                      <img
                        src="https://static.igem.wiki/teams/5556/home/application-2.webp"
                        alt="Application 2"
                        className="application-image"
                      />
                      <div className="hover-overlay">
                        <button
                          className="hover-button"
                          onClick={() => {
                            window.location.href = "/mcgill/colorectal-cancer-therapeutic";
                          }}
                        >
                          Read More
                        </button>
                      </div>
                    </div>
                    <div className="application-subtitle" style={{ width: '100%', textAlign: 'center', wordWrap: 'break-word', overflowWrap: 'break-word' }}>
                      Colorectal Cancer Therapeutic
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: "column", alignItems: 'center', flex: '1 1 0', minWidth: '0' }}>
                    <div className="application-circle">
                      <img
                        src="https://static.igem.wiki/teams/5556/home/application-3.webp"
                        alt="Application 3"
                        className="application-image"
                      />
                      <div className="hover-overlay">
                        <button
                          className="hover-button"
                          onClick={() => {
                            window.location.href = "/mcgill/wastewater-treatment";
                          }}
                        >
                         Read More
                        </button>
                      </div>
                    </div>
                    <div className="application-subtitle" style={{ width: '100%', textAlign: 'center', wordWrap: 'break-word', overflowWrap: 'break-word' }}>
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
       <SectionHeader title="Timeline" color="#121212" />
      <TimelineSection />
    </div>
    </div>
  );
}
