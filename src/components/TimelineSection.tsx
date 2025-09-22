import React, { useState } from "react";

const FILTER_TAGS = [
  { label: "All", color: "#f5f5f5", activeColor: "#e0e0e0" },
  { label: "Academia", color: "#f8d6ef", activeColor: "#e1bee7" },
  { label: "Industry", color: "#d6eaf8", activeColor: "#bbdefb" },
  { label: "Healthcare Provider", color: "#e0f7e9", activeColor: "#c8e6c9" },
  { label: "NGO", color: "#e6f7d6", activeColor: "#dcedc8" },
  { label: "Public", color: "#fff9d6", activeColor: "#fff59d" },
  { label: "Government", color: "#fbe9e7", activeColor: "#ffccbc" },
  { label: "Presentation", color: "#e8f4fd", activeColor: "#b3d9f2" },
  { label: "Milestone", color: "#f0e6ff", activeColor: "#d4b3ff" },
];

const TIMELINE_ITEMS = [
  {
    id: 1,
    name: "Name",
    description: "exercitation dolor sit amet",
    category: "Industry",
    color: "#2176ae",
    position: "top" as const,
  },
  {
    id: 2,
    name: "Name",
    description: "exercitation dolor sit amet",
    category: "Healthcare Provider",
    color: "#4caf50",
    position: "top" as const,
  },
  {
    id: 3,
    name: "Name",
    description: "exercitation dolor sit amet",
    category: "Academia",
    color: "#8e24aa",
    position: "top" as const,
  },
];

// TimelineEgg: Combines the SVG connector and the bubble into a single component
const TimelineEgg: React.FC<{
  color: string;
  name: string;
  description: string;
}> = ({ color, name, description }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
        zIndex: 2,
      }}
    >
      {/* Bubble (oval) */}
      <div
        className="timeline-bubble"
        style={{
          borderColor: color,
          background: color + "20",
          borderWidth: "0.25em",
          borderStyle: "solid",
          borderRadius: "50%",
          width: "25vw",
          height: "16vw",
          boxShadow: "0 0.3em 1.5em 0 rgba(80,0,80,0.10)",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "flex-start",
          gap: "1.5em",
          padding: "0.5em 2em 0.5em 0.5em",
          position: "relative",
          marginBottom: "4em",
        }}
      >
        <div
          className="timeline-bubble-image"
          style={{
            width: "7em",
            height: "7em",
            borderRadius: "50%",
            background: "#fff",
            border: "0.15em solid #eee",
            marginRight: "1em",
            flexShrink: 0,
          }}
        />

        <div
          className="timeline-bubble-content"
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: "0.5em",
          }}
        >
          <div
            className="timeline-bubble-name"
            style={{ fontWeight: 700, fontSize: "1.5em", marginBottom: 0 }}
          >
            {name}
          </div>
          <div
            className="timeline-bubble-description"
            style={{ fontSize: "1.2em", color: "#222", marginBottom: 0 }}
          >
            {description}
          </div>
          <button
            className="timeline-bubble-more"
            style={{
              borderRadius: "0.5em",
              border: "1px solid #755A5A",
              padding: "0.3em 1em",
              background: "#f5f5f5",
              fontWeight: 400,
              fontSize: "1.1em",
              cursor: "pointer",
              transition: "background 0.2s, color 0.2s",
              outline: "none",
              marginTop: "-0.5em",
              boxShadow: "0 0.08em 0.15em 0 rgba(0,0,0,0.04)",
              color: "#755A5A",
              fontFamily: "Onest",
              fontStyle: "normal",
              lineHeight: "normal",
              alignSelf: "flex-start",
            }}
            onMouseOver={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = color;
              (e.currentTarget as HTMLButtonElement).style.color = "#fff";
            }}
            onMouseOut={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "#f5f5f5";
              (e.currentTarget as HTMLButtonElement).style.color = color;
            }}
          >
            more
          </button>
        </div>
      </div>

      {/* Connector below bubble, orange part always touches the orange timeline */}
      <svg
        width="31"
        height="72"
        viewBox="0 0 31 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          top: "75%", // Pull connector up so orange part aligns with timeline
          left: "50%",
          transform: "translate(-50%, 0)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      >
        <line x1="15" y1="0" x2="15" y2="34" stroke={color} strokeWidth="8" />
        <line
          x1="15"
          y1="45"
          x2="15"
          y2="71.0769"
          stroke="#F29807"
          strokeWidth="8"
        />
        <path
          d="M26.2705 47.6164C26.1772 47.7057 26.0828 47.794 25.9873 47.881L15.0283 36.923L4.5791 47.3712C2.26865 45.0563 0.687126 42.015 0.205078 38.6193C1.27187 46.1394 7.73407 51.923 15.5488 51.923C19.7091 51.923 23.4864 50.2839 26.2705 47.6164ZM29.9932 42.0558C29.7064 42.7905 29.3652 43.4978 28.9746 44.173C29.3652 43.4978 29.7065 42.7905 29.9932 42.0558ZM26.3672 47.5216C26.3349 47.5531 26.3031 47.5851 26.2705 47.6164C26.3031 47.5851 26.3349 47.5531 26.3672 47.5216ZM30 42.0373C29.9976 42.0434 29.9956 42.0497 29.9932 42.0558C29.9956 42.0497 29.9976 42.0434 30 42.0373Z"
          fill="#F29807"
        />
        <path
          d="M15.5 20.923C6.93959 20.923 0 27.8626 0 36.423C0 40.6977 1.73164 44.5671 4.53027 47.3712L14.9795 36.923L25.9385 47.881C29.0484 45.0462 31 40.9626 31 36.423C31 27.8626 24.0604 20.923 15.5 20.923Z"
          fill={color}
        />
      </svg>
    </div>
  );
};

export const TimelineSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredItems =
    activeFilter === "All"
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div style={{ margin: "48px 0", padding: "0 20px" }}>
      {/* Description */}
      <p className="timeline-description">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>

      {/* Filter Tags */}
      <div className="timeline-filters-container">
        {FILTER_TAGS.map((tag) => {
          const tagClass = tag.label.toLowerCase().replace(/\s+/g, "-");
          return (
            <button
              key={tag.label}
              onClick={() => setActiveFilter(tag.label)}
              className={`timeline-tag ${tagClass} ${activeFilter === tag.label ? "active" : ""}`}
            >
              {tag.label}
            </button>
          );
        })}
      </div>

      {/* Timeline Container with main timeline line */}
      <div
        style={{
          position: "relative",
          width: "100%",
          minHeight: "260px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Main Timeline Line (behind bubbles) */}
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: "5%",
            width: "90%",
            height: "8px",
            background: "linear-gradient(90deg, #ffb300 0%, #ff8f00 100%)",
            borderRadius: "4px",
            zIndex: 0,
            transform: "translateY(-50%)",
          }}
        />
        {/* Timeline Items (bubbles and connectors) */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            width: "100%",
            position: "relative",
            zIndex: 2,
          }}
        >
          {filteredItems.map((item) => (
            <TimelineEgg
              key={item.id}
              color={item.color}
              name={item.name}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
