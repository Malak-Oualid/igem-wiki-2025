import { DescriptionBox } from "../components";
import { ImpactScrollImages } from "../components/ImpactScrollImages";


export function Inclusivity() {
  // Get current path to determine active button
  const currentPath = window.location.pathname;
  
  // Button configuration with active states
  const getButtonStyle = (buttonPath: string, defaultColor: string) => {
    // If we're on the main inclusivity page, show all buttons in their original colors
    const isOnInclusivityPage = currentPath.includes('inclusivity');
    const isActive = currentPath.includes(buttonPath);
    
    // Show original color if on inclusivity page OR if it's the active button
    const shouldShowColor = isOnInclusivityPage || isActive;
    
    return {
      background: shouldShowColor ? defaultColor : '#D3D3D3',
      color: shouldShowColor ? '#374D82' : '#666666',
      fontWeight: 700,
      fontFamily: 'Onest, sans-serif',
      fontSize: 24,
      border: 'none',
      borderRadius: 20,
      padding: '24px 60px',
      cursor: 'pointer',
      boxShadow: '0 2px 8px 0 rgba(0,0,0,0.04)',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      minWidth: 250,
    };
  };


  const cards = [
    {
      img: "https://static.igem.wiki/teams/5556/inclusivity/queercase/queercase-2.webp",
      label: "2SLGBTQIA+",
      color: "#FFD180",
      
    },
    
    {
      img: "https://static.igem.wiki/teams/5556/inclusivity/artscience/artgallery1-3.webp",
      label: "ART & SCIENCE",
      color: "#FFB6C1"
    },
    {
      img: "https://static.igem.wiki/teams/5556/inclusivity/artscience/igem-internal-photo.webp",
      label: "iGEM INTERNAL",
      color: "#B3D1FF"
    }
  ];
  <div></div>
    
  return (
    
    <>
      {/* Card grid (existing) */}
      <div style={{
        display: "flex",
        gap: 48,
        justifyContent: "center",
        alignItems: "flex-start",
        flexWrap: "wrap",
        padding: "2em 0"
      }}>
        
        {cards.map(card => (
          <div
            key={card.label}
            style={{
              width: 260,
              borderRadius: 20,
              overflow: "hidden",
              boxShadow: "0 2px 16px 0 rgba(0,0,0,0.06)",
              background: "#FEFDF5",
              display: "flex",
              flexDirection: "column",
              alignItems: "stretch"
            }}
          >
            <div style={{ position: "relative", width: "100%", height: 300 }}>
              <img
                src={card.img}
                alt={card.label}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  filter: "brightness(0.7)",
                }}
              />
              <div
              
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: "100%",
                  height: "100%",
                  background: card.color,
                  opacity: 0.5,
                }}
                
              />
            </div>
            
            <div
              
              style={{
                background: card.color,
                padding: "18px 0 14px 0",
                textAlign: "center",
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: 1,
                color: "#22314A",
                fontFamily: 'Onest, sans-serif',
                borderBottomLeftRadius: 20,
                borderBottomRightRadius: 20,
                textTransform: "uppercase"
              }}
            >
              {card.label}
              
            </div>
          </div>
        ))}
      </div>

        <DescriptionBox> 
          At McGill iGEM, we believe that true scientific progress is only possible when it reflects the voices and experiences of all people. Diversity brings people into the room, but inclusion ensures that everyone can contribute meaningfully, access opportunities equitably, and actively shape the future of science and technology.
          <br/>
          <br/>
          STEM has historically excluded many communities, and we are committed to dismantling these barriers at their systemic roots. This year, we expanded access for 2SLGBTQIA+ individuals in STEM, bridged gaps between artistic and scientific communities, and looked inwards at financial, institutional and language barriers within iGEM itself. 
          <br/>
          <br/>
          Our mission is to centre inclusivity in all the work that we do, ensuring that advancements in synthetic biology benefit—and are built by—people from all walks of life.
           <br/>
           </DescriptionBox>
      {/* Hands + floating stats section */}
      <div style={{
        position: "relative",
        width: "100vw",
        left: "50%",
        right: "50%",
        marginLeft: "-50vw",
        marginRight: "-50vw",
        height: "70rem",
        marginBottom: 48,
        overflow: "hidden",
      }}>
        {/* Background hand illustration */}
        <img
          src="https://static.igem.wiki/teams/5556/inclusivity/handspng-min.webp"
          alt="hands"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center center",
            zIndex: 0,
            top: 0,
            left: 0,
          }}
        />
        {/* Floating stat boxes positioned diagonally over the hands */}
        <div style={{
          position: "absolute",
          left: "10%",
          top: "50%",
          background: "rgba(255, 239, 204, 0.90)",
          borderRadius: "1rem",
          padding: "50px 60px",
          fontFamily: "Onest, sans-serif",
          fontSize: "1.5rem",
          fontWeight: 600,
          color: "#374D82",
          textAlign: "center",
          lineHeight: "1.2",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          maxWidth: 280,
          zIndex: 2,
   
        }}>
          Surveyed <span style={{ color: '#F29807', fontWeight: 600 }}>40+ iGEM teams</span> on barriers within iGEM
        </div>
        <div style={{
          position: "absolute",
          right: "10%",
          top: "15%",
          background: "rgba(255, 239, 204, 0.90)",
          borderRadius: "1rem",
          padding: "50px 60px",
          fontFamily: "Onest, sans-serif",
          fontSize: "1.5rem",
          fontWeight: 600,
          color: "#374D82",
          textAlign: "center",
          lineHeight: "1.2",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          maxWidth: 280,
          zIndex: 2,
        }}>
          Brought together <span style={{ color: '#F29807', fontWeight: 600 }}>160+ artists and scientists</span>
        </div>
        <div style={{
          position: "absolute",
          left: "40%",
          top: "30%",
          background: "rgba(255, 239, 204, 0.90)",
          borderRadius: "1rem",
          padding: "50px 60px",
          fontFamily: "Onest, sans-serif",
          fontSize: "1.5rem",
          fontWeight: 600,
          color: "#374D82",
          textAlign: "center",
          lineHeight: "1.2",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          maxWidth: 320,
          zIndex: 2,
        }}>
          Reached <span style={{ color: '#F29807', fontWeight: 600 }}>2 million queer people</span> in STEM on TikTok
        </div>
      </div>

      {/* Our impact worldwide section - separate container */}
      <div style={{

        width: '100vw',
        marginLeft: 'calc(-50vw + 50%)',
        padding: '3em 2em',
        marginTop: 48,
        marginBottom: 48,
        textAlign: 'center',
      }}>
        <div style={{
          fontFamily: 'Onest, sans-serif',
          fontWeight: 700,
          fontSize: 32,
          color: '#374D82',
          marginBottom: 24,
          textAlign: 'left',
          marginLeft: 100,

        }}>
          Our impact worldwide...
        </div>
        <ImpactScrollImages
                images={[
                  "https://static.igem.wiki/teams/5556/inclusivity/group-32.webp",
                  "https://static.igem.wiki/teams/5556/inclusivity/group-33.webp",
                  "https://static.igem.wiki/teams/5556/inclusivity/group-34.webp",
                ]}
        />
        <div style={{
          fontFamily: 'Onest, sans-serif',
          fontWeight: 700,
          fontSize: 32,
          color: '#374D82',
          marginBottom: 50,
          textAlign: 'left',
          marginLeft: 100,
        }}>
          Explore our initiatives more in depth!
        </div>
        <div style={{
          display: 'flex',
          gap: 36,
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}>
          <button 
            onClick={() => window.location.href = '/mcgill/inclusivity-lgbtqia'}
            style={getButtonStyle('lgbtqia', '#FFD180')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 4px 12px 0 rgba(0,0,0,0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 2px 8px 0 rgba(0,0,0,0.04)';
            }}
          >2SLGBTQIA+</button>
          <button 
            onClick={() => window.location.href = '/mcgill/inclusivity-artsci'}
            style={getButtonStyle('artsci', '#FFB6C1')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 4px 12px 0 rgba(0,0,0,0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 2px 8px 0 rgba(0,0,0,0.04)';
            }}
          >ART & SCIENCE</button>
          <button 
            onClick={() => window.location.href = '/mcgill/inclusivity-internal'}
            style={getButtonStyle('internal', '#B3D1FF')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 4px 12px 0 rgba(0,0,0,0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 2px 8px 0 rgba(0,0,0,0.04)';
            }}
          >iGEM INTERNAL</button>
        </div>
      </div>
    </>
  );
}

