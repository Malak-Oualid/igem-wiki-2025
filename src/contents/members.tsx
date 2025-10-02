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
      personalBio: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      igem: "iGEM Fuel: whatever",
      image: "/mcgill/viccy.png", // Replace with actual image path
      hoverImage: "/mcgill/temp.webp" // Second image for hover effect
    
    // Add more team members here...
    },
    {
      name: "John Smith",
      role: "Researcher",
      subteam: "Subteam | Subteam | Subteam",
      major: "Major, Year",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      personalBio: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      igem: "iGEM Fuel: whatever",
      image: "/mcgill/viccy.png", // Replace with actual image path
      hoverImage: "/public/mcgill.png" // Second image for hover effect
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
  
    
        
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}>

          {/* Team Members Navigation */}
        
          <h2 style={{
            color: "#F29807",
            fontFamily: "Onest",
            fontSize: "4.6875rem",
            fontStyle: "normal",
            fontWeight: 800,
            lineHeight: "normal",
            marginTop: '3rem',
          }}>
            Team Members
          </h2>
    
        <img src="/mcgill/split-orange.png" alt="decorative" style={{ width: '150px', opacity: 0.7, marginBottom: '3rem' }} />

        {/* Team Member Card */}
        {teamMembers.length > 0 && (
          <div style={{
            borderRadius: '5rem',
            border: '4px solid #1B5A9D',
            background: 'rgba(168, 189, 244, 0.12)',
            height: '40rem',
            width: '60rem',
          }}>
            <div style={{
              display: 'flex',
              gap: '5rem',
              alignItems: 'center',
              minHeight: '400px',
            }}>
              {/* Left Side - Centered Member Profile */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '1.5rem',
                flexShrink: 0,
                marginTop: '2rem',
              }}>
                {/* Member Image - Circular with Flip Animation */}
                <div 
                  style={{
                    width: '250px',
                    height: '250px',
                    perspective: '1000px',
                  }}
                  onMouseEnter={() => setIsImageHovered(true)}
                  onMouseLeave={() => setIsImageHovered(false)}
                >
                  <div style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    transformStyle: 'preserve-3d',
                    transition: 'transform 0.6s',
                    transform: isImageHovered ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    cursor: 'pointer',
                  }}>
                    {/* Front Image */}
                    <div style={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                    
                      backgroundImage: `url(${teamMembers[currentMemberIndex].image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundColor: '#f0f0f0',
                      backfaceVisibility: 'hidden',
                    }} />
                    
                    {/* Back Image */}
                    <div style={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
               
                      backgroundImage: `url(${teamMembers[currentMemberIndex].hoverImage})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundColor: '#f0f0f0',
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }} />
                  </div>
                </div>

                {/* Name and LinkedIn */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                }}>
                  <h3 style={{
                    fontSize: '3rem',
                    fontWeight: 'bold',
                    color: '#374D82',
                    margin: 0,
                    fontFamily: 'Onest, sans-serif',
                  }}>
                    {teamMembers[currentMemberIndex].name}
                  </h3>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="#0077B5" style={{ cursor: 'pointer' }}>
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>

                {/* Role */}
                <div style={{
                  fontSize: '2rem',
                  fontWeight: 'bold',
                  color: '#F4A261',
                }}>
                  {teamMembers[currentMemberIndex].role}
                </div>

                {/* Subteam */}
                <div style={{
                  color: "#374D82",
                  fontFamily: "Onest",  
                  fontSize: "1.375rem",
                  fontStyle: "normal",
                  fontWeight: 700,
                  lineHeight: "normal",
                }}>
                  {teamMembers[currentMemberIndex].subteam}
                </div>
              </div>

              {/* Right Side - Bio and Text Content */}
              <div style={{
                flex: 1,
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
              }}>
                {/* Major and Year */}
                <div style={{
                  fontSize: '1.1rem',
                  color: '#666',
                  fontWeight: '500',
                }}>
                  {teamMembers[currentMemberIndex].major}
                </div>

                {/* Bio */}
                <div style={{
                  fontSize: '1rem',
                  color: '#333',
                  lineHeight: '1.6',
                }}>
                  {teamMembers[currentMemberIndex].bio}
                </div>

                {/* Personal Bio */}
                <div style={{
                  fontSize: '1rem',
                  color: '#333',
                  lineHeight: '1.6',
                }}>
                  {teamMembers[currentMemberIndex].personalBio}
                </div>

                {/* iGEM Fuel */}
                <div style={{
                  fontSize: '1.1rem',
                  color: '#374D82',
                  fontWeight: '600',
                }}>
                  {teamMembers[currentMemberIndex].igem}
                </div>
              </div>
            </div>
        

            {/* Navigation Arrows */}
            <button
              onClick={() => setCurrentMemberIndex(prev => prev > 0 ? prev - 1 : teamMembers.length - 1)}
              style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: '#374D82',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                transition: 'background-color 0.3s ease',
              }}
            >
              ‹
            </button>
            
            <button
              onClick={() => setCurrentMemberIndex(prev => prev < teamMembers.length - 1 ? prev + 1 : 0)}
              style={{
                position: 'absolute',
                right: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: '#374D82',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                transition: 'background-color 0.3s ease',
              }}
            >
              ›
            </button>
          </div>
        )}
          
        {/* Horizontal Scrolling Team Navigation */}
        <div style={{
          marginTop: '3rem',
          maxWidth: '800px',
          margin: '3rem auto 0',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}>
            {/* Left Arrow */}
            <button
              onClick={() => {
                const container = document.getElementById('team-scroll-container');
                if (container) {
                  container.scrollLeft -= 150;
                }
              }}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: '#374D82',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                flexShrink: 0,
                transition: 'background-color 0.3s ease',
              }}
            >
              ‹
            </button>

            {/* Scrollable Container */}
            <div
              id="team-scroll-container"
              style={{
                display: 'flex',
                gap: '1rem',
                overflowX: 'auto',
                scrollBehavior: 'smooth',
                paddingBottom: '1rem',
                flex: 1,
                // Hide scrollbar
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              } as React.CSSProperties}
            >
              {teamMembers.map((member, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentMemberIndex(index)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    padding: '1rem',
                    borderRadius: '15px',
                    border: index === currentMemberIndex ? '3px solid #374D82' : '3px solid transparent',
                    backgroundColor: index === currentMemberIndex ? '#f8f9ff' : 'white',
                    cursor: 'pointer',
                    minWidth: '120px',
                    flexShrink: 0,
                    transition: 'all 0.3s ease',
                    boxShadow: index === currentMemberIndex ? '0 4px 16px rgba(55, 77, 130, 0.2)' : '0 2px 8px rgba(0, 0, 0, 0.1)',
                  }}
                >
                  {/* Member Avatar */}
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    backgroundColor: '#e0e0e0',
                    backgroundImage: `url(${member.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    marginBottom: '0.5rem',
                    border: index === currentMemberIndex ? '3px solid #374D82' : '3px solid #e0e0e0',
                  }}
                />
                  
                  {/* Member Name */}
                  <div style={{
                    fontSize: '0.9rem',
                    fontWeight: index === currentMemberIndex ? 'bold' : '600',
                    color: index === currentMemberIndex ? '#374D82' : '#333',
                    textAlign: 'center',
                    lineHeight: '1.2',
                  }}>
                    {member.name}
                  </div>
                  
                  {/* Member Role */}
                  <div style={{
                    fontSize: '0.75rem',
                    color: index === currentMemberIndex ? '#F4A261' : '#666',
                    textAlign: 'center',
                    marginTop: '0.25rem',
                  }}>
                    {member.role}
                  </div>
                </button>
              ))}
            </div>

            {/* Right Arrow */}
            <button
              onClick={() => {
                const container = document.getElementById('team-scroll-container');
                if (container) {
                  container.scrollLeft += 150;
                }
              }}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: '#374D82',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                flexShrink: 0,
                transition: 'background-color 0.3s ease',
              }}
            >
              ›
            </button>
          </div>
        </div>
      </div>


    
    </>
  );
}
