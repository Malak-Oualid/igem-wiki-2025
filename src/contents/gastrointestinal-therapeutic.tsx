import { PageNavigation, DescriptionBox, DropdownSection } from "../components";
import { useState } from "react";

export function GastrointestinalTherapeutic() {
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [hoveredStar, setHoveredStar] = useState<boolean>(false);
  const navigationHeadings = [
    {
      id: "heading-section",
      title: "Dr. Corinne Maurice - Initial",
      // subHeadings: [
      //   {id: "heading-subheading-section", title: "Consultation Summary"}
      // ]
    },
     {
      id: "heading2-section",
      title: "Dr. Andrew Blackadar",
    },
     {
      id: "heading3-section",
      title: "Project Milestone",
    },
     {
      id: "heading4-section",
      title: "Dr. Shuaiqi Guo",
    },
     {
      id: "heading5-section",
      title: "Dr. Christian Zalai",
    },
     {
      id: "heading6-section",
      title: "Dr. Miranda Wallace",
    },
    {
      id: "heading7-section",
      title: "Dr. Daniel Roderer",
    },
    {
      id: "heading8-section",
      title: "Dr. Jennifer Bell",
    },
    {
      id: "heading9-section",
      title: "Patient Engagement",
      subHeadings: [
        {id: "heading9-subheading-section", title: "Identify"},
        {id: "heading9-subheading-2-section", title: "Prioritize"},
        {id: "heading9-subheading-3-section", title: "Seek Guidance"},
        {id: "heading9-subheading-4-section", title: "Review"},
        {id: "heading9-subheading-5-section", title: "Consult"},
        {id: "heading9-subheading-6section", title: "Implement"},
        {id: "heading9-subheading-7-section", title: "Reflect"},
        {id: "heading9-subheading-8-section", title: "The Honest Broker"}
      ],
    },
    {
      id: "heading10-section",
      title: "Dr. Agnes Klein",
    },
     {
      id: "heading11-section",
      title: "Best of ASCO Conference",
    },
     {
      id: "heading12-section",
      title: "Dr. Corinne Maurice - Revisiting",
    },
    {
      id: "heading13-section",
      title: "Dr. Irah King",
    },
    {
      id: "heading14-section",
      title: "A Human Practices Collaboration",
    },
    {
      id: "heading15-section",
      title: "Closing the Loop",
      subHeadings: [
        {id: "heading15-subheading-section", title: "Safety"},
        {id: "heading15-subheading-section", title: "Accessibility"},
        {id: "heading15-subheading-section", title: "Transparency"}
      ]
    },
    {
      id: "heading15-section",
      title: "References"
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
    <div className="page-wrapper" style={{ background: "none" }}>
      {/* Hero/Header Section with background */}
      <div
        style={{
          backgroundImage: "url(https://static.igem.wiki/teams/5556/home/background-colorectal.webp)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "400px",
          position: "relative",
          display: "flex",
          alignItems: "stretch",
          padding: "0",
          width: "100vw",
          marginLeft: "calc(50% - 50vw)",
        }}
      >
        <div
          className="container"
          style={{
            position: "relative",
            zIndex: 10,
            background: "none",
            display: "flex",
            alignItems: "stretch",
            padding: "60px 0",
          }}
        >
          <div className="row" style={{ flex: 1, alignItems: "stretch" }}>
            <div
              className="col-12"
              style={{ display: "flex", alignItems: "stretch" }}
            >
              {/* Header layout with circular element and text box */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5em",
                  width: "100%",
                  minHeight: "100%",
                }}
              >
                <div
                  style={{
                    width: "20em",
                    height: "20em",
                    borderRadius: "50%",
                    border: "0.5em solid #BF8297",
                    background: "none !important",
                    backgroundColor: "transparent !important",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src="https://static.igem.wiki/teams/5556/hp/crc-page-icon.webp"
                    alt="Gastrointestinal Therapeutic"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
                {/* Text box with SVG mask and border overlay */}

                {/* SVG mask and border overlay */}
                <svg
                  width="1000"
                  height="400"
                  viewBox="0 0 1200 400"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g filter="url(#filter0_d_295_102)">
                    <mask id="path-1-inside-1_295_102" fill="white">
                      <path d="M1196 390H14.5C61 339 89 272 89 200C89 122 57 52 6 0H1196V390Z" />
                    </mask>
                    <path
                      d="M1196 390H14.5C61 339 89 272 89 200C89 122 57 52 6 0H1196V390Z"
                      fill="#F4EBEF"
                    />
                    <path
                      d="M1196 390V395H1201V390H1196ZM14.5 390L8.5 384L-2 395H14.5V390ZM6 0V-5H-10L1 6L6 0ZM1196 0H1201V-5H1196V0ZM1196 390V385H14.5V390V395H1196V390ZM14.5 390L20.5 396C68 342 97 273 97 200H89C89 272 61 339 14.5 390ZM89 200H97C97 120 63 48 8 6L6 0L1 6C57 52 89 122 89 200ZM6 0V5H1196V0V-5H6V0ZM1196 0H1191V390H1196H1201V0H1196Z"
                      fill="#BF8297"
                      mask="url(#path-1-inside-1_295_102)"
                    />
                  </g>
                  {/* Wrapped text using foreignObject for automatic line wrapping */}
                  <foreignObject x="12%" y="8%" width="85%" height="84%">
                    <div
                      style={{
                        fontFamily: "Onest, sans-serif",
                        color: "#31373F",
                      }}
                    >
                      <h2
                        style={{
                          margin: 0,
                          fontWeight: 600,
                          fontSize: 30,
                          lineHeight: 0.8,
                          textAlign: "center",
                        }}
                      >
                        A Team Member's Perspective: Our Application Spearhead
                      </h2>

                      <div
                        style={{
                          marginTop: 18,
                          fontSize: 19,
                          lineHeight: 1.25,
                          textAlign: "left",
                        }}
                      >
                        <p style={{ margin: 0 }}>
                          Genetic illness means living with uncertainty. You can do everything right—eat well, stay active, take care of yourself—and still inherit something you never chose. My dad was diagnosed with ulcerative colitis in his twenties, then faced colorectal cancer later on. His options were brutal: risk the cancer spreading, or have his colon removed entirely. Even after choosing the second choice, his life changed forever because of something passed down from his father and his father’s mother before that.
                        </p>
                        <p style={{ margin: "10px 0 0 0" }}>
                          Now I wait for the same possibility. Maybe in thirty years, I’ll be facing the same decision my dad did, and my kids decades after me. Unless something changes, the choices stay the same—none without sacrifice. But those thirty years also give me a chance to help create another option: treatments that provide safety without compromise and support a better quality of life. That’s why Cohera matters to me. It’s not just about giving my dad another choice; it’s about giving future generations more than the two options we have right now. To me, Cohera is a chance to walk the road less travelled and live free from the weight of an uncertain future.

                        </p>
                      </div>
                    </div>
                  </foreignObject>
                  <defs>
                    <filter
                      id="filter0_d_295_102"
                      x="0"
                      y="0"
                      width="1200"
                      height="400"
                      filterUnits="userSpaceOnUse"
                      color-interpolation-filters="sRGB"
                    >
                      <feFlood flood-opacity="0" result="BackgroundImageFix" />
                      <feColorMatrix
                        in="SourceAlpha"
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                        result="hardAlpha"
                      />
                      <feOffset dy="4" />
                      <feGaussianBlur stdDeviation="2" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                      />
                      <feBlend
                        mode="normal"
                        in2="BackgroundImageFix"
                        result="effect1_dropShadow_295_102"
                      />
                      <feBlend
                        mode="normal"
                        in="SourceGraphic"
                        in2="effect1_dropShadow_295_102"
                        result="shape"
                      />
                    </filter>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ marginBottom: "5em" }}>
        {/* Icon + Text Section */}
        <div
          style={{
            margin: "3em 0 2em 0",
            display: "flex",
            flexDirection: "column",
            gap: "2.5em",
            maxWidth: "900px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          {/* Row 1 */}
          <div style={{ display: "flex", alignItems: "center", gap: "2em" }}>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: "98px",
                minHeight: "98px",
              }}
            >
              <svg
                width="98"
                height="98"
                viewBox="0 0 98 98"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M56.543 82.2663C56.4137 84.0941 55.6866 85.6682 54.3447 87.0124C52.8588 88.5007 51.0888 89.2356 49.001 89.2331H49C46.9144 89.2331 45.1444 88.4986 43.6582 87.0124C42.3166 85.6707 41.5883 84.0964 41.457 82.2663H56.543ZM64.7334 70.0163V76.9831H33.2666V70.0163H64.7334ZM49 8.7663C57.3466 8.76362 64.4253 11.6799 70.2705 17.5251C76.1157 23.3703 79.0307 30.4479 79.0254 38.7917L79.0215 39.2975C78.9397 44.5109 77.5913 49.3419 74.9756 53.8005C72.2996 58.3618 68.6913 62.0035 64.1455 64.7331H33.8545C29.3114 62.0035 25.7031 58.362 23.0244 53.8005C20.3217 49.198 18.9719 44.1986 18.9746 38.7917C18.9746 30.4421 21.891 23.3648 27.7334 17.5251C33.5759 11.6853 40.6532 8.76901 49 8.7663ZM49 15.7331C42.5827 15.7331 37.1205 17.9719 32.6504 22.4421C28.1803 26.9122 25.9414 32.3744 25.9414 38.7917C25.9414 42.5614 26.7984 46.0937 28.5127 49.3796C30.227 52.6656 32.6564 55.4256 35.79 57.6559L35.9453 57.7663H62.0537L62.21 57.6559C65.3464 55.4256 67.7768 52.6658 69.4912 49.3796C71.2055 46.0936 72.0613 42.5614 72.0586 38.7917L72.0518 38.1931C71.9162 32.0341 69.6801 26.7726 65.3496 22.4421C60.8795 17.9719 55.4173 15.7331 49 15.7331Z"
                  fill="#C95F74"
                  stroke="#FEFDF5"
                  stroke-width="1.2"
                />
              </svg>
            </span>
            <span
              style={{
                color: "#31373F",
                fontFamily: "Open Sans, Arial, sans-serif",
                fontSize: "2.20em",
                fontStyle: "normal",
                fontWeight: 600,
                lineHeight: "normal",
              }}
            >
             <i> Critical Academic Consultation </i> <br></br> Dr. Miranda Wallace

            </span>
          </div>
          {/* Row 2 */}
          <div style={{ display: "flex", alignItems: "center", gap: "2em" }}>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: "105px",
                minHeight: "105px",
              }}
            >
              <svg
                width="105"
                height="105"
                viewBox="0 0 105 105"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M30.625 91.875H74.375M52.5 13.125V91.875M13.125 30.625H21.875C30.625 30.625 43.75 26.25 52.5 21.875C61.25 26.25 74.375 30.625 83.125 30.625H91.875M70 70L83.125 35L96.25 70C92.4437 72.8437 87.85 74.375 83.125 74.375C78.4 74.375 73.8063 72.8437 70 70ZM8.75 70L21.875 35L35 70C31.1937 72.8437 26.6 74.375 21.875 74.375C17.15 74.375 12.5563 72.8437 8.75 70Z"
                  stroke="#C95F74"
                  stroke-width="5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            <span
              style={{
                color: "#31373F",
                fontFamily: "Open Sans, Arial, sans-serif",
                fontSize: "2.20em",
                fontStyle: "normal",
                fontWeight: 600,
                lineHeight: "normal",
              }}
            >
                <i>Creating a Responsible Project – Best Practices Report </i><br></br> Integrating the Perspectives of Vulnerable Populations in iGEM Research
            </span>
          </div>
          {/* Row 3 */}
          <div style={{ display: "flex", alignItems: "center", gap: "2em" }}>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: "89px",
                minHeight: "89px",
              }}
            >
              <svg
                width="89"
                height="89"
                viewBox="0 0 89 89"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M45.8109 17.7351L18.2784 45.2695C15.1494 48.3989 13.3916 52.6431 13.3916 57.0685C13.3916 61.4938 15.1494 65.738 18.2784 68.8674C19.828 70.417 21.6676 71.6463 23.6922 72.4849C25.7169 73.3235 27.8869 73.7552 30.0783 73.7552C32.2698 73.7552 34.4398 73.3235 36.4644 72.4849C38.489 71.6463 40.3287 70.417 41.8782 68.8674L74.6562 36.0913C75.6894 35.0583 76.5091 33.8318 77.0683 32.4819C77.6275 31.132 77.9153 29.6852 77.9153 28.2241C77.9153 26.763 77.6275 25.3162 77.0683 23.9663C76.5091 22.6165 75.6894 21.39 74.6562 20.3569C73.6231 19.3236 72.3966 18.504 71.0468 17.9448C69.6969 17.3856 68.2501 17.0978 66.789 17.0978C65.3278 17.0978 63.881 17.3856 62.5312 17.9448C61.1813 18.504 59.9548 19.3236 58.9217 20.3569L26.1456 53.1348C25.629 53.6514 25.2192 54.2646 24.9396 54.9396C24.66 55.6145 24.5161 56.3379 24.5161 57.0685C24.5161 57.799 24.66 58.5224 24.9396 59.1973C25.2192 59.8723 25.629 60.4855 26.1456 61.0021C27.1888 62.0449 28.6033 62.6307 30.0783 62.6307C31.5533 62.6307 32.9679 62.0449 34.011 61.0021L61.5454 33.4677"
                  stroke="#C95F74"
                  stroke-width="5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            <span
              style={{
                color: "#31373F",
                fontFamily: "Open Sans, Arial, sans-serif",
                fontSize: "2.20em",
                fontStyle: "normal",
                fontWeight: 600,
                lineHeight: "normal",
              }}
            >
              <i>Where One Project Ends, the Next Begins</i><br></br> A Collaboration Between McGill iGEM and iGEM Concordia

            </span>
          </div>
        </div>
      </div>
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />

        {/* Main Content */}
        <div className="col-lg-9">
          {/* Initial Description Box */}
          <DescriptionBox>
            <p>
              Within the sphere of human health, the Cohera tool can be leveraged to enhance the retention of live microbial therapies in the gut. <a href="http://2025.igem.wiki/mcgill/applications" className="custom-link">Click here</a> to learn more about the design of this application. <br></br><br></br>
              To ensure that we are applying our tool in a technically sound, safe, and patient-centred manner, we have conducted  <span style={{ color: "#F4A261", fontWeight: "bold"}}> 14 application specific consultations</span> throughout the design process.
              Scroll to learn more about our health-based Human Practices work.

            </p>
          </DescriptionBox>

          {/* Heading Section */}
          <div id="heading-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
              <img
              src="https://static.igem.wiki/teams/5556/hp/corinne-maurice-0614.webp"
              alt="Dr. Corinne Maurice"
              style={{
                width: "112px",
                height: "112px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #8FA8D3",
                marginRight: "0.5em",
                flexShrink: 0,
              }}
            />
            <h2 style={styles.heading}>Dr. Corinne Maurice - Initial</h2>
          </div>
          <div style={styles.separator}></div>
          {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
              <p style={styles.paragraph}>
            Dr. Corinne Maurice is an expert in microbiology, with a focus on the human gut microbiota and bacteriophages. She currently works as an assistant professor in the Department of Microbiology and Immunology at McGill. <br></br><br></br>
            During our first consultation with Dr. Maurice back at Cohera’s early stages, she helped plant the seed of applying our system to a use case within the human body. While the consultation primarily focused on the feasibility of using click chemistry (initially through non-canonical amino acid integration) to covalently adhere microbes, Dr. Maurice also raised the idea of a potential application in human health.<br></br><br></br>
            She explained how we would need to iron out a use case for any ‘clicking system’ we develop, and that there could be options for such an <b> application within the gut microbiome. </b>However, our team would first need to find a compelling reason for doing so, as regulations are strict for introducing any new type of live microbe (or microbial system) into the body. <br></br>
          </p>
            </div>
          </DropdownSection>
          
           {/* Heading2 Section */}
          <div id="heading2-section" style={{
            ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",}}>

              <img
              src="https://static.igem.wiki/teams/5556/hp/andrew-blackadar-correct.webp"
              alt="Dr. Andrew Blackadar"
              style={{
                width: "112px",
                height: "112px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #8FA8D3",
                marginRight: "0.5em",
                flexShrink: 0,
              }}
            />
            <h2 style={styles.heading}>Dr. Andrew Blackadar</h2>
          </div>
          <div style={styles.separator}></div>

          
          <DropdownSection title="Consultation Summary">
            <div>
              <p style={styles.paragraph}>
            Dr. Andrew Blackadar is a rural family medicine physician working in Nova Scotia, Canada. We consulted with Dr. Blackadar to explore a preliminary idea of <b> a cancer-based application </b> of our system in the body. <br></br><br></br>
            Our initial proposal was to use an adhesion system for <b> targeted oncologic microbial therapy in either the uterus or the bladder. </b> Dr. Blackadar helped steer us away from either of these two applications by providing us with descriptions of current treatment options and patient experience. <br></br><br></br>
            In terms of developing an alternative treatment for uterine cancer, Dr. Blackadar described the <b> high effectiveness of current surgical options </b> and the concerns a doctor would have down the line of <b> prescribing a microbial therapy </b>as an alternative to relatively low-risk surgeries.<br></br><br></br>
            Regarding a bladder cancer therapeutic, Dr. Blackadar spoke to the current treatability of bladder cancers and a <b> diminished need for alternative options.</b> <br></br><br></br>
            While we initially viewed this as a roadblock to applying our system in an oncologic context, this consultation later proved critical in identifying <b> a niche in oncology </b> where our system will be needed. <br></br><br></br>
          </p>
            </div>
          </DropdownSection>
          {/* Heading3 Section */}
          <div id="heading3-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Project Milestone</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            A turning point in our journey was the discovery of the paper, <i> "A yeast-based oral therapeutic delivers immune checkpoint inhibitors to reduce intestinal tumor burden" </i><a href="https://pubmed.ncbi.nlm.nih.gov/39571582/" className="custom-link">[1]</a>. This paper, published at Washington University in St. Louis in January 2025, outlines advancements in utilizing engineered yeast-based live microbial therapies to shrink and potentially eliminate gastrointestinal tumours. <br></br><br></br>
            This paper piqued our curiosity as a team planning on working with both yeast and bacteria. In particular, we began to see a clear need for the use of our system in gastrointestinal applications after reading the line, <i> “<b>Increasing the GI transit time </b>and enhancing the localization [of the probiotic strain] to the tumor microenvironment <b> could improve its efficacy </b>in future optimizations of this therapeutic delivery platform. Additionally, <b> the incorporation of kill switches </b> and auxotrophic mechanisms <b> could alleviate biocontainment concerns </b> in future design iterations” </i> <a href="https://pubmed.ncbi.nlm.nih.gov/39571582/" className="custom-link">[1]</a>. <br></br><br></br>
            After reading about these gaps in current research (retention, localization, and the need for a kill switch), we began investigating how we could best implement Cohera to meet the <b> need for improved yeast-based live microbial therapies. </b><br></br><br></br>


          </p>
           {/* Heading4 Section */}
          <div id="heading4-section" style={{
            ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",}}>
                
              <img
              src="https://static.igem.wiki/teams/5556/hp/shuaiqi-guo.webp"
              alt="Dr. Shuiaiqi Guo"
              style={{
                width: "112px",
                height: "112px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #8FA8D3",
                marginRight: "0.5em",
                flexShrink: 0,
              }}
            />
            <h2 style={styles.heading}>Dr. Shuaiqi Guo</h2>
          </div>
          <div style={styles.separator}></div>

         
          <DropdownSection title="Consultation Summary">
            <div>
               <p style={styles.paragraph}>
            As a McGill researcher specializing in cell-cell adhesion and cryo-electron microscopy, Dr. Shuaiqi Guo provided valuable insights into the validation of our yeast-bacteria adhesion system and its potential application in treating gastrointestinal cancers. <b> He affirmed the novelty of our approach,</b> noting that, from his understanding, while bacteria-based probiotics have been thoroughly explored for treating diseases such as colorectal cancer, yeast-based systems are comparatively underdeveloped. <br></br><br></br>
            For proof-of-concept validation in the wet lab, Dr. Guo provided suggestions for methods to conduct assays at both the cellular adhesion and gut retention stages of the project. In response to our questions about microscopy methods, he <b> advised prioritizing light microscopy over electron microscopy, </b> given potential access and resource limitations here at McGill.<br></br><br></br>
            Finally, during our consultation, Dr. Guo raised an important point about the <b> safety of the system <i>in vivo.</i></b> He described how, in naturally forming biofilms, microbes can aggregate and then dissipate as nutrients are depleted. However, in our hypothetical covalently bonded system, this dispersion stage would not occur, and could create the <b> opportunity for pathogenic microbes to accumulate in the network. </b>This discussion raised <b> a key biosafety concern  </b>for our team to consider: the possibility that our system might unintentionally <b> recruit and incorporate pathogenic microbes. </b> Following this consultation, our team bookmarked the biosafety component of the system in the human body as a future area of investigation. <br></br> <br></br>
          </p>
            </div>
          </DropdownSection>
          
          {/* Heading5 Section */}
          <div id="heading5-section" style={{
            ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",}}>
                
              <img
              src="https://static.igem.wiki/teams/5556/hp/zalai.webp"
              alt="Dr. Christian Zalai"
              style={{
                width: "112px",
                height: "112px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #8FA8D3",
                marginRight: "0.5em",
                flexShrink: 0,
              }}
            />
            <h2 style={styles.heading}>Dr. Christian Zalai</h2>
          </div>
          <div style={styles.separator}></div>

          
          <DropdownSection title="Consultation Summary">
            <div>
            <p style={styles.paragraph}>
            Dr. Christian Zalai is a colorectal surgeon based in the Montreal area. He treats a diverse range of patients in his clinic, including young adults and seniors. Additionally, he has experience in both the public and private sides of healthcare and is board-certified in both Canada and the United States. We visited his clinic to gain a deeper understanding of current treatments for colorectal cancer, general access to care, typical patient experiences, and the validity of our system in a clinical context.<br></br><br></br>
            <b><i>“Surgical resection of colorectal cancer is like getting hit by a truck."</i></b><br></br>
            In this consultation, we learned that current colorectal cancer treatments are <b> highly invasive and often challenging for patients to endure. </b> Dr. Zalai provided a condensed overview of surgical options and explained how treatment depends highly on the stage at which the cancer is detected. This conversation helped our team realize that while our system could someday provide a new option for some stages of treatment, <b>we must be honest and transparent about our inability to create a ‘total cure.’</b><br></br><br></br>
            Additionally, this overview of treatment options was helpful in allowing us to reflect on the stages of treatment where Cohera could someday be implemented. During our conversation with Dr. Zalai, we discussed the potential for live microbial systems to be <b> prescribed following surgical resection to prevent remission </b> or to help <b> reduce general postoperative discomfort. </b>Through this line of discussion we were encouraged to consider <b> expanding the scope of the project to include other digestive disorders such as Crohn's disease or Inflammatory Bowel Disease (IBD). </b><br></br><br></br>
            Beyond discussing current treatment methods, our team aimed to gain a deeper understanding of general access to colorectal cancer care. Dr. Zalai described that while colorectal cancer treatment falls under the public healthcare system in Canada, <b> excessive wait times </b>for screening procedures (up to 1.5 years for a colonoscopy) might push patients toward private options where they are available. Additionally, Dr. Zalai described some of the ways the Quebec system could be better equipped to provide timely screening and care to colorectal cancer patients, highlighting <b> a second gap that our project cannot address: the need for timely diagnoses for all in a public healthcare system. </b> <br></br><br></br>
            Lastly, a few of the American students on our team had a question about the differences in access to care in the United States. Dr. Zalai described how this access varies more significantly depending on socioeconomic status in the USA. He explained how patients unable to afford more costly treatment options become reliant on public coverage of only emergency-level care, with minimal follow-up post-treatment. This conversation motivated us to continue our work in developing <b> a cost-effective system for colorectal cancer treatment that could improve access not only at the local community level, but also globally. </b><br></br><br></br>
          </p>
            </div>
          </DropdownSection>
           {/* Heading6 Section */}
          <div id="heading6-section" style={{
            ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",}}>
                
              <img
              src="https://static.igem.wiki/teams/5556/hp/wallace.webp"
              alt="Dr. Miranda Wallace"
              style={{
                width: "112px",
                height: "112px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #8FA8D3",
                marginRight: "0.5em",
                flexShrink: 0,
              }}
            />
            <h2 style={styles.heading}>Dr. Miranda Wallace</h2>
          </div>
          <div style={styles.separator}></div>
          <DropdownSection title="Consultation Summary">
            <div>
            <p style={styles.paragraph}>
            Dr. Miranda Wallace works as a researcher and educator at Washington University of Medicine in St. Louis. She is an expert in the field of yeast-based live microbial therapies and a co-first author on the paper, A yeast-based oral therapeutic delivers immune checkpoint inhibitors to reduce intestinal tumor burden, which was <b>an initial source used to develop our interest in multi-species live microbial therapeutics</b> (as opposed to the more extensively researched bacterial therapies). We reached out to Dr. Wallace to receive <b>general feedback on our project,</b> inquire about <b>potential challenges</b> that may arise when <b>increasing the retention of engineered yeast-based therapeutics,</b> and request <b>suggestions for validation without the use of mouse models.</b> <br></br><br></br>
            In terms of general feedback on our project, Dr. Wallace noted that there's <b>promise and a clear need for the improved retention of non-native probiotics.</b> However, she expressed concerns about our timeline and emphasized the time-consuming nature of cloning and functional validation. With this in mind, we discussed the importance of <b>prioritizing the validation of our adhesion and reversibility system over any direct probiotic-specific validation.</b> Additionally, Dr. Wallace emphasized the <b>benefits of the reversibility aspect of our project, noting that a reversible adhesion-based system may offer a safer off-switch</b> than lytic kill switches. Specifically, this system would have the advantage of <b>allowing the yeast-based probiotic to be naturally flushed from the body</b>, thereby avoiding the widespread release of microbial components that could trigger the immune system or disrupt the microbiome. However, she <b>flagged a key concern</b> about the TEV-protease cleavage site specifically, as the gut is rich in proteases, and there may be issues down the line with the specificity of our system in the digestive tract. We were also advised that, as we refine our system, we must keep in mind that the small molecule inducer of protease expression should be non-disruptive to the gut microbiome and orally accessible.<br></br><br></br>
            After reading about long-term plasmid stability issues in vivo (where blasticidin, which is toxic, cannot be used as a selection marker), we wanted to discuss this concern with Dr. Wallace. She agreed that without selective pressures to retain the plasmid, it may be lost over time and that <b>down the line, we could consider genomic integration to mitigate this issue.</b> Our next concern was regarding the secretion efficiency of a probiotic that has an increased time in an anaerobic environment. Upon initial consideration, Dr. Wallace said <b>she didn’t believe this would pose extensive concern</b>, citing some of Dr. Morten Sommer’s work on promoters in <i> S. boulardii </i>and gene expression in low oxygen environments.<br></br><br></br>
            Finally, given Dr. Wallace’s extensive work in obtaining proof-of-concept validation for yeast-based probiotic systems, we had a few questions regarding wet-lab workflows for when we move forward to application-based validation. Dr. Wallace stated that our team would eventually need to investigate validation in mouse models. However, given our limitations in terms of time, institutional approval, and resources, Dr. Wallace was extremely helpful in <b>brainstorming potential in vitro validation methods.</b> She provided details surrounding an assay we discussed with Dr. Guo in a previous consultation and suggested that we look into gut-like media, tissue cultures, or an anaerobic chamber to enhance the translatability of our validation.<br></br><br></br>
            To wrap up our consultation, Dr. Wallace described how she <b>shared our perspective that gut retention work is vital,</b> as it <b>creates a platform for customizable and responsive therapeutics down the line.</b> This foundation can lead to <b>more patient-specific therapies or general advances in treating a much wider host of diseases.</b> We ended our call by thanking Dr. Wallace for her time and were thrilled when she asked to be kept informed about any major project developments.
          </p>
            </div>
          </DropdownSection>
          
          {/* Heading7 Section */}
          <div id="heading7-section" style={{
            ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",}}>
                
              <img
              src="https://static.igem.wiki/teams/5556/hp/roderer.webp"
              alt="Dr. Daniel Roderer"
              style={{
                width: "112px",
                height: "112px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #8FA8D3",
                marginRight: "0.5em",
                flexShrink: 0,
              }}
            />
            <h2 style={styles.heading}>Dr. Daniel Roderer</h2>
          </div>
          <div style={styles.separator}></div>
          <DropdownSection title="Consultation Summary">
            <div>
            <p style={styles.paragraph}>
            We consulted Dr. Daniel Roderer, a researcher at the Leibniz Forschungsinstitut für Molekulare Pharmakologie (Leibniz Research Institute for Molecular Pharmacology), following a recommendation from a previous stakeholder, Dr. Guo. Dr. Roderer is an expert in <b>adhesion proteins within the gut microbiome,</b> particularly those associated with colorectal cancer.
            Before speaking to Dr. Roderer, our understanding of how a retention mechanism for the system could occur was that the colonizing bacteria would adhere to the gut itself, thus creating a physical anchor for the live microbial therapy. However, during our conversation, Dr. Roderer emphasized that <b>biofilms generally do not adhere to healthy colon mucosa but rather to inflamed regions.</b> As such, he expressed skepticism about using artificial biofilms as the retention strategy in our system. Instead, he recommended exploring probiotic bacteria alone, engineered with receptors that bind directly to tumour or immune cells. <b>This critique prompted us to reflect on our system and underscored the need for further research</b> into how our gut-colonizing bacteria would remain near the tumour site. <b>To address this concern, we followed Dr. Roderer's recommendation to reach out to other microbiologists</b> with research backgrounds in the colonization efficiency of free-floating bacteria, to consider how these bacteria could contribute to retaining a probiotic strain. 
            Dr. Roderer also supported a concern we had raised regarding competition in the tumour microenvironment, noting that bacteria associated with colorectal cancer <b>may outcompete probiotic strains near tumour sites. </b>
            In terms of our idea to extract specific bacterial strains from the gut to use as our colonizing microbe, he explained that while genome sequencing could identify what was isolated, he would personally prefer to work with a well-characterized strain and engineer it, rather than attempting to isolate and identify the correct strain from a patient sample.
            Overall, our call with Dr. Roderer helped <b>identify potential limitations, alternatives to our work, and areas for improvement in our design. </b>
            </p>
            </div>
          </DropdownSection>
          
           {/* Heading8 Section */}
          <div id="heading8-section" style={{
            ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",}}>
                
              <img
              src="https://static.igem.wiki/teams/5556/hp/jennifer-bell.webp"
              alt="Dr. Jennifer"
              style={{
                width: "112px",
                height: "112px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #8FA8D3",
                marginRight: "0.5em",
                flexShrink: 0,
              }}
            />
            <h2 style={styles.heading}>Dr. Jennifer Bell</h2>
          </div>
          <div style={styles.separator}></div>
          <DropdownSection title="Consultation Summary">
            <div>
            <p style={styles.paragraph}>
            Dr. Jennifer Bell is a researcher and clinical bioethicist working at the University of Toronto and the Princess Margaret Cancer Centre. She specializes in the <b>ethics surrounding novel therapeutics,</b> has served on the Canadian Drug Review Board, and has conducted extensive work on the ethical allocation of CAR T-cell therapy, an oncologic therapeutic currently being explored for the treatment of solid tumours, such as those that our system aims to target in the gut.<br></br><br></br>
            We reached out to Dr. Bell to gain a better understanding of the issues with existing alternatives to our proposed system and the ethical concerns we might encounter as our project progresses.<br></br><br></br>
            Regarding CAR-T cell therapy, Dr. Bell was able to describe some of the limitations of this treatment. <b>While researchers are investigating CAR-T cell therapy for treating solid tumours, some of these efforts have stalled recently due to concerns about efficacy. </b>Additionally, there are <b>significant resource limitations across Canada</b> (and globally) for access to CAR-T cell therapy, with treatment (including pre- and post-treatment care) for a single patient costing upwards of C$600,000 <a href="https://doi.org/10.1080/10428194.2025.2518440/" className="custom-link"> [2]</a>. These accessibility concerns prompted a discussion about the <b>importance of designing therapeutics with accessibility and cost reduction in mind.</b> In our case, a live microbial therapeutic system, such as Cohera, could prove to be a significant advancement — even if it came with slightly lower treatment efficacies — as it could have lower associated costs and thus greater accessibility. <br></br><br></br>
            The next topic we discussed with Dr. Bell was the potential progression of our tool into clinical trial stages. Here, we learned that <b>access to clinical trials can be deeply inequitable.</b> Diversity gaps are not uncommon in Canadian clinical trials, with specific demographics being underrepresented, and rural patients often having fewer opportunities for access to these trials. As we learned more about this process, we realized that this would be <b>a gap we’d be unable to address as iGEM researchers</b>, but that is being tackled by others in the field, such as Dr. Bell.<br></br><br></br>
            Our final area of discussion with Dr. Bell was about <b>integrating patient perspectives </b>into our research. We shared some of the concerns we’ve had about speaking with patients (a group we’ve identified as a vulnerable population), as well as <b>the need we see for incorporating these perspectives into our work</b> and <b>the lack of resources we’ve been able to find to guide us in this endeavour.</b> Dr. Bell shared some valuable insights here that we later incorporated into the framework we developed for both ourselves and as a resource for other iGEM teams. <br></br><br></br>
            The advice Dr. Bell gave us:<br></br><br></br>
            &emsp;&emsp;1. Undergraduate teams should not directly engage with vulnerable patients without training and/or support.<br></br><br></br>
            &emsp;&emsp;2. If students are engaging with this population, they must possess the maturity, compassion, and interviewing skills needed to handle potentially difficult conversations. <br></br><br></br>
            &emsp;&emsp;3. Online training modules do exist for developing some of these skills. <br></br><br></br>
            &emsp;&emsp;4. An alternative option may be to go through an ‘honest broker’ (a clinician or patient representative) who could provide knowledge on behalf of patients or help facilitate conversations.   <br></br><br></br>
          </p>
            </div>
          </DropdownSection>
          

{/* Heading9 Section */}
          <div id="heading9-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Patient Engagement</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            In developing a new platform for gastrointestinal therapeutics, <b> we have made it a priority to consistently engage with the individuals for whom we have created this tool.</b> This approach has enabled us to <b>prioritize patient needs throughout the design process</b>, with the <b>ultimate goal of creating a treatment that directly addresses patient-identified needs.</b><br></br><br></br>
            At the same time, <b>placing patient perspectives at the core of our work raised critical ethical questions.</b> We recognized that we would be engaging with a population we considered to be vulnerable, yet found few existing resources that offered practical guidance for navigating this responsibility in our specific context.<br></br><br></br>
            Inspired by our discussion with Dr. Jennifer Bell, <b>we developed the following framework</b> to guide and assess our work, as well as the work of future iGEM teams. <br></br><br></br>
            You can access the full report, titled <i>"Integrating the Perspectives of Vulnerable Populations in iGEM Research"</i> on our central Human Practices page. This report breaks down our solution-based model for responsibly navigating such consultations. Alternatively, read below to see our documented work using this framework. <br></br><br></br>
          </p>

          {/* Interactive Circular Diagram */}
          <div
            style={{
              margin: "4em 0",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "3em",
              maxWidth: "1200px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            {/* Circular Diagram */}
            <div
              style={{ position: "relative", width: "440px", height: "440px" }}
            >
              <svg width="440" height="440" viewBox="-20 -20 440 440">
                {(() => {
                  // Color palette (excluding yellow for star):
                  const colors = [
                    "#A45757", // 1
                    "#CB6464", // 2
                    "#F17979", // 3
                    "#FF9090", // 4
                    "#FFA6A6", // 5
                    "#FFC3C3", // 6
                    "#FFE8E8", // 7
                    
                  ];
                  const sectors = [];
                  const cx = 200,
                    cy = 200,
                    rOuter = 190,
                    rInner = 80;
                  const n = 7;
                  for (let i = 0; i < n; i++) {
                    const startAngle = ((2 * Math.PI) / n) * i - Math.PI / 2;
                    const endAngle =
                      ((2 * Math.PI) / n) * (i + 1) - Math.PI / 2;
                    // Outer arc start
                    const x1 = cx + rOuter * Math.cos(startAngle);
                    const y1 = cy + rOuter * Math.sin(startAngle);
                    // Outer arc end
                    const x2 = cx + rOuter * Math.cos(endAngle);
                    const y2 = cy + rOuter * Math.sin(endAngle);
                    // Inner arc end
                    const x3 = cx + rInner * Math.cos(endAngle);
                    const y3 = cy + rInner * Math.sin(endAngle);
                    // Inner arc start
                    const x4 = cx + rInner * Math.cos(startAngle);
                    const y4 = cy + rInner * Math.sin(startAngle);
                    const largeArc = (2 * Math.PI) / n > Math.PI ? 1 : 0;
                    const pathData = [
                      `M ${x1} ${y1}`,
                      `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${x2} ${y2}`,
                      `L ${x3} ${y3}`,
                      `A ${rInner} ${rInner} 0 ${largeArc} 0 ${x4} ${y4}`,
                      "Z",
                    ].join(" ");
                    const sectionId = `section${i + 1}`;
                    // Calculate translation for stick out effect
                    let translate = "";
                    if (
                      selectedSection === sectionId ||
                      hoveredSection === sectionId
                    ) {
                      const midAngle = (startAngle + endAngle) / 2;
                      const dist = 15; // how far to stick out
                      const dx = dist * Math.cos(midAngle);
                      const dy = dist * Math.sin(midAngle);
                      translate = `translate(${dx},${dy})`;
                    }
                    sectors.push(
                      <path
                        key={sectionId}
                        d={pathData}
                        fill={colors[i]}
                        stroke="#fff"
                        strokeWidth={2}
                        style={{
                          cursor: "pointer",
                          filter:
                            selectedSection === sectionId ||
                            hoveredSection === sectionId
                              ? "brightness(0.95) drop-shadow(0 2px 8px #0001)"
                              : "none",
                          transition: "filter 0.2s",
                        }}
                        transform={translate}
                        onClick={() => setSelectedSection(sectionId)}
                        onMouseEnter={() => setHoveredSection(sectionId)}
                        onMouseLeave={() => setHoveredSection(null)}
                      />
                    );
                  }
                  return sectors;
                })()}
                {/* Center Circle */}
                <circle
                  cx="200"
                  cy="200"
                  r="80"
                  fill="#fff"
                  stroke="#fff"
                  strokeWidth="2"
                  style={{ cursor: "pointer" }}
                  onClick={() => setSelectedSection("center")}
                  onMouseEnter={() => setHoveredSection("center")}
                  onMouseLeave={() => setHoveredSection(null)}
                />
                {/* Star in Center */}
                <g transform="translate(200,200) rotate(90) scale(0.8)">
                  <svg
                    width="56"
                    height="54"
                    viewBox="0 0 56 54"
                    x="-28"
                    y="-27"
                    style={{
                      cursor: "pointer",
                      filter:
                        hoveredSection === "center" || hoveredStar
                          ? "brightness(1.15) drop-shadow(0 0 12px #E8C31C88)"
                          : "none",
                      transition: "filter 0.25s cubic-bezier(.4,1.6,.4,1)",
                    }}
                    onClick={() => setSelectedSection("center")}
                    onMouseEnter={() => {
                      setHoveredSection("center");
                      setHoveredStar(true);
                    }}
                    onMouseLeave={() => {
                      setHoveredSection(null);
                      setHoveredStar(false);
                    }}
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M25.3589 2.03146C25.6534 1.52608 26.0753 1.10675 26.5825 0.815302C27.0896 0.523856 27.6644 0.370483 28.2493 0.370483C28.8342 0.370483 29.4089 0.523856 29.9161 0.815302C30.4233 1.10675 30.8451 1.52608 31.1397 2.03146L38.6198 14.8722L53.1465 18.0194C53.718 18.1436 54.2468 18.4154 54.6805 18.8077C55.1141 19.2 55.4373 19.6991 55.6179 20.2552C55.7985 20.8114 55.8302 21.4052 55.7098 21.9774C55.5894 22.5496 55.321 23.0803 54.9316 23.5165L45.0294 34.5989L46.5281 49.3852C46.5873 49.9674 46.4926 50.555 46.2536 51.0892C46.0147 51.6234 45.6397 52.0856 45.1663 52.4296C44.6928 52.7736 44.1374 52.9874 43.5555 53.0496C42.9736 53.1118 42.3855 53.0202 41.85 52.7841L28.2493 46.7892L14.6485 52.7841C14.1131 53.0202 13.525 53.1118 12.9431 53.0496C12.3612 52.9874 11.8058 52.7736 11.3323 52.4296C10.8589 52.0856 10.4839 51.6234 10.2449 51.0892C10.006 50.555 9.91131 49.9674 9.97044 49.3852L11.4691 34.5989L1.56698 23.5192C1.17686 23.083 0.907968 22.5521 0.787157 21.9796C0.666346 21.407 0.697841 20.8127 0.878497 20.2561C1.05915 19.6995 1.38265 19.2001 1.81669 18.8076C2.25074 18.4151 2.78014 18.1434 3.35205 18.0194L17.8788 14.8722L25.3589 2.03146Z"
                      fill="#E8C31C"
                    />
                  </svg>
                </g>
              </svg>
            </div>

            {/* Styled Text Box with Arrow */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "480px",
                  height: "320px",
                  background: "#fff",
                  borderRadius: "18px",
                  border: "2.5px solid #FFC3C3",
                  boxShadow: "none",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "flex-start",
                  fontFamily: "Onest, sans-serif",
                  fontSize: "20px",
                  color: "#31373f",
                  textAlign: "left",
                  padding: "32px 32px",
                  overflow: "auto",
                  position: "relative",
                }}
              >
                {selectedSection === "center" && (
                  <div>
                    <h2
                      style={{
                        color: "#31373f",
                        fontWeight: 700,
                        fontSize: "2rem",
                        margin: 0,
                        marginBottom: "0.5em",
                      }}
                    >
                      The Honest Broker
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      <u>Goal</u>: to facilitate feedback integration from a vulnerable population by way of a third-party honest broker.
                    </p>
                  </div>
                )}
                {selectedSection === "section1" && (
                  <div>
                    <h2
                      style={{
                        color: "#31373f",
                        fontWeight: 700,
                        fontSize: "2rem",
                        margin: 0,
                        marginBottom: "0.5em",
                      }}
                    >
                      <b>Identify</b>
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      <u>Goal:</u> to identify relevant stakeholders belonging to a vulnerable population and any substitute stakeholders
                    </p>
                  </div>
                )}
                {selectedSection === "section2" && (
                  <div>
                    <h2
                      style={{
                        color: "#31373f",
                        fontWeight: 700,
                        fontSize: "2rem",
                        margin: 0,
                        marginBottom: "0.5em",
                      }}
                    >
                      Prioritize
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      <u>Goal</u>: To set team-specific priorities to guide engagement with vulnerable stakeholders.
                    </p>
                  </div>
                )}
                {selectedSection === "section3" && (
                  <div>
                    <h2
                      style={{
                        color: "#31373f",
                        fontWeight: 700,
                        fontSize: "2rem",
                        margin: 0,
                        marginBottom: "0.5em",
                      }}
                    >
                      Seek Guidance
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      <u>Goal</u>: To rely on external supports to build the skills needed for engaging in dialogue with vulnerable populations.

                    </p>
                  </div>
                )}
                {selectedSection === "section4" && (
                  <div>
                    <h2
                      style={{
                        color: "#31373f",
                        fontWeight: 700,
                        fontSize: "2rem",
                        margin: 0,
                        marginBottom: "0.5em",
                      }}
                    >
                      Review
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      <u>Goal</u>: To finalize the course of action and identify individuals to initiate contact with.
                    </p>
                  </div>
                )}
                {selectedSection === "section5" && (
                  <div>
                    <h2
                      style={{
                        color: "#31373f",
                        fontWeight: 700,
                        fontSize: "2rem",
                        margin: 0,
                        marginBottom: "0.5em",
                      }}
                    >
                      Consult
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      <u>Goal</u>: to facilitate meaningful dialogue that benefits the iGEM team while centering the needs of the vulnerable population.
                    </p>
                  </div>
                )}
                {selectedSection === "section6" && (
                  <div>
                    <h2
                      style={{
                        color: "#31373f",
                        fontWeight: 700,
                        fontSize: "2rem",
                        margin: 0,
                        marginBottom: "0.5em",
                      }}
                    >
                      Implement
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      <u>Goal</u>: to close the loop and create opportunities for stakeholder empowerment. 
                    </p>
                  </div>
                )}
                {selectedSection === "section7" && (
                  <div>
                    <h2
                      style={{
                        color: "#31373f",
                        fontWeight: 700,
                        fontSize: "2rem",
                        margin: 0,
                        marginBottom: "0.5em",
                      }}
                    >
                      Reflect
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      <u>Goal:</u> To self-evaluate and outline next steps forward.
                    </p>
                  </div>
                )}
                {!selectedSection && (
                  <div style={{ textAlign: "left", color: "#666" }}>
                    <h2
                      style={{
                        color: "#31373f",
                        fontWeight: 700,
                        fontSize: "2rem",
                        margin: 0,
                        marginBottom: "0.5em",
                      }}
                    >
                      Framework for Ethical Patient Engagement
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      Click on any section of the circle to see the work we completed at this stage.
                    </p>
                  </div>
                )}
              </div>
              {/* Arrow Button - outside box */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  height: "320px",
                  marginLeft: "8px",
                }}
              >
                <button
                  style={{
                    width: 44,
                    height: 44,
                    padding: 0,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "none",
                    background: "#fff",
                    border: "none",
                    transition: "border 0.2s",
                  }}
                  aria-label="Next Section"
                  onClick={() => {
                    const order = [
                      "section1",
                      "section2",
                      "section3",
                      "section4",
                      "section5",
                      "section6",
                      "section7",
                    ];
                    if (!selectedSection || selectedSection === "center") {
                      setSelectedSection(order[0]);
                    } else {
                      const idx = order.indexOf(selectedSection);
                      setSelectedSection(order[(idx + 1) % order.length]);
                    }
                  }}
                >
                  <svg
                    width="25"
                    height="36"
                    viewBox="0 0 25 36"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M23.3972 15.2266C25.2172 16.6276 25.2172 19.3724 23.3972 20.7734L5.63498 34.4468C3.33349 36.2185 0 34.5778 0 31.6734L0 4.32662C0 1.42219 3.33349 -0.218489 5.63498 1.5532L23.3972 15.2266Z"
                      fill="#FFA6A6"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Identify">
            <div id="heading9-subheading-section">
              <img
                    src="https://static.igem.wiki/teams/5556/hp/paitent-framework.webp"
                    alt="Sticky Notes"
                    style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1em",
                    width: "112px",
                    height: "112px",
                    objectFit: "cover",
                    border: "2px solid #8FA8D3",
                    marginRight: "0.5em",
                    flexShrink: 0,
                    }}
                    />
              <p>
                To identify key stakeholders for this application of our system, we used sticky notes at a team meeting to categorize groups that would provide key input to the project. <br></br><br></br>
                <b> Multiple team members identified patients as a critical stakeholder.</b> However, we also discussed how <b>patients are at a high risk for having negative or traumatizing prior experiences with our area of research</b> and thus identified them as a vulnerable population. 
              </p>
            </div>
          </DropdownSection>

          {/* Subheading 2 using DropdownSection */}
          <DropdownSection title="Prioritize">
            <div id="heading9-subheading-2-section">
              <p>
                Our team set the following priorities to govern our interactions with patients:
                <ul>
                  <li>We will minimize harm while doing outreach with vulnerable populations.</li>
                  <li>We will prioritize the needs of the vulnerable stakeholder over our team’s personal gain.</li>
                  <li>We will consider alternative options when they deliver us to the same outcome.</li>
                  </ul>
              </p>
            </div>
          </DropdownSection>
           {/* Subheading 2 using DropdownSection */}
          <DropdownSection title="Seek Guidance">
            <div id="heading9-subheading-3-section">
              <p>
                After defining our priorities for patient engagement, we realized that no one on our Human Practices team had professional interviewing experience or experience navigating emotional conversations in an interview context. We noted that this could prevent us from meeting the priority we set around minimizing harm during patient interviews, and <b>we sought external help to strengthen these skills. </b><br></br><br></br>
                Our consultation with Dr. Bell (see full consultation summary here) led us to consider formal training to properly center patient perspectives in our research and facilitate sensitive conversations. She also provided us with advice that influenced the development of this framework as a resource for other iGEM teams. <br></br><br></br>
                <b>“People seeking to conduct and use patient-oriented research want to ensure that patients’ voices are heard, make sure that the research produced is relevant to patients, and ultimately improve the health of patients. Having patients engaged in research helps ensure that the outcomes that matter most to people living with health conditions are captured and programs that are created meet patients’ needs.”</b><br></br>
                -PORTL-PHC training modules <br></br><br></br>
                <img
              src="https://static.igem.wiki/teams/5556/hp/adrian-certificate.webp"
              alt="Adrian Yehia Patiient Certification"
              style={{
                width: "430px",
                height: "550px",
                borderRadius: "0%",
                objectFit: "cover",
                border: "2px solid #8FA8D3",
                marginRight: "0.5em",}}/>
                <img
                src="https://static.igem.wiki/teams/5556/hp/naomi-certificate.webp"
                alt="Naomi Blackadar Patiient Certification"
                style={{
                width: "430px",
                height: "550px",
                borderRadius: "0%",
                objectFit: "cover",
                border: "2px solid #8FA8D3",
                marginRight: "0.5em",}}/>
                <br></br><br></br>
                In August, two of our Human Practices team members completed the Patient-Oriented Research Training & Learning – Primary Health Care (PORTL-PHC) learning modules. This self-directed, online training program, created by experts in Patient-Oriented Research at the Shulich School of Medicine and Dentistry at Western University, <b>guides researchers and healthcare providers through the conduct of responsible Patient-Oriented Research. </b> <br></br><br></br>
                The training consisted of four modules:  <br></br>
                &emsp;&emsp;1. Patient Priorities and Patient Engagement in Primary Health Care <br></br>
                &emsp;&emsp;2. Methods and Examples of Patient Engagement in Primary Health Care Research <br></br>
                &emsp;&emsp;3. Skills Development in Patient Engagement and Patient-Oriented Research  <br></br>
                &emsp;&emsp;4. Applying Patient-Oriented Research in the Learner’s Own Context <br></br><br></br>
                Modules 3 and 4 were most helpful for our team members, as they provided resources and exercises on facilitating difficult conversations with patients and on applying the concepts covered in all the other modules to our specific project.
              </p>
            </div>
          </DropdownSection>
          {/* Subheading 2 using DropdownSection */}
          <DropdownSection title="Review">
            <div id="heading9-subheading-4-section">
              <p>
                Before initiating contact with any stakeholders, our team had a meeting to finalize our plan for doing so. <b>We reaffirmed our position that patient feedback would be critical to our project</b> and decided that, having completed the Patient-Oriented Research training, we could proceed with collecting this feedback ourselves (instead of going through a third party). <br></br><br></br>
              We selected our three patient stakeholders to minimize harm by choosing two public advocates with lived experience and one family member of the McGill iGEM team. 
              </p>
            </div>
          </DropdownSection>
          {/* Subheading 2 using DropdownSection */}
          <DropdownSection title="Consult">
            <div id="heading9-subheading-5-section">
              <p>
                Consultations were facilitated remotely by Zoom, and we obtained informed consent for each of the three interviews. <br></br><br></br>
                Read below for summaries of the discussions we had with patients and the feedback they provided, which helped shape the therapeutic application of <span style={{ color: "#F4A261", fontWeight: "bold"}}>Cohera.</span> <br></br><br></br>
                <u>Paula Sojo</u><br></br><br></br>
                Paula is a patient, advocate, and entrepreneur in the colorectal care space. While staying in the hospital following her permanent ostomy placement due to Crohn’s disease, she began to envision a business that creates fashionable covers for ostomy bags. In the years since, her business (osto.me) has grown, along with a community of people behind her. 
                According to Paula, the most significant milestone she believes she has reached has been making such an impact on so many others in their individual journeys. She was also recently featured on BNN Bloomberg and had an exhibition booth at the United States National Conference of Ostomies. <br></br><br></br>
                Paula was <b>able to speak extensively about her experiences in the healthcare system while receiving colorectal care.</b> Her insights here prompted us to <b>reflect on the extensive gaps in care that our project will never be able to address.</b> She urged the <b>need for more holistic approaches</b> that improve care, from screening to in-hospital mental health support and outpatient care following discharge.
                We have noted here the <b>importance for our team to be transparent about what Cohera can and cannot do</b>, as well as the position we may someday have to advocate for positive change in other areas of care should we progress as a nonprofit research entity. <br></br><br></br>
                Finally, Paula spoke about <b>her vision for novel treatment options for her condition and any safety concerns she’d have instinctively that would push her away from choosing a treatment option like Cohera.</b> Here, she emphasized her desire for <b>less invasive options</b> and for <b>more biological options.</b> She described how certain drugs she took during treatment were highly aggressive and ended up making her sicker at times.
                She said that she believes that <b>the more options there are for people with her condition, the better.</b> That way, for patients like her who are resistant or more sensitive to certain medications, they have other treatment approaches they can try. Finally, we asked Paula to share any concerns she might have with our project from a patient's perspective. After listening to an in-depth description of the Cohera system applied in the gut, Paula said she was “<b>all for it!</b>" and <b>didn’t have any initial safety concerns with our research at our current preliminary stage. </b><br></br><br></br>
                <u>Sara Levitt</u><br></br><br></br>
                Sara Levitt is a patient, influencer, and advocate within the colorectal care space. She was diagnosed with ulcerative colitis at age three and then Crohn’s disease at age eleven, before she underwent emergency ostomy surgery at age thirteen. Having had few role models with her condition in the media to look up to growing up, she began sharing her story on social media in 2023 and has since gone on to participate in photo shoots, pageants, and short content videos that highlight what it's like to live with an ostomy bag and her condition. <br></br><br></br>
                Similar to the insights we received from our first patient consultation, when asked about gaps in the current care options available, Sara discussed <b>the need to integrate social or mental health support within the care provided for colorectal diseases.</b><br></br><br></br>
                She provided us with a new consideration for how different delivery methods of therapeutics are perceived by patients. She highlighted how pill options can actually be unfavourable for patients, depending on <b>pill size</b> and <b>how many they are required to take. </b><br></br><br></br>
                Finally, we discussed our system with Sarah and asked for her initial thoughts about applying it in the human body to treat gastrointestinal disorders. She immediately described how <b>she would have huge concerns about the side effects of a Cohera treatment and how safe it would be in the body.</b> She explained how ostomies are well-established options for her condition and how, with the advocacy work she and others are doing in the space, she hopes that more people will be comfortable living with ostomies and less likely to express the need for alternative options.
                However, she still expressed interest in our research — provided we properly evaluate and address safety concerns — and suggested we <b>consider the different age demographics we could target our treatment towards,</b> as risk (and willingness to accept such a therapy) may vary. <br></br><br></br>
                <u>Anonymous Patient Perspective</u><br></br><br></br>
                Our final patient consultation was with an emergency room physician who was diagnosed with ulcerative colitis around 30 years ago, leaving him at high risk for colorectal cancer. In 2019, following a routine colonoscopy, he received the news that precancerous cells had been detected throughout his colon. This doctor was presented with two options: a bisection procedure, where he would retain partial function of the colon but still be at risk for developing cancer, or a complete removal of the colon and subsequent ostomy placement. He ultimately opted for the latter option. <br></br><br></br>
                This doctor was able to <b>identify gaps in the current care available for patients with gastrointestinal disorders from both patient and physician perspectives.</b> Similar to our consultation with Dr. Christian Zalai, he highlighted the need for improved detection and surveillance methods (an area that the Cohera project cannot address in its current form), as well as the <b>scarcity of minimally invasive treatment options</b> available for his condition. He described how, for patients, having more non-surgical or non-chemotherapeutic options would be ideal and was specifically interested in the promise of effective immunotherapeutic treatments for colon cancers. <br></br><br></br>
                Finally, we discussed concerns this patient had regarding the safety of a treatment made using the Cohera system. His primary concern was with the yeast-based immunomodulatory therapeutic itself, not the adhesion mechanism we’re proposing; however, he noted that <b>having an incomplete reversibility switch could be detrimental, potentially causing more inflammation or gastrointestinal blockage.</b> This highlights the importance of ensuring that whatever therapeutic we retain using Cohera is safe in and of itself, and that the reversibility component of Cohera is fully characterized before moving on to apply the system to a human health application. <br></br><br></br>
              </p>
            </div>
          </DropdownSection>
          {/* Subheading 2 using DropdownSection */}
          <DropdownSection title="Implement">
            <div id="heading9-subheading-6-section">
              <p>
                5 key areas of our project have been directly impacted by the feedback we received through patient consultation (and later through our conversation with a third-party honest broker):<br></br><br></br>
                <ul>
                <li><b>Minimizing the number of pills in a Cohera therapeutic:</b><br></br>
                Both patient Sara Levitt and oncology nurse Simba Zaffino emphasized that pill size and dosage frequency are significant barriers to the use of oral medications. After confirming with microbiologist Dr. Irah King in a subsequent consultation that it would be scientifically sound to incorporate the probiotic and gut colonizing microbe during capsule manufacturing rather than in the gut itself, we determined that Cohera could better meet real-world needs by delivering the combined system as a single capsule instead of two separate pills.</li><br></br>
                <li><b>Project transparency:</b><br></br>
                After listening to stories about extensive gaps in colorectal care — which extend far beyond the need for alternative treatment options — we realized the importance of our team being honest when presenting our research on the scope and limitations of our project. As such, we added a ‘closing the loop & transparency’ section to our human practices write-ups for each core application of our system. </li><br></br>
                <li><b>Characterizing the safety of our system in vivo:</b><br></br>
                During our conversations with patients, we were reminded of the importance of rigorously testing any therapeutic agent that enters the human body for potential side effects and the risk of harm. At this stage of our research, it is still too early to test our system in the human body or in mouse models. However, following our conversations with patients, we prioritized speaking to experts about the safety of Cohera as a therapeutic and how Cohera’s reversibility component could mitigate safety concerns. </li><br></br>
                <li><b>Addressing perceived safety concerns from patients:</b><br></br>
                Our conversation with Sara Levitt helped us understand that many patients may have instinctive concerns about Cohera’s safety, even if we can obtain results showing it is comparably safe to other treatment options. When we later spoke with Dr. Corinne Maurice about the nuances of the word biofilm, we remembered our conversation with Sara and decided to steer clear of this language to avoid unnecessary fear. </li><br></br>
               <li> <b>The importance of continuing our research into a therapeutic Cohera application:</b><br></br>
                Through dialogue with patients (and those able to speak on their behalf), we reaffirmed the importance of the work we are doing for this application of our system. The conversations we had highlighted the need for accessible and minimally invasive options that could give patients hope for novel treatments or improvements in the quality of life for the conditions they are facing. </li><br></br>
                </ul>
              </p>
            </div>
          </DropdownSection>
          {/* Subheading 2 using DropdownSection */}
          <DropdownSection title="Reflect">
            <div id="heading9-subheading-7-section">
              <p>
                After conducting our three initial patient consultations, our team held a meeting to reflect and discuss our next steps forward. Here, we realized we still had a few questions (specifically surrounding the application of our system in the context of gastrointestinal cancer) that we believed could be addressed by those with lived experience. We decided at this stage to facilitate these conversations through a third party (nurse and researcher Simba Zaffino), who we believed could effectively convey the experiences of patients on a larger scale. 
              </p>
            </div>
          </DropdownSection>

          {/* Subheading 2 using DropdownSection */}
          <DropdownSection title="Honest Broker">
            <div id="heading9-subheading-8-section">
              <p>
                <u>Simba Zaffino</u><br></br><br></br>
                Our team was fortunate to have the opportunity to speak with Simba Zaffino, an oncology-certified nurse based in Pennsylvania with <b>extensive experience in both clinical and research settings.</b> Since beginning her career caring for cancer patients in 1993, Simba has transitioned to her current role as an oncology researcher. We reached out to her to deepen our understanding of current care for gastrointestinal cancers, explore potential challenges in implementing our therapy in clinical practice, and gain a nursing perspective on the therapeutic application of Cohera.<br></br><br></br>
                Throughout her career, Simba described substantial experience treating colorectal cancer patients, <b>“In an outpatient setting, you see lung, breast in females, prostate in males, and you see colorectal [cancer] in everybody.”</b> She described how patients with gastrointestinal cancer tend to be very symptomatic, with some common symptoms being nausea, bloating, and difficulty eating. She was also able to address the challenges these patients may face beyond problems with their physical health. For example, <b>in rural areas, access to care can be a significant issue. As a Canadian team — a country with many residents living in rural or remote communities — this concern resonated with us.</b>We were thus excited to hear Simba explain that <b>oral medications for oncology treatment can be an ideal option, requiring less frequent trips to a clinic. </b><br></br><br></br>
                However, Simba was also extremely <b>helpful in describing some of the challenges with oral therapeutics.</b> One issue, she said, is that, unlike with intravenously administered drugs, the care team cannot control whether a patient is taking a medication as prescribed or not. Additionally, when the medication is taken at home, the care team must trust that if a patient experiences side effects, they will report them to their physician. Next, with oral medications, it can be hard to titrate the drug and find the proper dosage for a given patient. <br></br><br></br>
                Simba also suggested we think about <b>the role that pill size can play in a patient being willing or unwilling to take an oral medication, which was echoed in our patient consultation with Sara Levitt. </b>Depending on the size, frequency of their dosage, and complexity of the instructions for taking the pill, patients may flat out refuse to add a new medication to their drug regimen and ask instead for other options. Finally, Simba was able to explain the role that cost can play, particularly in the United States, to any new oral medication reaching patients. While the regulations and coverage options for pharmaceuticals differ significantly here in Canada, this helped us further understand the challenges of implementing a new therapeutic into widespread use, not just locally but also internationally, and <b>reaffirmed our team’s commitment to advancing public research into more cost-effective treatment options for gastrointestinal cancers. </b><br></br><br></br>
                <b>“My thoughts are that when it comes to cancer, everything's worth a shot.”</b><br></br><br></br>
                Our last question for Simba was to ask for her honest opinion, given her extensive oncologic background, of our system. She described how recently she has seen a trend for gastrointestinal cancer cases to occur in younger and younger patients and how <b>treatments tried in the past</b> (such as live bacterial therapies) that may not have had excellent efficacy, <b>can be retried with newer information or research methods.</b> She did caution us that with oncology treatment, it can be <b>challenging to find treatments that work across the board</b>, describing how in a cohort of seemingly alike patients, the reaction to any given treatment can range drastically across the group. As such, we would need rigorous testing to measure side effects and efficacy across different patient groups, and we would have <b>a long road ahead of us to implement Cohera into clinical use. </b>
              </p>
            </div>
          </DropdownSection>
          {/* Heading Section */}
          <div id="heading10-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
              <img
              src="https://static.igem.wiki/teams/5556/hp/agnes-klein.webp"
              alt="Dr. Agnes Klein"
              style={{
                width: "112px",
                height: "112px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #8FA8D3",
                marginRight: "0.5em",
                flexShrink: 0,
              }}
            />
            <h2 style={styles.heading}>Dr. Agnes Klein</h2>
          </div>
          <div style={styles.separator}></div>
          <DropdownSection title="Consultation Summary">
            <div>
           <p style={styles.paragraph}>
            Dr. Agnes Klein is the Senior Medical Advisor to the Biologics and Genetic Therapies Directorate in Health Canada and <b>an expert in biomedical ethics</b>, the development and regulation of therapeutics, and the appropriate design of clinical trials. We reached out to Dr. Klein to discuss the biosafety of Cohera and to learn more about the regulations that would impact its future implementation in medicine. <br></br><br></br>
            <b>“A kill switch… is almost like a fail-safe. I see, you’re thinking: what do you do if this doesn’t work and how do you reverse it?”</b><br></br>
            Much of our consultation centred on ensuring the <b>safe implementation of our project as a therapeutic.</b> With Dr. Klein, we had an extensive discussion about <b>the importance of being able to break up our adhesion system to ensure it’s safe in the body. </b>This conversation highlighted the need for Cohera to be <b>reversible</b> — especially for a health-based application — and for us to obtain proof of concept validation of the membrane-bound TEV protease’s ability to cleave the Cohera cell-cell bond. <br></br><br></br>
            <b>“You have to balance benefit versus risk. Is this an acceptable risk because the benefit is very good? Or is this acceptable even if the benefit is so-so, because there are reasons why it’s worth the risk?”</b><br></br>
            This quote served as a segue into our second topic of conversation: the considerations that review boards would have in <b>approving our therapy for clinical use.</b> To develop a concrete plan for implementing our tool as a therapeutic, we asked Dr. Klein to share some of her extensive knowledge on the clinical trial and therapeutic approval process. Here, Dr. Klein described the large gap between the initial ideation and design stages (where she would currently place our progress) and the translational stage we wished to discuss (where lab-backed research moves to clinical implementation or broader clinical use). She also described some of the challenges independent researchers face when trying to <b>move into this translational stage.</b> Finally, Dr. Klein spoke about the supports that exist (such as contract research organizations or meetings with regulatory bodies to benchmark progress) for when our team is ready to transition into this phase of our research. <br></br><br></br>
          </p>
            </div>
          </DropdownSection>
          
          {/* Heading Section */}
          <div id="heading11-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
              <img
              src="https://static.igem.wiki/teams/5556/hp/best-of-asco.webp"
              alt="Best of ASCO"
              style={{
                width: "112px",
                height: "112px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #8FA8D3",
                marginRight: "0.5em",
                flexShrink: 0,
              }}
            />
            <h2 style={styles.heading}>2025 Best of ASCO</h2>
          </div>
          <div style={styles.separator}></div>
          <DropdownSection title="Event Summary">
            <div>
           <p style={styles.paragraph}>
            This year, our team had the privilege of attending the 2025 Best of ASCO (the American Society of Clinical Oncology) conference in San Francisco. The two-day conference contained <b>presentations from oncologic experts at the forefront of developments in clinical oncology and patient oncologic care.</b> <br></br><br></br>
            Dr. Syma Iqbal’s talk on current colorectal pharmaceutical advancements was particularly relevant to our work, highlighting how different treatments have varying efficacies depending on the genetic mutations causing the cancer. Additionally, this reminded us of the progress Dr. Wallace’s team has made in engineering <b>yeast-based live microbial therapeutics that show promise in treating tumour cells typically resistant to standard immune-system modulating drugs.</b><br></br><br></br>
            Throughout the conference, we also engaged in extensive dialogue with representatives from pharmaceutical companies. At the time, we were exploring the possibility of pursuing a startup model for Cohera after iGEM. We sought to gain a deeper understanding of the profitability of new therapeutics within the pharmaceutical industry. As Canadians and as a human-centred team, we found many of these conversations with drug representatives to be eye-opening. At ASCO, it became clear <b>how strongly profit can shape decisions in some pharmaceutical companies, even at the expense of patient well-being.</b> While we recognize that our experience represented only a small snapshot of a much larger and more complex industry, these <b>discussions reinforced our commitment to prioritizing accessibility and equitable access in any therapeutic treatment we may one day develop</b> and later factored into the decision to spin Cohera out of iGEM in a <b>nonprofit or publication-focused model.</b><br></br><br></br>
          </p>
            </div>
          </DropdownSection>
          

          {/* Heading Section */}
          <div id="heading12-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
              <img
              src="https://static.igem.wiki/teams/5556/hp/corinne-maurice-0614.webp"
              alt="Dr. Corinne Maurice"
              style={{
                width: "112px",
                height: "112px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #8FA8D3",
                marginRight: "0.5em",
                flexShrink: 0,
              }}
            />
            <h2 style={styles.heading}>Dr. Corinne Maurice - Revisited </h2>
          </div>
          <div style={styles.separator}></div>
            <DropdownSection title="Consultation Summary">
            <div>
            <p style={styles.paragraph}>
            We reached out to Dr. Corinne Maurice in August for a follow-up consultation to further explore the feasibility of a microbiome-centred application of our system. Since we last spoke in February, we have solidified our adhesion mechanism, added a reversibility component to the system, and identified a concrete application in treating colorectal cancer and potentially other intestinal tract diseases. <br></br><br></br>
            After presenting the plan for the system as it stands, Dr. Maurice's first topic was the <b>general efficacy issues </b>with probiotics. A major concern with probiotic microbes is that they can <b>exhibit varying success rates in different individuals.</b> Different patients often have specific levels of resistance to probiotics, making it very challenging for them to establish and settle in a gut that is already saturated with the normal gut microbiota. One workaround she presented was to <b>disrupt the gut microbiome before treatment with antibiotics.</b> However, in practice, this approach has had varying levels of success. Another option would be to explore the implementation of a prebiotic treatment for our system. A final consideration was that, potentially, our aim should not be for long-term gut colonization, but rather to provide <b>an incremental increase in the retention </b>of the yeast-based therapeutic. This reasoning is explained in the following quote:<br></br><br></br>“<b>So there may be something where if, for example. You can show that the retention of your yeast goes from, I don’t know, eight hours to twenty-four [and] that is enough to actually produce the metabolite that you want, it may already in itself be quite helpful.”</b><br></br><br></br>
            The next conversation we had with Dr. Maurice was about selecting the right gut colonizing bacteria for our system. The first idea we had was to use a <b>strain of bacteria naturally found</b> in the gut. However, Dr. Maurice had concerns about these types of microbes being typically classified at Biosafety Level 2, and thus <b>not being safe for ingestion.</b> The second idea was to extract bacteria directly from patient samples and then engineer them. In contrast to the feedback we received from Dr. Roderer, <b>Dr. Maurice vouched strongly for this option.</b> She agreed that implementing it in practice would be <b>more challenging and would naturally involve more steps to tailor it to a patient.</b> Still, it could lead to the creation of a significantly more effective therapy. She gave us the following concrete suggestions for proceeding with this method:<br></br><br></br>
            <ul>
              <li>McGill has the facilities to take stool samples and use flow cytometry to sort out cells of interest. <br></br></li>
              <li>An antibody assay can be used to identify the cell of interest in a stool sample without destroying it.<br></br></li>
              <li>At McGill, we would have the resources to grow the bacteria if it were an anoxic strain. <br></br></li>
              <li>Competition assays would need to be done to ensure the engineered version of the bacteria doesn’t lose its fitness for gut colonization. <br></br></li>
              <li>We would need to select a bacterium that is easily amenable to engineering, wouldn’t be lost from the microbiome in the case of disease, and is widespread enough to be found across a diverse group of patients. <br></br></li>
              <li>In the long term, we would likely have to select an aerotolerant bacterium. This would make it vastly easier to implement the therapy in a probiotic pill, as strict anaerobes will be much trickier (if not impossible) to manufacture on a larger scale. <br></br><br></br></li>
            </ul>
            <b>“The fact that you selectively create the bond and break it also works to your advantage because presumably, once the bond is broken, you are disrupting the biofilm*, so then one would imagine that one of your two biofilm* components then gets flushed out…The whole idea of turning on and off is something that’s really strong because you always want to be able to control things.”</b> <br></br><br></br>
            *Dr. Maurice proceeded to describe the nuance that exists when using the term biofilm. We later agreed that our system could not technically be classified as an ‘engineered biofilm’ in the true sense of the word and to steer clear of this language when possible, as it may create unnecessary fear regarding the safety of our system. <br></br><br></br>
            A consistent concern of our team has been the <b>safety of our tool in the body. </b>To conduct responsible research, our team has consistently prioritized ensuring that our tool does not cause more harm than good. When the biosafety concern was raised with Dr. Maurice, she raised two points. The first was that we’d be using <b>pre-existing strains</b> from the patient themselves, rather than adding a new microbe with the potential to take over the gut. The second point, as is represented by the quote above, was that the <b>reversibility</b> of Cohera may prove to be the key to creating a safe system. <br></br><br></br>
            A final avenue of investigation that Dr. Maurice prompted us to explore is the potential for some of the bacteria in the gut or the bacteria we select to work with to <b>secrete antifungal compounds</b> that could interfere with the yeast probiotic. In this case, these antifungal compounds may serve as an explanation for why yeast therapeutics aren’t retained for a long time as it stands and could create a different sort of issue in the design of our project. See below under our consultation with Dr. Irah King, where this issue was addressed in greater detail.<br></br><br></br>
          </p>
            </div>
          </DropdownSection>
          

           {/* Heading Section */}
          <div id="heading13-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
              <img
              src="https://static.igem.wiki/teams/5556/hp/irah-king.webp"
              alt="Dr. Irah King"
              style={{
                width: "112px",
                height: "112px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #8FA8D3",
                marginRight: "0.5em",
                flexShrink: 0,
              }}
            />
            <h2 style={styles.heading}>Dr. Irah King </h2>
          </div>
          <div style={styles.separator}></div>
          <DropdownSection title="Consultation Summary">
            <div>
            <p style={styles.paragraph}>
            Dr. Irah King is a Professor in the Department of Microbiology and Immunology at McGill and the director of the McGill Centre for Microbiome Research. As our <b>final consultation within the therapeutic application of Cohera</b>, we spoke with Dr. King to receive <b>feedback on the project's feasibility</b> as it stands and to address concerns about the system that have been vocalized in the past.<br></br><br></br>
            A central topic of discussion with Dr. King was how, as the project moves beyond system characterization to an application in the gut, one of the key challenges we’ll face is <b>ensuring the system has sufficient gut colonizing ability</b>. He reiterated that it is still unclear why probiotics establish successfully in some individuals but not in others, and how, even when patients are pre-treated with antibiotics to provide space for colonization, it does not always ensure that the probiotic remains in place long enough to be effective. Additionally, host inflammation adds another layer of complexity, as active disease can significantly alter the gut environment and influence the success of colonization. This conversation also touched on the idea of <b>addressing colonization concerns by extracting patient-specific microbes, which in turn raises additional worries about accessibility and scalability as therapies become personalized</b>. A possible future direction Dr. King suggested was directly editing commensal gut microbes within the patient themselves to express part of the Cohera system, creating a treatment that remains both personalized and more widely accessible.<br></br><br></br>
            Despite having concerns about gut colonization, <b>Dr. King supported the work we had done so far and the promise of our project!</b> He said he found<b> the idea that our system could be modulated (by turning adhesion on or off) to be quite promising</b>, along with the idea of expanding live microbial therapies beyond bacteria to fungi. He spoke to a recent publication of his, where he identified a non-pathogenic fungal strain that appears to be a strong gut colonizer. <br></br><br></br>
            Finally, when asked about the concern of antifungal compounds in the gut or antifungal compounds being secreted within the system, Dr. King recommended further investigation. As a potential solution to this problem, he noted that because patients would need to be screened before and after treatment anyway, such screening could be used to identify whether antifungal compounds are present and predict which patients may or may not respond to the therapy. Looking ahead, he suggested that collaboration with bioinformaticians would likely be essential to assessing patient-specific gut environments and determining which contexts are most suitable for a colonization-dependent treatment like Cohera.<br></br><br></br>
          </p>
            </div>
          </DropdownSection>
          


          {/* Heading Section */}
          <div id="heading14-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
            <h2 style={styles.heading}>A Human Practices Collaboration </h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            With less than a year to develop a synthetic biology project, validate it in the lab, and investigate whether the project meets the needs of real-world stakeholders, iGEM teams face a steep challenge. To help move one step closer to achieving real-world impact, <b>our two teams decided to pool our resources</b> and identify gaps in our systems, areas of overlap in our Human Practices work, and a <b>blueprint for how implementing our systems in tandem could create an even stronger project.</b>
          </p>
          <embed src="https://static.igem.wiki/teams/5556/hp/hp-collab-infographic.pdf" type="application/pdf" width="100%" height="600px" title="Embedded PDF Document" />


          {/* Heading Section */}
          <div id="heading15-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
            <h2 style={styles.heading}>Closing the Loop </h2>
          </div>
          <div style={styles.separator}></div>
          <DropdownSection title="Safety">
            <div>
            <p style={styles.paragraph}>
            Across consultations with a diverse group of stakeholders, the safety of Cohera in the human body was a primary concern. To address this issue, we first spoke to multiple experts in academia to obtain theoretical validation that the reversibility of our system could help mitigate safety concerns and then conducted proof of concept experiments in the wet lab, with inducible TEV-Protease bond cleavage results obtained on Wednesday, September 17th <a href="https://2025.igem.wiki/mcgill/results" className="custom-link">(see our experimental results here)</a>.<br></br><br></br>
            </p>
            </div>
          </DropdownSection>
          <DropdownSection title="Accessibility">
            <div>
            <p style={styles.paragraph}>
            In developing an effective therapy, our Human Practices work highlighted the potential of using gut-colonizing microbes extracted directly from patients themselves. However, consultations with Dr. Jennifer Bell and Dr. Corinne Maurice emphasized that personalized therapeutics can significantly increase both costs and accessibility barriers. To anticipate future iterations of Cohera that address these challenges, Dr. Irah King suggested strategies to integrate the system directly into existing gut microbes. This approach could eliminate the need for extraction and laboratory engineering, enabling an ‘off-the-shelf’ therapeutic that retains the benefits of personalization while remaining more scalable and accessible.<br></br><br></br>
            </p>
            </div>
          </DropdownSection>
          <DropdownSection title="Transparency">
            <div>
            <p style={styles.paragraph}>
            While Cohera offers a novel approach to enhance microbial therapeutics, it will never be a standalone cure for gastrointestinal cancers or disorders. It would therefore need to be used in conjunction with other treatment plans. Although it could provide an additional option for patients—many of whom may be seeking such alternatives—it will not address many of the broader challenges patients face while receiving gastrointestinal care. Finally, the progression of Cohera to clinical use would involve a lengthy validation process. Extensive preclinical testing in mice would need to precede any consideration of clinical trials, meaning that translation to patient use is a distant but worthwhile objective.<br></br><br></br>
            </p>
            </div>
          </DropdownSection>
           
           {/* Heading Section */}
          <div id="heading16-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
            <h2 style={styles.heading}>References </h2>
          </div>
          <div style={styles.separator}></div>
          <p style={styles.paragraph}>
            [1] O. N. Rebeck et al., “A Yeast-Based Oral Therapeutic Delivers Immune Checkpoint Inhibitors to Reduce Intestinal Tumor Burden,” Cell Chemical Biology, <a href="https://pubmed.ncbi.nlm.nih.gov/39571582/" className="custom-link">https://pubmed.ncbi.nlm.nih.gov/39571582/</a> (accessed Sep. 29, 2025).
            [2] L. Masucci, J. Kuruvilla, B. Sander, A. Prica, W. W. L. Wong, and K. K. W. Chan, “Real-world healthcare costs for patients treated with chimeric antigen receptor T-cell therapy in Canada,” Leukemia & Lymphoma/Leukemia and Lymphoma, pp. 1–9, Jun. 2025, <a href="https://doi.org/10.1080/10428194.2025.2518440/" className="custom-link"> doi:10.1080/10428194.2025.2518440</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
