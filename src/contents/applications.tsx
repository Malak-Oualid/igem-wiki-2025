import { DescriptionBox } from "../components/DescriptionBox";

export function Applications() {

  // Style objects
  const styles = {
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

  const handleNavigation = (page: string) => {
    window.location.href = `/${page}`;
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
              onClick={() => handleNavigation('mcgill/colorectal-cancer-therapeutic')}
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
                background: 'rgba(189, 222, 126, 0.68)',
                
              }}
              onClick={() => handleNavigation('mcgill/natural-rubber-manufacturing')}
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
              onClick={() => handleNavigation('mcgill/wastewater-treatment')}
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
    </>
  );
}