import React, { useState } from "react";

const FILTER_TAGS = [
  { label: "All" },
  { label: "Academia" },
  { label: "Industry" },
  { label: "Healthcare Provider" },
  { label: "NGO" },
  { label: "Public" },
  { label: "Government" },
  { label: "Presentation" },
  { label: "Milestone" },
];

const TIMELINE_ITEMS = [
  {
    id: 1,
    name: "Team Onboarding",
    description: "November, General System",
    category: "Milestone",
    color: "#d4b3ff",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/bubbles.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Team members selected through a rigorous application and interview process, representing a diverse set of faculties and all four years of study</li>
            <li>Crash course workshops on iGEM and synthetic biology principles hosted by returning team members </li>
            </ul>
            </p>
      </>
    ),
  },
  {
    id: 2,
    name: "The Ideation Process Begins!",
    description: "December, General System",
    category: "Milestone",
    color: "#d4b3ff",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/healthcare.webp",
    modalContent: (
      <>
        <p>
          <ul>
            <li>Team members selected through a rigorous application and interview process, representing a diverse set of faculties and all four years of study</li>
            <li>Crash course workshops on iGEM and synthetic biology principles hosted by returning team members </li>
          </ul>
        </p>
      </>
    ),
  },
  {
    id: 3,
    name: "Academic Event",
    description: "exercitation dolor sit amet",
    category: "Academia",
    color: "#8e24aa",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/academia.webp",
    modalContent: (
      <>
        <p>Information about the academic event.</p>
      </>
    ),
  },
  {
    id: 4,
    name: "Research Milestone",
    description: "exercitation dolor sit amet",
    category: "Academia",
    color: "#ff9800",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/research.webp",
    modalContent: (
      <>
        <p>Details about the research milestone.</p>
      </>
    ),
  },
  {
    id: 5,
    name: "Healthcare Meeting",
    description: "exercitation dolor sit amet",
    category: "Healthcare Provider",
    color: "#4caf50",
    position: "top" as const,
    image: "https://static.igem.wiki/teams/5556/vscodepublic/healthcare.webp",
    modalContent: (
      <>
        <p>Details about the healthcare provider meeting go here.</p>
      </>
    ),
  },
];

// TimelineEgg: Combines the SVG connector and the bubble into a single component
const TimelineEgg: React.FC<{
  color: string;
  name: string;
  description: string;
  image: string;
  modalContent: React.ReactNode;
  onOpenModal: (modalData: { name: string; description: string; color: string; image: string; modalContent: React.ReactNode }) => void;
}> = ({ color, name, description, image, modalContent, onOpenModal }) => {
  return (
    <div className="timeline-egg">
      {/* Bubble (oval) */}
      <div className="timeline-bubble" style={{ borderColor: color, background: color + "20" }}>
        <img className="timeline-bubble-image" src={image} alt={name} />
        <div className="timeline-bubble-content">
          <div className="timeline-bubble-name">
            {name}
          </div>
          <div className="timeline-bubble-description">
            {description}
          </div>
          <button
            className="timeline-bubble-more"
            style={{
              borderColor: color,
              color: color,
            }}
            onClick={() => onOpenModal({ name, description, color, image, modalContent })}
            onMouseOver={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = color;
              (e.currentTarget as HTMLButtonElement).style.color = "#fff";
            }}
            onMouseOut={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#f5f5f5";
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
        height="90"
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
  const [modalData, setModalData] = useState<{
    isOpen: boolean;
    name: string;
    description: string;
    color: string;
    image: string;
    modalContent: React.ReactNode;
  }>({ isOpen: false, name: "", description: "", color: "", image: "", modalContent: null });

  const openModal = (data: { name: string; description: string; color: string; image: string; modalContent: React.ReactNode }) => {
    setModalData({ isOpen: true, ...data });
  };

  const closeModal = () => {
    setModalData({ isOpen: false, name: "", description: "", color: "", image: "", modalContent: null });
  };

  const filteredItems =
    activeFilter === "All"
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div >
      {/* Description */}
      <p className="timeline-description">
        Key stages in our Human Practices journey 
      </p>

      {/* Filter Tags */}
      <div className="timeline-filters-container" style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {FILTER_TAGS.map((tag) => {
          const isActive = activeFilter === tag.label;
          return (
            <button
              key={tag.label}
              onClick={() => setActiveFilter(tag.label)}
              style={{
                border: isActive ? '2.5px solid #ff9800' : '2.5px solid #1976d2',
                background: isActive ? '#ff9800' : '#e3f2fd',
                color: isActive ? '#fff' : '#1976d2',
                fontWeight: isActive ? 700 : 500,
                borderRadius: '14px',
                padding: '0.85rem 2.2rem',
                fontFamily: 'Onest, sans-serif',
                fontSize: '1.25rem',
                cursor: 'pointer',
                boxShadow: isActive ? '0 4px 16px rgba(255, 152, 0, 0.14)' : 'none',
                transition: 'background 0.2s, color 0.2s, box-shadow 0.2s',
                outline: isActive ? '2px solid #ff9800' : 'none',
              }}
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
          margin: "2rem auto",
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
            overflowX: "auto",
            whiteSpace: "nowrap",
            width: "100%",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "flex-start",
              minWidth: "fit-content",
              gap: "2em",
              margin: "1rem 0 0 0",
            }}
          >
            {filteredItems.map((item) => (
              <TimelineEgg
                key={item.id}
                color={item.color}
                name={item.name}
                description={item.description}
                image={item.image}
                modalContent={item.modalContent}
                onOpenModal={openModal}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Modal rendered at top level */}
      {modalData.isOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
          onClick={closeModal}
        >
          <div
            style={{
              backgroundColor: "#F5F5F5",
              borderRadius: "12px",
              padding: "2rem",
              maxWidth: "600px",
              width: "90%",
              maxHeight: "80vh",
              overflowY: "auto",
              position: "relative",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeModal}
              style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                background: "none",
                border: "none",
                fontSize: "1.5rem",
                cursor: "pointer",
                color: "#666",
                width: "32px",
                height: "32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                transition: "background-color 0.2s",
              }}
              onMouseOver={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#f0f0f0";
              }}
              onMouseOut={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
              }}
            >
              ×
            </button>
            {/* Colored title bar, description, and custom content */}
            <div
              style={{
                width: '100%',
                color: modalData.color,
                fontFamily: "Onest, sans-serif",
                fontSize: "1.5rem",
                fontWeight: 700,
                padding: '0.75rem 1rem',
                borderRadius: '8px 8px 0 0',
                marginBottom: '0.5rem',
                textAlign: 'center',
                letterSpacing: '0.01em',
              }}
            >
              {modalData.name}
            </div>
            <div
              style={{
                color: "#333",
                fontFamily: "Onest, sans-serif",
                fontSize: "1.1rem",
                lineHeight: "1.6",
                marginBottom: "1.5rem",
                textAlign: 'center',
                width: '100%',
                borderBottom: `2px solid ${modalData.color}`,
                paddingBottom: '0.5rem',
              }}
            >
            
            </div>
            <div
              style={{
                color: "#333",
                fontFamily: "Onest, sans-serif",
                fontSize: "1.1rem",
                lineHeight: "1.6",
                marginBottom: "1.5rem",
                textAlign: 'center',
                width: '100%',
              }}
            >
                {modalData.description}
            </div>
            {/* Custom content for this egg, if any */}
            <div style={{ width: '100%' }}>{modalData.modalContent}</div>
          </div>
        </div>
      )}
    </div>
  );
};
