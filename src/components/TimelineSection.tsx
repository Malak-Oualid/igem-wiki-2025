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
    position: "top"
  },
  {
    id: 2,
    name: "Name",
    description: "exercitation dolor sit amet",
    category: "Healthcare Provider",
    color: "#4caf50",
    position: "top"
  },
  {
    id: 3,
    name: "Name",
    description: "exercitation dolor sit amet",
    category: "Academia",
    color: "#8e24aa",
    position: "bottom"
  },
];

export const TimelineSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredItems = activeFilter === "All" 
    ? TIMELINE_ITEMS 
    : TIMELINE_ITEMS.filter(item => item.category === activeFilter);

  return (
    <div style={{ margin: "48px 0", padding: "0 20px" }}>
     
      
      {/* Description */}
      <p className="timeline-description">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor 
        incididunt ut labore et dolore magna aliqua.
      </p>

      {/* Filter Tags */}
      <div className="timeline-filters-container">
        {FILTER_TAGS.map(tag => {
          const tagClass = tag.label.toLowerCase().replace(/\s+/g, '-');
          return (
            <button
              key={tag.label}
              onClick={() => setActiveFilter(tag.label)}
              className={`timeline-tag ${tagClass} ${activeFilter === tag.label ? 'active' : ''}`}
            >
              {tag.label}
            </button>
          );
        })}
      </div>

      {/* Timeline Container */}
      <div style={{ 
        position: "relative", 
        maxWidth: "900px", 
        margin: "0 auto",
        minHeight: "300px"
      }}>
        {/* Main Timeline Line */}
        <div style={{
          position: "absolute",
          top: "50%",
          left: "10%",
          right: "10%",
          height: "6px",
          background: "linear-gradient(90deg, #ffb300 0%, #ff8f00 100%)",
          borderRadius: "3px",
          transform: "translateY(-50%)",
          zIndex: 1
        }} />

        {/* Timeline Items */}
        <div style={{ 
          display: "flex", 
          justifyContent: "space-around", 
          alignItems: "center",
          position: "relative",
          height: "300px"
        }}>
          {filteredItems.map((item, index) => (
            <div key={item.id} style={{ 
              display: "flex", 
              flexDirection: "column", 
              alignItems: "center",
              position: "relative",
              zIndex: 2
            }}>
              {/* Timeline Item Oval */}
              <div style={{
                width: "200px",
                height: "120px",
                border: `4px solid ${item.color}`,
                borderRadius: "50%",
                background: "#fff",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: "20px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                position: item.position === "top" ? "absolute" : "absolute",
                top: item.position === "top" ? "-80px" : "160px",
                textAlign: "center"
              }}>
                {/* Profile Circle Placeholder */}
                <div style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "#eee",
                  marginBottom: "8px"
                }} />
                
                {/* Name */}
                <div style={{
                  fontWeight: "bold",
                  fontSize: "16px",
                  marginBottom: "4px"
                }}>
                  {item.name}
                </div>
                
                {/* Description */}
                <div style={{
                  fontSize: "12px",
                  color: "#666",
                  marginBottom: "8px"
                }}>
                  {item.description}
                </div>
                
                {/* More Button */}
                <button style={{
                  background: "#f5f5f5",
                  border: "1px solid #ddd",
                  borderRadius: "12px",
                  padding: "4px 12px",
                  fontSize: "12px",
                  cursor: "pointer"
                }}>
                  more
                </button>
              </div>

              {/* Connector Line */}
              <div style={{
                width: "3px",
                height: item.position === "top" ? "40px" : "40px",
                background: item.color,
                position: "absolute",
                top: item.position === "top" ? "40px" : "120px",
                zIndex: 1
              }} />

              {/* Timeline Node */}
              <div style={{
                width: "16px",
                height: "16px",
                borderRadius: "50%",
                background: item.color,
                border: "3px solid #fff",
                position: "absolute",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 3,
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
              }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};