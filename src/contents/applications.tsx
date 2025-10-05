import { DescriptionBox } from "../components/DescriptionBox";
import { PageNavigation } from "../components/PageNavigation";
import { DropdownSection } from "../components/DropdownSection";

export function Applications() {
  // Define the navigation structure
  const navigationHeadings = [
    {
      id: 'heading-section',
      title: 'CRC',
      subHeadings: [
        { id: 'subheading-1-section', title: 'Subheading' },
        { id: 'subheading-2-section', title: 'Subheading 2' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Biomanufacturing',
      subHeadings: [
        { id: 'heading2-subheading-section', title: 'Subheading' }
      ]
    }
  ];

  // Style objects
  const styles = {
    headingContainer: {
      marginTop: '40px',
      marginBottom: '30px'
    },
    heading: {
      color: '#121212',
      margin: 0,
      fontSize: '2.5rem',
      fontWeight: 'bold' as const,
      display: 'flex',
      alignItems: 'center',
      gap: '15px'
    },
    separator: {
      backgroundColor: '#374D82',
      height: '4px',
      width: '100%',
      marginBottom: '30px'
    },
    paragraph: {
      color: "#31373F",
      fontFamily: "Onest",
      fontSize: "1.75rem",
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "normal",
      marginBottom: "20px"
    },
    highlight: {
      backgroundColor: '#8BB6E8',
      padding: '2px 4px'
    },
    highlightOrange: {
      backgroundColor: '#F4A261',
      padding: '2px 4px'
    },
    icon: {
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '2rem'
    },
    buttonContainer: {
      display: 'flex',
      justifyContent: 'center',
      gap: '5rem',
      marginTop: '2rem',
      flexWrap: 'wrap' as const
    },
    applicationButton: {
      borderRadius: '1.25rem',
      padding: '3rem 3rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      textDecoration: 'none',
      border: 'none',
      width: '20rem',
      height: '80px'
    },
    buttonText: {
      fontSize: '1.5rem',
      fontWeight: 'bold' as const,
      fontFamily: 'Onest',
      color: '#374D82',
      textAlign: 'center' as const
    }
  };

  return (
    <>
      {/* Description Box - Full Width */}
      <div className="row">
        <div className="col-12">
          <DescriptionBox>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
              tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim 
              veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea 
              commodo consequat.
            </p>
          </DescriptionBox>
        </div>
      </div>

      {/* Application Navigation Buttons */}
      <div className="row">
        <div className="col-12">
          <div style={styles.buttonContainer}>
            
            {/* Colorectal Cancer Button */}
            <div 
              style={{
                ...styles.applicationButton,
                borderRadius: '1.25rem',
                border: '0 solid #CD4F1D',
                background: 'rgba(255, 185, 105, 0.64)'
              }}
              onClick={() => window.location.href = '/mcgill/hp-gastrointestinal-therapeutic'}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <span style={styles.buttonText}>
                Colorectal Cancer
              </span>
            </div>

            {/* Natural Rubber Button */}
            <div 
              style={{
                ...styles.applicationButton,
                borderRadius: '1.25rem',
                border: '0 solid #4A6FC7',
                background: 'rgba(189, 222, 126, 0.68)'
              }}
              onClick={() => window.location.href = '/mcgill/hp-natural-rubber-manufacturing'}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <span style={styles.buttonText}>
                Natural Rubber
              </span>
            </div>

            {/* Wastewater Treatment Button */}
            <div 
              style={{
                ...styles.applicationButton,
                borderRadius: '1.25rem',
                background: 'rgba(164, 183, 232, 0.64)'
              }}
              onClick={() => window.location.href = '/mcgill/hp-wastewater-treatment'}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <span style={styles.buttonText}>
                Wastewater Treatment
              </span>
            </div>

          </div>
        </div>
      </div>

      {/* Sidebar Navigation and Main Content */}
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />

        {/* Main Content */}
        <div className="col-lg-9">
          
          {/* CRC Section */}
          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={{...styles.heading, fontSize: '2.5rem', fontWeight: 'bold'}}>
              CRC
            </h2>
          </div>
          <div style={styles.separator}></div>
          
          <div style={{
            backgroundColor: '#E8F0FE',
            border: '2px solid #6288E7',
            borderRadius: '15px',
            padding: '30px',
            marginBottom: '30px'
          }}>
            <p style={styles.paragraph}>
              Lorem ipsum <span style={styles.highlight}>dolor sit</span> amet, consectetur adipiscing elit, sed do 
              eiusmod tempor <span style={styles.highlightOrange}>incididunt</span> ut labore et dolore magna aliqua. Ut 
              enim ad minim veniam, quis nostrud exercitation ullamco laboris 
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in 
              reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla 
              pariatur. Excepteur sint occaecat cupidatat non proident, sunt in 
              culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Subheading">
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse 
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat 
              cupidatat non proident, sunt in culpa qui officia deserunt mollit 
              anim id est laborum.
            </p>
          </DropdownSection>

          {/* Biomanufacturing Section */}
          <div id="heading2-section" style={styles.headingContainer}>
            <h2 style={{...styles.heading, fontSize: '2.5rem', fontWeight: 'bold'}}>
              Biomanufacturing
            </h2>
          </div>
          <div style={styles.separator}></div>
          
          <p style={styles.paragraph}>
            Lorem ipsum <span style={styles.highlight}>dolor sit</span> amet, consectetur adipiscing elit, sed do 
            eiusmod tempor <span style={styles.highlightOrange}>incididunt</span> ut labore et dolore magna aliqua. Ut 
            enim ad minim veniam, quis nostrud exercitation ullamco laboris 
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in 
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla 
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in 
            culpa qui officia deserunt mollit anim id est laborum.
          </p>

          {/* Subheading for Biomanufacturing */}
          <DropdownSection title="Subheading">
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse 
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat 
              cupidatat non proident, sunt in culpa qui officia deserunt mollit 
              anim id est laborum.
            </p>
          </DropdownSection>

        </div>
      </div>
    </>
  );
}