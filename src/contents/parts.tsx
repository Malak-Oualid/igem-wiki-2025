import { PageNavigation} from "../components";

export function Parts() {
  
  // Define the navigation structure
  const navigationHeadings = [
    {
      id: 'introduction-section',
      title: 'Introduction',
    },
    {
      id: 'parts-section',
      title: 'Parts',
    },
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
      fontWeight: 'bold' as const
    },
    separator: {
      backgroundColor: '#374D82',
      height: '4px',
      width: '100%',
      marginBottom: '30px'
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
      backgroundColor: '#8BB6E8',
      padding: '2px 4px'
    },
    highlightOrange: {
      backgroundColor: '#F4A261',
      padding: '2px 4px'
    }
  };

  return (
    <>
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />

        {/* Main Content */}
        <div className="col-lg-9">
         
                    {/* Heading 4 Section */}
          <div id="introduction-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Introduction
            </h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
             Built on the pillars of synthetic biology, Cohera is a toolbox 
             that allows researchers to efficiently engineer strong and reversible 
             cell-cell adhesion across species via tailored membrane proteins. 
             Just as different cells can cooperate to achieve a common goal, 
             each of Cohera’s core parts work together to form a functional system.
              <br></br><br></br>
              To see how the principles of modularity and abstraction underlie 
              our design, one can view the core parts in our Collection as 
              instantiations of the following abstract components:
              <br></br><br></br>
              <ul> 
              <li>an organism-compatible membrane anchor domain;</li>
              <li>a protease recognition site;</li>
              <li>a protein domain that confers the primary function of either 
                adhesion or proteolysis.</li>
              </ul>
              <br></br>
              While we have chosen to fill these roles with specific parts 
              that worked best for our proof-of-concept, these basic modules 
              can easily be customized and interchanged depending on the 
              specific needs of the user, allowing Cohera to be widely applicable.
              <br></br><br></br>
              For instance, an additional protease and its corresponding 
              recognition site can be integrated with our existing parts to 
              allow for different sets of bonds to be cleaved at different times, 
              separating only select cells. The same can be done with additional 
              adhesion domains: by enabling the selective adhesion of specific 
              cell populations within a heterogeneous mixture, a diversity of 
              structures can be formed with minimal effort. Similarly, we can 
              swap out the anchor domain of a composite part to allow it to 
              function in another organism, such as microalgae.
              <img src="https://static.igem.wiki/teams/5556/wetlabparts/parts-collection-graphic.webp" 
              alt="example-of-parts" style={{width: "100%", height: "auto", padding: "30px", objectFit: "contain"}}></img>
              The design of our Collection enables these flexible modifications 
              to be completed with ease, allowing other synthetic biologists 
              to build their own twists to Cohera in the blink of an eye. 
              The possibilities are endless—we can’t wait to see what future 
              iGEMers build with Cohera!
              <br></br><br></br>
              For more detail on how we selected the specific parts used in 
              our proof-of-concept, see the Parts section below as well as 
              our <a href="http://2025.igem.wiki/mcgill/design"
              className="custom-link">Design page</a>.
          </p>

          {/* Heading Section */}
          <div id="parts-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Parts
            </h2>
          </div>
          <div style={styles.separator}></div>
          
          <p style={styles.paragraph}>
          The centre of our Part Collection consists of our membrane-anchored 
          adhesion proteins—the SpyTag and SpyCatcher pair—and membrane-anchored 
          protease. Cells are covalently held together by the spontaneous 
          SpyTag-SpyCatcher isopeptide bond. This interaction, while 
          typically irreversible, can be undone through directed cleavage 
          at a protease recognition site engineered into the flexible GS-linker 
          region of the membrane proteins. For our proof-of-concept, we have 
          selected the tobacco etch virus (TEV) protease, a well-characterized 
          cysteine protease commonly used in molecular biology labs.
          <img src="https://static.igem.wiki/teams/5556/wetlabparts/parts-table-3.webp" 
          alt="parts-table-1" style={{width: "100%", height: "auto", padding: "10px", objectFit: "contain"}}></img>
          <img src="https://static.igem.wiki/teams/5556/wetlabparts/parts-table-4.webp" 
          alt="parts-table-2" style={{width: "100%", height: "auto", padding: "10px", objectFit: "contain"}}></img>
          To support other iGEMers in building upon the foundation laid 
          out by Cohera, we have also included and characterized composite 
          parts that can be used to validate the proper function and implementation 
          of the system. A GFP fusion with SpyTag can be used to test the activity 
          of surface-displayed SpyCatcher. A GFP-RFP Förster resonance energy transfer 
          (FRET) pair connected by a linker containing the TEV protease recognition 
          site can be used to assess the activity of the membrane-anchored protease. 
          These parts are not specific to the hosts we elected to work with—they 
          are universal diagnostic tools that can be used to troubleshoot the 
          implementation of Cohera into all possible chassis. 
          <img src="https://static.igem.wiki/teams/5556/wetlabparts/parts-table-5.webp" 
          alt="parts-table-3" style={{width: "100%", height: "auto", padding: "10px", objectFit: "contain"}}></img>
          By enabling greater control over interorganismal assemblies, 
          we envision Cohera and its parts as keys, opening doors to 
          multicellular systems previously not achievable. Engineers 
          across the world can easily use, modify, and expand this 
          Part Collection according to their needs. To read more about 
          select use cases of Cohera that our team has investigated, 
          see our <a href="http://2025.igem.wiki/mcgill/applications"
          className="custom-link">Applications page</a>.
          </p>
        </div>
      </div>
    </>
  );
}
