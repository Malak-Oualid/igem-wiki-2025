import { useState } from "react";

export function Members() {
  // Sample team members data - replace with your actual team data
  const teamMembers = [
    {
      name: "Jane Doe",
      role: "Team Leader",
      subteam: "Subteam | Subteam | Subteam",
      major: "Major, Year",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      igem: "iGEM Fuel: whatever",
      image: "https://static.igem.wiki/teams/5556/team/mollee-silly.webp",
      hoverImage: "/mcgill/temp.webp",
      linkedin: "https://www.linkedin.com/in/jane-doe/",
    },
    {
      name: "John Smith",
      role: "Researcher",
      subteam: "Subteam | Subteam | Subteam",
      major: "Major, Year",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      igem: "iGEM Fuel: whatever",
      image: "https://static.igem.wiki/teams/5556/team/mollee-silly.webp",
      hoverImage: "/public/mcgill.png",
      linkedin: "https://www.linkedin.com/in/john-smith/",
    },
    {
      name: "Sarah Johnson",
      role: "Lab Manager",
      subteam: "Subteam | Subteam | Subteam",
      major: "Major, Year",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      igem: "iGEM Fuel: coffee and curiosity",
      image: "https://static.igem.wiki/teams/5556/team/mollee-silly.webp",
      hoverImage: "/mcgill/temp.webp",
      linkedin: "https://www.linkedin.com/in/sarah-johnson/",
    },
    {
      name: "Mike Chen",
      role: "Design Lead",
      subteam: "Subteam | Subteam | Subteam",
      major: "Major, Year",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      igem: "iGEM Fuel: innovation and collaboration",
      image: "https://static.igem.wiki/teams/5556/team/mollee-silly.webp",
      hoverImage: "/mcgill/temp.webp",
      linkedin: "https://www.linkedin.com/in/mike-chen/",
    },
    {
      name: "Emily Rodriguez",
      role: "Data Analyst",
      subteam: "Subteam | Subteam | Subteam",
      major: "Major, Year",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      igem: "iGEM Fuel: data and discovery",
      image: "https://static.igem.wiki/teams/5556/team/mollee-silly.webp",
      hoverImage: "/mcgill/temp.webp",
      linkedin: "https://www.linkedin.com/in/emily-rodriguez/",
    },
    {
      name: "Alex Turner",
      role: "Software Developer",
      subteam: "Subteam | Subteam | Subteam",
      major: "Major, Year",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      igem: "iGEM Fuel: code and creativity",
      image: "https://static.igem.wiki/teams/5556/team/mollee-silly.webp",
      hoverImage: "/mcgill/temp.webp",
      linkedin: "https://www.linkedin.com/in/alex-turner/",
    },
    {
      name: "Lisa Wang",
      role: "Communications",
      subteam: "Subteam | Subteam | Subteam",
      major: "Major, Year",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      igem: "iGEM Fuel: storytelling and science",
      image: "https://static.igem.wiki/teams/5556/team/mollee-silly.webp",
      hoverImage: "/mcgill/temp.webp",
      linkedin: "https://www.linkedin.com/in/lisa-wang/",
    },
    {
      name: "David Kim",
      role: "Safety Officer",
      subteam: "Subteam | Subteam | Subteam",
      major: "Major, Year",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      igem: "iGEM Fuel: safety and precision",
      image: "https://static.igem.wiki/teams/5556/team/mollee-silly.webp",
      hoverImage: "/mcgill/temp.webp",
      linkedin: "https://www.linkedin.com/in/david-kim/",
    },
  ];

  const [currentMemberIndex, setCurrentMemberIndex] = useState(0);
  const [isImageHovered, setIsImageHovered] = useState(false);

  return (
    <>
      {/* Hide scrollbar CSS */}
      <style>{`
        #team-scroll-container::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* Team Members Navigation */}

        <h2
          style={{
            color: "#F29807",
            fontFamily: "Onest",
            fontSize: "4.6875rem",
            fontStyle: "normal",
            fontWeight: 800,
            lineHeight: "normal",
            marginTop: "3rem",
            marginBottom: "2rem",
          }}
        >
          Team Members
        </h2>

        <img
          src="https://static.igem.wiki/teams/5556/team/split-orange.webp"
          alt="decorative"
          style={{ width: "150px", opacity: 0.7, marginBottom: "4rem" }}
        />

        {/* Team Member Card */}
        {teamMembers.length > 0 && (
          <div
            style={{
              borderRadius: "5rem",
              border: "4px solid #1B5A9D",

              height: "40rem",
              width: "60rem",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "5rem",
                alignItems: "center",
                minHeight: "400px",
              }}
            >
              {/* Left Side - Centered Member Profile */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: "2.5rem",
                  flexShrink: 0,
                  marginTop: "3rem",
                  marginLeft: "2rem",
                }}
              >
                {/* Member Image - Circular with Flip Animation */}
                <div
                  style={{
                    width: "320px",
                    height: "320px",
                    perspective: "1000px",
                  }}
                  onMouseEnter={() => setIsImageHovered(true)}
                  onMouseLeave={() => setIsImageHovered(false)}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "100%",
                      transformStyle: "preserve-3d",
                      transition: "transform 0.6s",
                      transform: isImageHovered
                        ? "rotateY(180deg)"
                        : "rotateY(0deg)",
                      cursor: "pointer",
                    }}
                  >
                    {/* Front Image */}
                    <div
                      style={{
                        position: "absolute",
                        width: "100%",
                        height: "100%",
                        borderRadius: "50%",

                        backgroundImage: `url(${teamMembers[currentMemberIndex].image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundColor: "#f0f0f0",
                        backfaceVisibility: "hidden",
                      }}
                    />

                    {/* Back Image */}
                    <div
                      style={{
                        position: "absolute",
                        width: "100%",
                        height: "100%",
                        borderRadius: "50%",

                        backgroundImage: `url(${teamMembers[currentMemberIndex].hoverImage})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundColor: "#f0f0f0",
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    textAlign: "left",
                    gap: "0.6rem",
                    flexShrink: 0,
                    marginTop: "0rem",
                  }}
                >
                  {/* Name and LinkedIn */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "2.5rem",
                        fontWeight: "bold",
                        color: "#374D82",
                        margin: 0,
                        fontFamily: "Onest, sans-serif",
                      }}
                    >
                      {teamMembers[currentMemberIndex].name}
                    </h3>
                    <a
                      href={teamMembers[currentMemberIndex].linkedin || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: "none" }}
                    >
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="#374D82"
                        style={{
                          cursor: "pointer",
                          transition: "fill 0.3s ease",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.fill = "#F29807")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.fill = "#374D82")
                        }
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                  </div>

                  {/* Role */}
                  <div
                    style={{
                      color: "#F29807",
                      fontFamily: "Onest",
                      fontSize: "1.3rem",
                      fontStyle: "normal",
                      fontWeight: 700,
                      lineHeight: "136.8%",
                    }}
                  >
                    {teamMembers[currentMemberIndex].role}
                  </div>

                  {/* Subteam */}
                  <div
                    style={{
                      color: "#374D82",
                      fontFamily: "Onest",
                      fontSize: "1rem",
                      fontStyle: "normal",
                      fontWeight: 700,
                      lineHeight: "normal",
                    }}
                  >
                    {teamMembers[currentMemberIndex].subteam}
                  </div>
                </div>
              </div>

              {/* Right Side - Bio and Text Content */}
              <div
                style={{
                  flex: 1,
                  textAlign: "left",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.5rem",
                  marginRight: "2rem",
                }}
              >
                {/* Major and Year */}
                <div
                  style={{
                    color: "#31373F",
                    fontFamily: "Onest",
                    fontSize: "1.375rem",
                    fontStyle: "normal",
                    fontWeight: 600,
                    lineHeight: "152.8%" /* 2.101rem */,
                  }}
                >
                  {teamMembers[currentMemberIndex].major}
                </div>

                {/* Bio */}
                <div
                  style={{
                    fontSize: "1rem",
                    color: "#333",
                    lineHeight: "1.6",
                  }}
                >
                  {teamMembers[currentMemberIndex].bio}
                </div>

                {/* iGEM Fuel */}
                <div>
                  <span
                    style={{
                      color: "#31373F",
                      fontFamily: "Onest",
                      fontSize: "1.5rem",
                      fontStyle: "normal",
                      fontWeight: 600,
                      lineHeight: "136.8%",
                    }}
                  >
                    iGEM Fuel:
                  </span>
                  <span
                    style={{
                      fontSize: "1rem",
                      color: "#333",
                      lineHeight: "1.6",
                    }}
                  >
                    {" " + teamMembers[currentMemberIndex].igem.split(": ")[1]}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Horizontal Scrolling Team Navigation */}
        <div
          style={{
            marginTop: "3rem",
            maxWidth: "800px",
            margin: "3rem auto 0",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            {/* Left Arrow */}
            <button
              onClick={() =>
                setCurrentMemberIndex((prev) =>
                  prev > 0 ? prev - 1 : teamMembers.length - 1
                )
              }
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "none",
                backgroundColor: "transparent",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                transition: "opacity 0.3s ease",
              }}
            >
              <img
                src="https://static.igem.wiki/teams/5556/team/polygon-1.webp"
                alt="Previous"
                style={{
                  width: "100%",
                  height: "100%",
                }}
              />
            </button>

            {/* Scrollable Container */}
            <div
              id="team-scroll-container"
              style={
                {
                  display: "flex",
                  gap: "1.5rem",
                  overflowX: "auto",
                  scrollBehavior: "smooth",
                  paddingBottom: "1rem",
                  paddingTop: "1rem",
                  paddingLeft: "1rem",
                  paddingRight: "1rem",
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "flex-start", // Ensure consistent left alignment
                  // Hide scrollbar
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                } as React.CSSProperties
              }
            >
              {teamMembers.map((member, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentMemberIndex(index)}
                  style={{
                    width: "150px",
                    height: "150px",
                    borderRadius: "11.1875rem",
                    background: `url(${member.image}) lightgray 50% / cover no-repeat`,
                    border: "none",
                    cursor: "pointer",
                    flexShrink: 0,
                    transition: "all 0.3s ease",
                    opacity: index === currentMemberIndex ? 1 : 0.6,
                    transform:
                      index === currentMemberIndex ? "scale(1.1)" : "scale(1)",
                    transformOrigin: "center center", // Ensure scaling happens from center
                    position: "relative", // Ensure consistent positioning
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                />
              ))}
            </div>

            {/* Right Arrow */}
            <button
              onClick={() =>
                setCurrentMemberIndex((prev) =>
                  prev < teamMembers.length - 1 ? prev + 1 : 0
                )
              }
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "none",
                backgroundColor: "transparent",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                transition: "opacity 0.3s ease",
              }}
            >
              <img
                src="https://static.igem.wiki/teams/5556/team/polygon-1.webp"
                alt="Next"
                style={{
                  width: "100%",
                  height: "100%",
                  transform: "scaleX(-1)",
                }}
              />
            </button>
          </div>
        </div>

        {/* Principal Investigators and Advisors Section */}
        <div style={{ marginTop: "8rem", marginBottom: "4rem" }}>
          <h2
            style={{
              color: "#374D82",
              fontFamily: "Onest",
              fontSize: "3rem",
              fontStyle: "normal",
              fontWeight: 700,
              lineHeight: "normal",
              textAlign: "center",
              marginBottom: "1rem",
            }}
          >
            Principal Investigators
          </h2>
          <h2
            style={{
              color: "#374D82",
              fontFamily: "Onest",
              fontSize: "3rem",
              fontStyle: "normal",
              fontWeight: 700,
              lineHeight: "normal",
              textAlign: "center",
              marginBottom: "2rem",
            }}
          >
            and Advisors
          </h2>

          {/* Pagination Dots */}
          <img
            src="https://static.igem.wiki/teams/5556/team/split-orange-1.webp"
            alt="decorative"
            style={{
              width: "150px",
              opacity: 0.7,
              marginBottom: "5rem",
              display: "block",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          />

          {/* Advisors List */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "3rem",

              margin: "0 auto",
            }}
          >
            {/* First Advisor Row */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "5rem",
              }}
            >
              {/* Circular image */}
              <div
                style={{
                  width: "20rem",
                  height: "20rem",
                  borderRadius: "50%",
                  backgroundColor: "#E8EBF0",
                  backgroundImage:
                    "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEyMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSIjRThFQkYwIi8+CjxwYXRoIGQ9Ik0wIDBoMTIwdjEyMEgweiIgZmlsbD0iI0U4RUJGMCIvPgo8cGF0aCBkPSJNNjAgNjBMMTIwIDg3VjBIMjRMNjAgNjB6IiBmaWxsPSIjRDZEQURGIi8+CjxwYXRoIGQ9Ik02MCA2MEwwIDg3VjBINzJMNjAgNjB6IiBmaWxsPSIjRDlEREQwIi8+Cjwvc3ZnPgo=')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  flexShrink: 0,
                }}
              />

              {/* Text content */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  textAlign: "left",
                  gap: "1rem",
                }}
              >
                <h3
                  style={{
                    fontSize: "4rem",
                    fontWeight: 700,
                    color: "#374D82",
                    margin: 0,
                    fontFamily: "Onest, sans-serif",
                  }}
                >
                  Jane Doe
                </h3>
                <div
                  style={{
                    color: "#F29807",
                    fontSize: "3rem",
                    fontWeight: 700,
                    fontFamily: "Onest, sans-serif",
             
                  }}
                >
                  Role
                </div>
                <p
                  style={{
                    color: "#31373F",
                    fontFamily: "Onest",
                    fontSize: "1.5rem",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "1.5rem",
                  }}
                >
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat.
                </p>
              </div>
            </div>

            {/* Second Advisor Row */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "5rem",
              }}
            >
              {/* Circular image */}
              <div
                style={{
                  width: "20rem",
                  height: "20rem",
                  borderRadius: "50%",
                  backgroundColor: "#E8EBF0",
                  backgroundImage:
                    "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEyMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSIjRThFQkYwIi8+CjxwYXRoIGQ9Ik0wIDBoMTIwdjEyMEgweiIgZmlsbD0iI0U4RUJGMCIvPgo8cGF0aCBkPSJNNjAgNjBMMTIwIDg3VjBIMjRMNjAgNjB6IiBmaWxsPSIjRDZEQURGIi8+CjxwYXRoIGQ9Ik02MCA2MEwwIDg3VjBINzJMNjAgNjB6IiBmaWxsPSIjRDlEREQwIi8+Cjwvc3ZnPgo=')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  flexShrink: 0,
                }}
              />

              {/* Text content */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  textAlign: "left",
                  gap: "1rem",
                }}
              >
                <h3
                  style={{
                    fontSize: "4rem",
                    fontWeight: 700,
                    color: "#374D82",
                    margin: 0,
                    fontFamily: "Onest, sans-serif",
                  }}
                >
                  Jane Doe
                </h3>
                <div
                  style={{
                    color: "#F29807",
                    fontSize: "3rem",
                    fontWeight: 700,
                    fontFamily: "Onest, sans-serif",
             
                  }}
                >
                  Role
                </div>
                <p
                  style={{
                    color: "#31373F",
                    fontFamily: "Onest",
                    fontSize: "1.5rem",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "1.5rem",
                  }}
                >
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
