import { DescriptionBox } from "../components/DescriptionBox";
import { DropdownSection } from "../components/DropdownSection";
import { PageNavigation } from "../components/PageNavigation";
import { SectionHeader } from "../components/SectionHeader";

export function Internal() {
  // Get current path to determine active button
  const currentPath = window.location.pathname;
  
  // Button configuration with active states
  const getButtonStyle = (buttonPath: string, defaultColor: string) => {
    const isActive = currentPath.includes(buttonPath);
    return {
      background: isActive ? defaultColor : '#D3D3D3',
      color: isActive ? '#374D82' : '#666666',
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

  // Define the navigation structure
  const navigationHeadings = [
    {
      id: "Study Results",
      title: "Study Results",
      subHeadings: [],
    },
    {
      id: "Calls To Action",
      title: "Calls To Action",
      subHeadings: [],
    },
    {
      id: "Guidlines to Conducting an Ethical Study",
      title: "Guidlines to Conducting an Ethical Study",
      subHeadings: [],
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
    },
    separator: {
      backgroundColor: "#374D82",
      height: "4px",
      width: "100%",
      marginBottom: "30px",
    },
    paragraph: {
       color: '#31373F',
      fontFamily: 'Onest, sans-serif',
      fontSize: '1.75rem',
      fontStyle: 'normal',
      fontWeight: 400,
      lineHeight: 'normal'
    },
    highlight: {
      backgroundColor: "#8BB6E8",
      padding: "2px 4px",
    },
    highlightOrange: {
      backgroundColor: "#F4A261",
      padding: "2px 4px",
    },
  };

  return (
    <>
      {/* under header flag */}
      <div
        style={{
          marginBottom: "3rem",
          position: "relative",
          width: "100vw",
          marginLeft: "calc(-50vw + 50%)",
        }}
      >
        <div
          id="empowering-section"
          style={{
            background: "#A8BDF4",
            borderRadius: "0px 15px 15px 0px",
            padding: "20px 60px 20px 20px",
            display: "inline-block",
            marginBottom: "20px",
            width: "70rem",
          }}
        >
          <h2
            style={{
              ...styles.heading,
              color: "#374D82",
              fontSize: "2rem",
              marginLeft: "2rem",
            }}
          >
            Financial, Institutional and Language Barriers
          </h2>
        </div>
      </div>

      <DescriptionBox>
      Stuff about survey
      </DescriptionBox>

      {/* Goals Section */}
      <div id="goals-section" style={styles.headingContainer}>
        <h2
          style={{
            ...styles.heading,
            fontSize: "2rem",
            marginBottom: "4rem",
          }}
        >
          This is why at McGill iGEM, we set two critical goals:
        </h2>
      </div>

      {/* Goal 1 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "30px",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginTop: "5px",
          }}
        >
          <img
            src="https://static.igem.wiki/teams/5556/inclusivity/funding.webp"
            alt="microscope"
            style={{ width: "8rem", height: "8rem" }}
          />
        </div>
        <div style={{ alignItems: "center", display: "flex" }}>
          <h3
            style={{
              color: "#31373F",
              fontFamily: "Open Sans",
              fontSize: "1.5rem",
              fontStyle: "normal",

              lineHeight: "normal",
            }}
          >
            Financial Barriers text
          </h3>
        </div>
      </div>

      {/* Goal 2 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "30px",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginTop: "5px",
          }}
        >
          <img
            src="https://static.igem.wiki/teams/5556/inclusivity/globe.webp"
            alt="globe"
            style={{ width: "8rem", height: "8rem" }}
          />
        </div>
        <div>
          <h3
            style={{
              color: "#31373F",
              fontFamily: "Open Sans",
              fontSize: "1.5rem",
              fontStyle: "normal",
            }}
          >
            Institutional Barriers text
          </h3>
        </div>
      </div>
      {/* Goal 1 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "30px",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginTop: "5px",
          }}
        >
          <img
            src="https://static.igem.wiki/teams/5556/inclusivity/language.webp"
            alt="microscope"
            style={{ width: "8rem", height: "8rem" }}
          />
        </div>
        <div style={{ alignItems: "center", display: "flex" }}>
          <h3
            style={{
              color: "#31373F",
              fontFamily: "Open Sans",
              fontSize: "1.5rem",
              fontStyle: "normal",

              lineHeight: "normal",
            }}
          >
            language barriers text
          </h3>
        </div>
      </div>
      <DropdownSection title="Citations"> </DropdownSection>
        <SectionHeader title="Our Initiatives" color="#121212" />
      
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />

        {/* Main Content */}
        <div className="col-lg-9">
              <p style={styles.paragraph}>
            Lorem ipsum <span style={styles.highlight}>dolor sit</span> amet, consectetur adipiscing elit, sed do
            eiusmod tempor <span style={styles.highlightOrange}>incididunt</span> ut labore et dolore magna aliqua. Ut
            enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
          {/* Heading Section */}
          <div id="Study Results" style={styles.headingContainer}>
            <h2 style={styles.heading}>
            Study Results           </h2>
          </div>
          <div style={styles.separator}></div>
            <p style={styles.paragraph}>
            Blurb intoducing survey
            </p>
          {/* Heading Section */}
          <div id="Calls To Action" style={styles.headingContainer}>
            <h2 style={styles.heading}>
            Calls To Action           </h2>
          </div>
          <div style={styles.separator}></div>
            <p style={styles.paragraph}>
            Blurb intoducing calls to action
            </p>
            <img src="https://static.igem.wiki/teams/5556/inclusivity/survey/call-to-action.webp" 
            alt="Calls to action graphic" style={{ width: "60rem" }}>
            </img>
          {/* Heading Section */}
          <div id="Guidlines to Conducting an Ethical Study" style={styles.headingContainer}>
            <h2 style={styles.heading}>
            Guidlines to Conducting an Ethical Study           </h2>
          </div>
          <div style={styles.separator}></div>
            <p style={styles.paragraph}>
            Blurb intoducing guidelines
            </p>
          
        </div>
      </div>
       <div style={{
          display: 'flex',
          gap: 36,
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}>
          <button 
            onClick={() => window.location.href = '/mcgill/inclusivity-lgbtqia'}
            style={getButtonStyle('/mcgill/inclusivity-lgbtqia', '#FFD180')}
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
            style={getButtonStyle('/mcgill/inclusivity-artsci', '#FFB6C1')}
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
            style={getButtonStyle('/mcgill/inclusivity-internal', '#B3D1FF')}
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
    </>
  );
}
