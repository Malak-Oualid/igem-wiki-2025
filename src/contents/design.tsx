import { DescriptionBox } from "../components/DescriptionBox";
import { DropdownSection } from "../components/DropdownSection";
import { ImpactScrollImages } from "../components/ImpactScrollImages";
import { PageNavigation } from "../components/PageNavigation";

export function Design() {
  // Define the navigation structure
  const navigationHeadings = [
    {
      id: "heading-section",
      title: "Introduction",
      subHeadings: [
        { id: "subheading-1-section", title: "Subheading" },
        { id: "subheading-2-section", title: "Subheading 2" },
      ],
    },
    {
      id: "heading2-section",
      title: "Our System",
      subHeadings: [
        { id: "heading2-subheading-section", title: "Subheading" },
        { id: "heading2-subheading2-section", title: "Subheading 2" },
      ],
    },
    {
      id: "heading3-section",
      title: "Impact",
      subHeadings: [
        { id: "heading2-subheading-section", title: "Subheading" },
        { id: "heading2-subheading2-section", title: "Subheading 2" },
      ],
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
      marginBottom: "20px",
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
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />

        {/* Main Content */}
        <div className="col-lg-9">
          {/* Initial Description Box */}
          <DescriptionBox>
            <p>
              <b>BOLD LOREM </b>Lorem ipsum dolor sit amet, consectetur
              adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo
              consequat.
            </p>
          </DescriptionBox>

          {/* Heading Section */}
          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Introduction</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            Lorem ipsum <span style={styles.highlight}>dolor sit</span> amet,
            consectetur adipiscing elit, sed do eiusmod tempor{" "}
            <span style={styles.highlightOrange}>incididunt</span> ut labore et
            dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute irure dolor in reprehenderit in voluptate velit
            esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
          <img
            src="/mcgill/desc-intro.png"
            alt="Description"
            style={{ width: "100%", height: "auto", marginBottom: 20 }}
          />

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Subheading">
            <div id="subheading-1-section">
              <p>
                Content for the first subheading goes here. This demonstrates
                the dropdown structure that matches the layout shown in the
                image.
              </p>
            </div>
          </DropdownSection>

          {/* Subheading 2 using DropdownSection */}
          <DropdownSection title="Subheading 2">
            <div id="subheading-2-section">
              <p>
                Content for the second subheading goes here with additional
                information and explanations in the dropdown section.
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 Section */}
          <div id="heading2-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Our System</h2>
          </div>
          <div style={styles.separator}></div>
          <p style={styles.paragraph}>
            Lorem ipsum <span style={styles.highlight}>dolor sit</span> amet,
            consectetur adipiscing elit, sed do eiusmod tempor{" "}
            <span style={styles.highlightOrange}>incididunt</span> ut labore et
            dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute irure dolor in reprehenderit in voluptate velit
            esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
          <img
            src="/mcgill/desc-intro.png"
            alt="Description System"
            style={{ width: "100%", height: "auto", marginBottom: 8 }}
          />
          <div
            style={{
              color: "#31373F",
              fontFamily: "Onest",
              fontSize: "16px",
              fontStyle: "normal",
              fontWeight: 400,
              lineHeight: "normal",
              marginBottom: "5em",
              textAlign: "left",
            }}
          >
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
            officia deserunt mollit anim id est laborum.
          </div>

          <p style={styles.paragraph}>
            Lorem ipsum <span style={styles.highlight}>dolor sit</span> amet,
            consectetur adipiscing elit, sed do eiusmod tempor{" "}
            <span style={styles.highlightOrange}>incididunt</span> ut labore et
            dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute irure dolor in reprehenderit in voluptate velit
            esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>

          <img
            src="/mcgill/desc-cell-shake.gif"
            alt="cell shake"
            style={{ width: "100%", height: "auto", marginBottom: 8 }}
          />

          <p style={styles.paragraph}>
            Lorem ipsum <span style={styles.highlight}>dolor sit</span> amet,
            consectetur adipiscing elit, sed do eiusmod tempor{" "}
            <span style={styles.highlightOrange}>incididunt</span> ut labore et
            dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute irure dolor in reprehenderit in voluptate velit
            esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
          <img
            src="/mcgill/desc-intro.png"
            alt="Description System"
            style={{ width: "100%", height: "auto", marginBottom: 8 }}
          />
          <div
            style={{
              color: "#31373F",
              fontFamily: "Onest",
              fontSize: "16px",
              fontStyle: "normal",
              fontWeight: 400,
              lineHeight: "normal",
              marginBottom: "5em",
              textAlign: "left",
            }}
          >
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
            officia deserunt mollit anim id est laborum.
          </div>
          {/* Heading 2 - Subheading 1 using DropdownSection */}
          <DropdownSection title="Subheading">
            <div id="heading2-subheading-section">
              <p>
                Content for the first subheading under Heading 2. This shows how
                nested content can be organized with the dropdown component.
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Subheading 2">
            <div id="heading2-subheading2-section">
              <p>
                Final subheading content with detailed explanations and
                comprehensive information in the dropdown section.
              </p>
            </div>
          </DropdownSection>
          <div id="heading3-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Impact</h2>
            <div style={styles.separator}></div>
            <div style={{ marginBottom: 30 }}></div>
            <p style={styles.paragraph}>
              Lorem ipsum <span style={styles.highlight}>dolor sit</span> amet,
              consectetur adipiscing elit, sed do eiusmod tempor{" "}
              <span style={styles.highlightOrange}>incididunt</span> ut labore
              et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo
              consequat. Duis aute irure dolor in reprehenderit in voluptate
              velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
              occaecat cupidatat non proident, sunt in culpa qui officia
              deserunt mollit anim id est laborum.
            </p>

            <div>
              <ImpactScrollImages
                images={[
                  "/mcgill/desc-impact-1.png",
                  "/mcgill/desc-impact-2.png",
                  "/mcgill/desc-impact-3.png",
                  "/mcgill/desc-impact-4.png",
                ]}
              />
            </div>
            <div
              style={{
                fontFamily: "Onest",
                fontSize: "16px",
                fontStyle: "normal",
                fontWeight: 400,
                lineHeight: "normal",
                marginBottom: "5em",
                textAlign: "left",
              }}
            >
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
              officia deserunt mollit anim id est laborum.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
