import { PageNavigation, DescriptionBox, DropdownSection } from "../components";


export function NaturalRubberManufacturing() {

  const navigationHeadings = [
    {
      id: "ignea-section",
      title: "Dr. Codruta Ignea",
    },
    {
      id: "martin-section",
      title: "Dr. Hector Garcia Martin",
    },
    {
      id: "design-section",
      title: "Design Days and Dr. Ignea - Revisited",
    },
    {
      id: "john-section",
      title: "Shyju John",
    },
    {
      id: "li-section",
      title: "Dr. Yanran Li",
    },
    {
      id: "frigon-section",
      title: "Stephan Frigon",
    },
    {
      id: "tour-section",
      title: "Lawrence Berkeley National Laboratory",
    },
    {
      id: "bioethics-section",
      title: "The Human Cost to Scientific Innovation",
      subHeadings: [
        { id: 'Tarakate', title: "Marburg Tarakate - 2024 iGEM Team" },
        { id: 'Nyuma Bondi', title: "Nyuma Bondi - Solidarity Centre" },   
        { id: 'Johnathan Kaufman', title: "Johnathan Kaufman - Advocates for Community Alternatives" }, 
        { id: 'Public Perspective', title: "Public Perspective" }, 
        { id: 'Debate', title: "The Debate" }, 
      ]
    },
    {
      id: "yang-section",
      title: "Yuejing and Yuefeng Yang",
    },
    {
      id: "closing-section",
      title: "Closing the Loop",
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
      lineHeight: 'normal',
    },
    highlight: {
      backgroundColor: "#8BB6E8",
      padding: "2px 4px",
    },
    highlightOrange: {
      backgroundColor: "#F4A261",
      padding: "2px 4px",
    },
    spearheadHead: {
      fontFamily: "Onest, Sans-serif",
      color: "rgb(49, 55, 63)",
    },
    spearheadBody: {
      margin: "0px",
      fontWeight: 600,
      fontSize: "30px",
      lineHeight: 0.8,
    },
    spearheadBodyText: {
      marginTop: "15px",
      fontSize: "17px", 
      lineHeight: 1.25, 
    },
    shText1: {
      margin: "0px",
    },
    shText2: {
      margin: "10px 0px 0px",
    },
    textBlue: {
      color:'#5f83adff'
    },
    textOrange: {
      color:'#dc9d6aff'
    },
  };
  return (
    <div className="page-wrapper" style={{ background: "none" }}>
      {/* Hero/Header Section with background */}
      <div
        style={{
          backgroundImage: "url(https://static.igem.wiki/teams/5556/home/background-manufacturing.webp)",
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
                    border: "0.5em solid #82BF84",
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
                    src="https://static.igem.wiki/teams/5556/hp/rubber-page-icon.webp"
                    alt="Colorectal Cancer Therapeutic"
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
                      fill="#EBF4EC"
                    />
                    <path
                      d="M1196 390V395H1201V390H1196ZM14.5 390L8.5 384L-2 395H14.5V390ZM6 0V-5H-10L1 6L6 0ZM1196 0H1201V-5H1196V0ZM1196 390V385H14.5V390V395H1196V390ZM14.5 390L20.5 396C68 342 97 273 97 200H89C89 272 61 339 14.5 390ZM89 200H97C97 120 63 48 8 6L6 0L1 6C57 52 89 122 89 200ZM6 0V5H1196V0V-5H6V0ZM1196 0H1191V390H1196H1201V0H1196Z"
                      fill="#82BF84"
                      mask="url(#path-1-inside-1_295_102)"
                    />
                    
                  </g>
                  <foreignObject x="12%" y="8%" width="85%" height="84%">
                    <div style={styles.spearheadHead}>
                      <h2 style={styles.spearheadBody}>
                        The Human Practices Challenge of Bottom-Up Innovation
                      </h2>
                      <div style={styles.spearheadBodyText}>
                        <p style={styles.shText1}>
                          Synthetic biology goes beyond the practices of basic science. It calls not only for technical know-how and clever innovation, but also for ideas that are deliberately designed to meet the needs of the people and the world around us.
                          But what do we do when we come up with a synbio project that answers an academic-driven question and not a human-driven one? 
                        </p>
                        <p style={styles.shText2}>
                          This was the dilemma we faced in introducing the second application of Cohera within the biomanufacturing field. Our initial goal was to design a new metabolic engineering technique that utilized diffusion mathematics to enhance compound yields. Only afterward did we ask ourselves what compounds might benefit from production using this approach. We landed on natural rubber as a case study, but soon learned how deeply complex the rubber industry is, and how our system, if implemented carelessly, could just as easily cause harm as provide benefit.
                          <br></br><br></br>
                          This experience revealed to us the Human Practices challenge of a bottom-up approach to innovation in synthetic biology. At that moment, we considered slamming on the brakes. Instead, through reflection, discussion, and collaboration, we found a path forward—one we believe not only advances science but also genuinely serves the people, industry, and environment it will someday impact.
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
                  fill="#779141"
                  stroke="#FEFDF5"
                  stroke-width="1.2"
                />
              </svg>
            </span>
            <span
              style={{
                color: "#31373F",
                fontFamily: "Open Sans, Arial, sans-serif",
                fontSize: "2.2em",
                fontStyle: "normal",
                fontWeight: 600,
                lineHeight: "normal",
              }}
            >
              <i>Critical Academic Consultation</i>
              <br></br>
              Dr. Yanran Li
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
                  stroke="#779141"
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
                fontSize: "2.2em",
                fontStyle: "normal",
                fontWeight: 600,
                lineHeight: "normal",
              }}
            >
              <i>Creating a Responsible Project – Cornerstone Initiative</i>
              <br></br>
              Bioethics Debate: The Human Cost to Scientific Innovation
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
              {/* <svg
                width="89"
                height="89"
                viewBox="0 0 89 89"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M45.8109 17.7351L18.2784 45.2695C15.1494 48.3989 13.3916 52.6431 13.3916 57.0685C13.3916 61.4938 15.1494 65.738 18.2784 68.8674C19.828 70.417 21.6676 71.6463 23.6922 72.4849C25.7169 73.3235 27.8869 73.7552 30.0783 73.7552C32.2698 73.7552 34.4398 73.3235 36.4644 72.4849C38.489 71.6463 40.3287 70.417 41.8782 68.8674L74.6562 36.0913C75.6894 35.0583 76.5091 33.8318 77.0683 32.4819C77.6275 31.132 77.9153 29.6852 77.9153 28.2241C77.9153 26.763 77.6275 25.3162 77.0683 23.9663C76.5091 22.6165 75.6894 21.39 74.6562 20.3569C73.6231 19.3236 72.3966 18.504 71.0468 17.9448C69.6969 17.3856 68.2501 17.0978 66.789 17.0978C65.3278 17.0978 63.881 17.3856 62.5312 17.9448C61.1813 18.504 59.9548 19.3236 58.9217 20.3569L26.1456 53.1348C25.629 53.6514 25.2192 54.2646 24.9396 54.9396C24.66 55.6145 24.5161 56.3379 24.5161 57.0685C24.5161 57.799 24.66 58.5224 24.9396 59.1973C25.2192 59.8723 25.629 60.4855 26.1456 61.0021C27.1888 62.0449 28.6033 62.6307 30.0783 62.6307C31.5533 62.6307 32.9679 62.0449 34.011 61.0021L61.5454 33.4677"
                  stroke="#779141"
                  stroke-width="5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg> */}
              <img
                  src="https://static.igem.wiki/teams/5556/hp/rubber-item.webp"
                  alt="Application 1"
                  className="application-image"
                />
            </span>
            <span
              style={{
                color: "#31373F",
                fontFamily: "Open Sans, Arial, sans-serif",
                fontSize: "2.2em",
                fontStyle: "normal",
                fontWeight: 600,
                lineHeight: "normal",
              }}
            >
              <i>Onsite Learning – Industry Tour</i>
              <br></br>
              The Lawrence Berkeley National Laboratory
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
              Within the field of biomanufacturing, the Cohera tool can be leveraged to facilitate the diffusion of compounds for split metabolic pathway-based biosynthesis, enabling the production of complex polymers such as natural rubber. <a href="https://2025.igem.wiki/mcgill/applications" className="custom-link">Click here</a> to learn more about the design of this application.
              <br></br><br></br>
              To ensure that we are applying our tool in a way that is technically sound, competitive in the industry, and, most importantly, ethical, we have conducted <span style={{ color: "#F4A261", fontWeight: "bold" }}>12 application-specific consultations.</span> Scroll to learn more about our biomanufacturing-based human practices work. 
            </p>
          </DescriptionBox>

          {/* Heading Section */}
          <div id="ignea-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
              <img
              src="https://static.igem.wiki/teams/5556/hp/codruta-photo.webp"
              alt="Dr. Codruta Ignea"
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
            <h2 style={styles.heading}>Dr. Codruta Ignea</h2>
          </div>
          <div style={styles.separator}></div>
           {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
              <p style={styles.paragraph}>
            Dr. Codruta Ignea is one of two principal investigators on our team. Her research expertise lies in synthetic biology and metabolic engineering, with a particular focus on biosynthesizing specific plant-derived compounds. 
            <br></br><br></br>
            Following a metabolic engineering class taught by Dr. Ignea, one of our team members became interested in <b>split pathway biosynthesis</b> and <b>the potential for improving it with Cohera</b>. Through our team’s personal literature review, we gained a deeper understanding of this biomanufacturing technique, which involves coculturing different microorganisms and splitting the pathway for producing a compound between them. We realized that by linking these organisms more closely together, we had the <b>potential to increase the ease with which intermediate metabolites could be transferred between microbes, thereby increasing biosynthesis yields</b>.
            <br></br><br></br>
            When we shared the idea of incorporating a biomanufacturing aspect to Cohera, Dr. Ignea met us with excitement! She <b>vouched for this idea of using a split pathway to provide efficiency not provided by single-organism biosynthesis</b>. She suggested that we work next on finding a real-world example of a compound to produce using this method. 
          </p>
            </div>
          </DropdownSection>

          <div id="martin-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
              <img
              src="https://static.igem.wiki/teams/5556/hp/garciamartin.webp"
              alt="Dr. Hector Garcia Martin"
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
            <h2 style={styles.heading}>Dr. Hector Garcia Martin</h2>
          </div>
          <div style={styles.separator}></div>
          {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
              <p style={styles.paragraph}>
            Dr. Hector Garcia Martin, a synthetic biology staff scientist at the Lawrence Berkeley National Laboratory, works on bioengineering cells to produce biofuels and other renewable products. We reached out to Dr. Martin for an initial perspective on our system and its potential application in biomanufacturing.
            <br></br><br></br>
            While he expressed enthusiasm for the project overall, Dr. Martin raised concerns about its feasibility in large-scale manufacturing. He noted that there is currently little research into <b>commercially viable co-culturing</b>, and <b>such systems have not yet been implemented at an industrial scale</b>. One failed coculture attempt, he explained, could cost hundreds of thousands of dollars, making <b>companies far more inclined to engineer a single organism to perform multiple functions</b>. Although he did not consider our approach impossible, he emphasized that it may be “too cutting-edge” for practical deployment right now. However, future advances in research, such as the development of predictive models for scaling biological systems, <b>might help overcome some of these barriers</b>. 
            <br></br><br></br>
            Following this meeting, our team identified <b>scalability as a critical issue that needed to be addressed</b> to develop a credible application for our system in the biomanufacturing of complex compounds. 
          </p>
            </div>
          </DropdownSection>
          

          <div id="design-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
              <img
              src="https://static.igem.wiki/teams/5556/hp/collaboration.webp"
              alt="Design Days"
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
            <img
              src="https://static.igem.wiki/teams/5556/hp/codruta-photo.webp"
              alt="Dr. Codruta Ignea"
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
            <h2 style={styles.heading}>Design Days and Dr. Ignea – Revisited</h2>
            
          </div>
          <div style={styles.separator}></div>
        {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
              <p style={styles.paragraph}>
          To further develop the concept of applying Cohera to a biomanufacturing application, our team began holding weekly ‘design days,’ where <b>we collaborated to investigate different compounds our system could help biosynthesize</b>. Through this process, we were able to identify natural rubber as a compound of interest for the following reasons:
          <br></br><br></br>

          <ol>
            <li>Rubber is a high-value compound that is relevant to a high volume of consumables globally. </li>
            <li>It has a polymeric structure that requires a high concentration of monomers and eukaryotic machinery for polymer assembly. </li>
            <li>Current natural rubber production depends on monoculture plantations and poor agricultural practices that drive deforestation, reduce biodiversity, and threaten long-term sustainability.</li>
          </ol>

          <br></br>
          This second point demonstrates the potential for Cohera to be applied to the biosynthesis of natural rubber by increasing the diffusion of an intermediate monomer through proximity, resulting in higher yields. 
          <br></br><br></br>

          At this stage, we set up a second meeting with Professor Ignea to discuss our progress and receive feedback. <b>She agreed that the natural rubber polymer could be an excellent case study for the application of the Cohera tool</b>. She was also able to speak to a key concern our team had regarding the ability of the intermediate metabolite (a charged molecule) in the split pathway to be transported out of the cell. She explained that there would be options down the line to find a transfer channel or to biochemically modify the intermediate intracellularly to enable diffusion.  

          <br></br><br></br>

          At the end of our meeting, Professor Ignea suggested we find a research lab working on split compound biosynthesis to better understand whether the Cohera tool would be likely to improve compound yields.

          </p>
            </div>
          </DropdownSection>
          

          <div id="john-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
              <img
              src="https://static.igem.wiki/teams/5556/hp/shyju-john.webp"
              alt="Shyju John"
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
            <h2 style={styles.heading}>Shyju John</h2>
          </div>
          <div style={styles.separator}></div>
              
          {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
              <p style={styles.paragraph}>
            We reached out to Shyju John, a quality and R&D manager at Infinity Rubber in Welland, Ontario, to explore the potential niche for biomanufactured natural rubber in the rubber industry. Infinity Rubber is a key player in the Canadian rubber market, specializing in custom-mixed rubber compounds for downstream applications across various sectors, including automotive, oil and gas, and mining. Shyju, with his background in polymer engineering, was <b>an ideal contact for our team to speak to about industrial rubber production</b>.
            <br></br><br></br>
            The first thing we wanted to learn more about was <b>the advantages of both natural rubber (the target synthesis product of our system) and synthetic rubber (a potential competitor) in industry</b>. We learned that the favouring of one over the other depends highly on the application, with temperature, weather and solvent resistance being the three main criteria used in determining the type of rubber needed for a given application. 
            <br></br><br></br>
            Next, we sought to gain a deeper understanding of the sustainability measures a company like Infinity Rubber might implement when sourcing its raw materials. <b>With the understanding that natural rubber latex is often sourced globally through non-renewable practices and under poor labour standards, Sustainable Development Goals 8 and 12 have been at the forefront of our minds as we progress with this application of <i>Cohera</i></b>. Shyju listened to this line of questioning and explained that while Infinity Rubber does strive towards greener practices (as outlined in the sustainability section of their website), much of the onus for environmentally friendly or equitable production lies with their distributors or downstream consumers. This motivated us to reach out to other players in the industry, on both the distribution and application levels, to better understand the sustainable development gaps our project could fill.
            <br></br><br></br>
            During our consultation, Shyju also provided some valuable <b>insights into the potential scale-up of our tool within the rubber industry</b> and shared his thoughts on where the field at large might be heading. While he doesn’t have direct experience with the biosynthesis of compounds such as rubber, he was able to explain the research and development process of bringing new manufacturing modifications to production. He explained that depending on the downstream application of the rubber, their testing facilities can spend months working on a lab scale, testing product quality and performing life analyses, before any new developments can be implemented at a production level. <b>This highlighted some future challenges we will likely face in biosynthesizing a consistent, desirable, and industry-grade natural rubber polymer</b>.
            </p>
            </div>
          </DropdownSection>
          

          <div id="li-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
              <img
              src="https://static.igem.wiki/teams/5556/hp/yanran-li.webp"
              alt="Dr. Yanran Li"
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
            <h2 style={styles.heading}>Dr. Yanran Li</h2>
          </div>
          <div style={styles.separator}></div>
          {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
            <p style={styles.paragraph}>
            Dr. Yanran Li is an associate professor of chemical and nanoengineering at UC San Diego. Her research falls at the intersection of synthetic biology, metabolic engineering, and chemical biology. We reached out to Dr. Li after reading a recent paper, titled <i>"Evolution of Interorganismal Strigolactone Biosynthesis in Seed Plants,"</i> which she was a primary contributor to. This benchmark paper is a notable example of efficient co-culture synthesis of plant-based compounds. When we reached out to Dr. Li, our goal was to <b>obtain theoretical validation for the idea that proximity between microbes could improve compound transfer in a co-culture system.</b> 
            <br></br><br></br>
            <b>Dr. Li was enthusiastic about our project and this specific application, having had similar ideas cross her mind in the past!</b> This discussion was a <b>significant milestone in affirming our team’s decision to move forward with a second application of Cohera in biomanufacturing.</b> Dr. Li described how compound transfer is a serious point of improvement for co-culture systems, with simple diffusion’s behaviour in a bioreactor limiting efficiency. 
            <br></br><br></br>
            Dr. Li raised valid concerns about the general system in this context, such as the potential for Cohera to cause disrupted growth in the microbes, but also provided some ideas for methods we could use in the future to test this. She also gave us <b>valuable insights into our wet lab work.</b> Specifically, Dr. Li supported our plan for microscopy-based validation and suggested alternative compounds (less complex than natural rubber) that we could more feasibly test in a proof-of-concept DBTL cycle. 
            <br></br><br></br>
            Another exciting insight from this consultation was that <b>co-culturing may be becoming more scalable than previously thought</b> due to emerging research. When discussing the feasibility of larger-scale co-cultures, Dr. Li highlighted the progress of some other researchers and noted that, recently, through media supplementation, there has been improved population regulation. 
            <br></br><br></br>
            Dr. Li expressed interest in remaining informed about our progress, and we agreed to follow up after obtaining proof of concept validation for the system to discuss next steps and the potential to share plasmids for secondary validation. 
          </p>
            </div>
          </DropdownSection>
          

          <div id="frigon-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
              <img
              src="https://static.igem.wiki/teams/5556/hp/stephan-frigon.webp"
              alt="Stephan Frigon"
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
            <h2 style={styles.heading}>Stephan Frigon</h2>
          </div>
          <div style={styles.separator}></div>
          {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
            <p style={styles.paragraph}>
            Stephan Frigon is the founder of RCM mtl, a local company that manufactures rubber linings with recycled rubber materials. We reached out to Stephan to gain a deeper understanding of the rubber industry and the rubber end-of-life process, following concerns about the sustainability aspect of our project. 

            <br></br><br></br>

            <b>“The rubber industry is a dinosaur…The steel industry is very conservative, but the rubber industry is even worse.”</b>

            <br></br><br></br>
            In our conversation, Stephan provided helpful details on the industry as it stands and identified areas where we could encounter roadblocks in entering it. As outlined in the quote above, the rubber industry itself can be seen by some as archaic. Stephan was able to pinpoint two causes for this widespread lack of innovation:
            <br></br><br></br>
            <ol>
              <li>A fear of losing any mechanical properties of manufactured rubber.</li>
              <li>Tightly guarded intellectual property protection and secrecy for protecting industrial recipes.</li>              </ol>
            <br></br>
            The first point reinforced a concern our team had following the industry consultation with Shyju John at Infinity Rubber. As we proceed towards scaling up our tool for rubber biosynthesis, a <b>significant amount of future work will be required to achieve comparable mechanical properties</b> to those of rubber as it is manufactured today. The second point sparked a team discussion about whether we should move forward with this application under the goal of becoming a startup or by publishing and contributing to open science. A key argument was raised following this consultation, <b>that perhaps the rubber industry does not need another company with tightly protected ‘secret formulas’ but rather an entity that contributes to a path towards sustainable and functional natural rubber production.</b>
            <br></br><br></br>
            The second topic we discussed with Stephan was what happens to natural rubber after it is done being used. A question previously vocalized by our team was: <b>even if we can create the rubber more sustainably, how much good are we doing by producing a compound that ultimately pollutes the planet?</b>
            <br></br><br></br>
            Stephan described how recycling, as an industry – especially in the rubber industry — is not very lucrative and thus is not very advanced at the moment. <b>Currently, products made of natural rubber, such as tires, are challenging to properly recycle.</b> We were also shocked to learn that <b>many companies claim they recycle rubber, but in reality, are just shipping it off to other countries where it is incinerated.</b>
            <br></br><br></br>
            This was concerning for our team to hear and, in full transparency, highlighted <b>a gap Cohera will not be able to address in its current form: sustainable end-of-life processing for natural rubber products.</b> 
          </p>
            </div>
          </DropdownSection>
          

          <div id="tour-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
              <img
              src="https://static.igem.wiki/teams/5556/hp/abpdu-berkley-national-laboratory.webp"
              alt="Tour of the Lawrence Berkeley National Laboratory"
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
            <h2 style={styles.heading}>Tour of the Lawrence Berkeley National Laboratory</h2>
          </div>
          <div style={styles.separator}></div>
            {/* DropdownSection for text only */}
          <DropdownSection title="Lab Tour Summary">
            <div>
            <p style={styles.paragraph}>
            Our tour of the Advanced Biofuels and Bioproducts Process Development Unit (ABPDU) at the Lawrence Berkeley National Laboratory, guided by senior engineer Dr. Carolina Barcelos, was instrumental in our understanding of the biomanufacturing scale-up process. The United States government funds the ABPDU to <b>help early-stage companies successfully scale their technology from a laboratory scale to commercial viability.  </b>
            <br></br><br></br>

            As we toured the facility, we gained specific insights into the infrastructure available at the ABPDU and how collaborations with this organization operate. This was helpful down the line in developing our implementation plan for the biomanufacturing application of Cohera, as it allowed us to identify the ABPDU or other similar entities as a critical step in scaling up a system such as our own. 
            <br></br><br></br>
            Dr. Barcelos also had valuable thoughts on our work. She noted that moving forward, we will need to fully develop the strains we will be using and create a general layout for our manufacturing process. The ABPDU could also serve as a resource in the future for doing so. Finally, Dr. Barcelos recognized our vision for split pathway compound production, noting that <b>coculturing is on the rise</b> and has numerous potential benefits in the biomanufacturing space.
          </p>
            </div>
          </DropdownSection>
          

          <div id="bioethics-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
            <h2 style={styles.heading}>Bioethics Debate: The Human Cost to Scientific Innovation</h2>
          </div>
          <div style={styles.separator}></div>
            
          <p style={styles.paragraph}>
            <span style={{ color: "#374D82", fontWeight: "bold" }}>A Teamwide Initiative to Examine the Ethics of Our Project</span><br></br><br></br>
            As the biomanufacturing application of Cohera was fleshed out, our team began to vocalize <b>growing concern about whether our tool would bring about positive or negative change in the rubber industry.</b> By developing the tool first and then identifying an area to apply it to (a bottom-up engineering approach), we <b>realized that we might inadvertently create more problems than we solve. </b>
            <br></br><br></br>
            Instead of sweeping this concern under the rug, we planned a <b>teamwide initiative to pause and dissect the ethics of applying our tool in this context.</b> We finished the activity by <b>coming together to brainstorm a path forward that we all felt comfortable with. </b>
            <br></br><br></br>
            As a pilot initiative for our 2025 Human Practices team, we’ve documented the general process of hosting this event as a resource for other teams under the “Safety Outside of the Lab” section of our <a href="https://2025.igem.wiki/mcgill/human-practices">Human Practices Page</a>.
            <br></br><br></br>
          </p>
          
          <p style={styles.paragraph}>
            <span style={{ color: "#374D82", fontWeight: "bold" }}>Preparation</span><br></br><br></br>
            A month before our debate, our Human Practices Team split into two. A group of four began researching the current rubber industry in order to defend the proposition, “Our project is beneficial for labourers in the rubber industry.” The other team of four began their research to oppose this proposition. 
            <br></br><br></br>
            Together, <b>the two teams coordinated to schedule three different consultations in the weeks leading up to the debate.</b> For each consultation, questions were compiled from both sides to obtain as comprehensive a picture as possible. 
            <br></br><br></br>
            Click through below to learn about these consultations.
            <br></br><br></br>
          </p>

          <div id="Tarakate">
            <DropdownSection title="Marburg Tarakate - 2024 iGEM Team">
                <p style={styles.paragraph}>
                  Inspired by iGEM Team Marburg’s Human Practices work on the Tarakate project, we reached out to discuss some of the ways they examined the social consequences of their tool. The Tarakate project also involved developing an alternative to natural rubber production by further characterizing the genetic parts in dandelions. 
                  <br></br><br></br>
                  Team Marburg discussed the <b>difficulty of contacting certain key stakeholders,</b> including smallholder farmers and individuals employed by major rubber producers. They suggested relying on team connections, if possible, or getting in touch with non-governmental organizations to gain a better perspective on the impacts our tool could have.
                  <br></br><br></br>
                  Finally, we spoke with Team Marburg about how their unique approach was <b>not to aim to replace the current industry, but to diversify it.</b>
                </p>
            </DropdownSection>
          </div>

          <div id="Nyuma Bondi">
            <DropdownSection title="Nyuma Bondi - Solidarity Centre">
                <p style={styles.paragraph}>
                  Nyuma Bondi is a program officer at the Solidarity Centre, a workers' rights non-profit that provides support to workers and unions globally in their fight for better wages, safe working conditions, and a voice in their communities. In Liberia, where Nyuma works, the Solidarity Centre has provided extensive support to employee unions at Firestone, the country's largest employer and a major global player in the rubber industry. 
                  <br></br><br></br>
                  The first thing we discussed with Nyuma was various labour violations taking place on Firestone plantations. He described how contract workers are being paid less than the national minimum wage (earning $3.30/day instead of $5.50/day), the poor housing conditions available for contract employees, and a lack of access to healthcare and educational services. We also discussed concerns around gender-based violence on rubber plantations and the lack of support systems available to guide female employees through the reporting process.
                  <br></br><br></br>
                  Next, Nyuma discussed how workers on rubber plantations have limited options for alternative employment. Job opportunities in Liberia’s capital or other urban centers are too far away, and workers lack the resources to transport themselves and their families to find new work. This helped us <b>realize that fully replacing the rubber industry with a biomanufactured alternative will have serious immediate consequences for plantation workers.</b>
                  <br></br><br></br>
                  <b>“[Technology] doesn’t do away completely with workers; there will always be some way or something for workers to do. So it doesn’t actually cut down the workforce but improves the working conditions.”</b>
                  <br></br><br></br>
                  When we mentioned the possibility of a new technology, such as the one we are developing, to cause job loss for plantation workers, Nyuma was generally optimistic about the <b>ability of technology to improve working conditions rather than lead to complete job loss in the industry. </b>
                </p>
            </DropdownSection>
          </div>

          <div id="Johnathan Kaufman">
            <DropdownSection title="Johnathan Kaufman - Advocates for Community Alternatives">
                <p style={styles.paragraph}>
                  Jonathan Kaufman is the executive director and founder of Advocates for Community Alternatives (ACA), a nonprofit organization that helps mobilize West African communities impacted by extractive projects. The organization operates under the mission of motivating people to fight for their future and protect their resources, families, and culture. We reached out to Johnathan after reading about the work ACA had done with a local community near a rubber plantation owned by the Salala Rubber Corporation. 
                  <br></br><br></br>
                  We first wanted to ask if Johnathan saw a place for large international corporations operating under more ethical practices in the regions he works in within the near future. <b>Johnathan explained how it can be a sort of lost cause to expect these corporations to do anything other than what is best for their shareholders.</b> Instead, there must be incentives or significant pushes for them to act in the greater good. He also pointed to cases where ownership was transferred to more locally based entities, noting that systemic issues did not simply disappear overnight due to a change to more local stewardship.
                  <br></br><br></br>
                  Our second topic of conversation with Johnathan was about the disruption our tool could potentially cause in communities dependent on the rubber industry. He was able to share how some of the communities he works with might respond to the implementation of our tool, noting that, 
                  <br></br><br></br>
                  <b>"If they thought they would be outcompeted and out-marketed, they would be terrified...that would [cause] major economic dislocation.” </b>
                </p>
            </DropdownSection>
          </div>

          <div id="Public Perspective">
            <DropdownSection title="Public Perspective">
                <p style={styles.paragraph}>
                  After presenting our system at the final round of the Cooperathon Innovation Competition, we were surprised to be approached by a member of the public who shared their very personal insights into our work. This person described how excited they were to hear about our project, having grown up in an area of West Africa affected by the rubber industry. They described regions where children go to work on rubber plantations rather than going to school, and the horrifying labour conditions endured there. Finally, <b>they spoke of their hope for a brighter future and how they saw that future in our work. </b>
                </p>
            </DropdownSection>
          </div>

          <p style={styles.paragraph}>
            <span style={{ color: "#374D82", fontWeight: "bold" }}>Entrance Survey</span><br></br><br></br>
            Survey responses to the following question, <i>“I believe the natural rubber application of our project is good for the world,”</i> were collected anonymously in the days leading up to the debate from all team members attending the event in person or via Zoom. Survey results can be seen here. 
            <br></br><br></br>
            <img src="https://static.igem.wiki/teams/5556/hp/before-debate-survey.webp" alt="pre-debate" style={{width: "100%", border: "4px solid #8FA8D3"}}></img>
            <br></br><br></br>
          </p>

          <p style={styles.paragraph}>
            <span style={{ color: "#374D82", fontWeight: "bold" }}>The Debate</span><br></br><br></br>
            Over the course of an hour, the two teams were given time to present their arguments and question the opposing side. During a final crossfire round, the floor was opened up for general team members attending the event to pose questions. Additionally, questions were welcomed at this time from the broader iGEM community through web submissions on an iGEM community forum post.
            <br></br><br></br>
            <img src="https://static.igem.wiki/teams/5556/hp/bioethics-debate.webp" alt="debate" style={{width: "50%", border: "4px solid #8FA8D3", marginLeft: "25rem"}}></img>
            <br></br><br></br>
            Here are some snapshots of the arguments presented by the affirmative and negative sides:
          </p>
          <DescriptionBox>
            <p style={styles.paragraph}>
              <span style={styles.textBlue}>
                “The rubber industry, as it stands, is highly exploitative.”
                <br></br><br></br>
                <b>“Over time, when we make technological progress in a society, our baseline for how we treat labourers improves.”</b>
                <br></br><br></br>
              </span>
              <span style={styles.textOrange}>
                “Biomanufacturing of natural rubber has the potential to transform the market, but this transformation risks negatively impacting the economies of developing nations, the livelihoods of smallholder farms, and the quality of life of workers.”
                <br></br><br></br>
                <b>“Our technology may shift production power to wealthy Western nations where biomanufacturing is more easily scalable.”</b>
                <br></br><br></br>
                “The natural rubber industry is historically volatile, and the introduction of our technology would increase global rubber supply, leading to price crashes.”
                <br></br><br></br>
                <b>“From a scientific standpoint, our technology shows great promise, but from a human perspective, it risks deepening global economic inequality, hurting vulnerable small holder farmers, and erasing jobs, making the introduction of our tool socially irresponsible.”</b>
                <br></br><br></br>
              </span>
              <span style={styles.textBlue}>         
                “Job shift is not the same as job loss. While we concede that some jobs will be lost, these new jobs created would be much more ethical and rooted in a better place.”
                <br></br><br></br>
                <b>“If nothing changes, if we don’t change things, these practices will continue to be the standard for however many generations to come.” </b>
              </span>
            </p>
          </DescriptionBox>

          
          <p style={styles.paragraph}>
            <span style={{ color: "#374D82", fontWeight: "bold" }}>Exit Survey</span><br></br><br></br>
            The following graph shows the perspectives of the same team members immediately following the debate portion of the event. There's a much wider distribution of whether we think we are creating a tool that is good for the world or not. 
            <br></br><br></br>
            <img src="https://static.igem.wiki/teams/5556/hp/after-debate-survey.webp" alt="post-debate" style={{width: "100%", border: "4px solid #8FA8D3"}}></img>
            <br></br><br></br>
          </p>

          <p style={styles.paragraph}>
            <span style={{ color: "#374D82", fontWeight: "bold" }}>Collaborative Period</span><br></br><br></br>
            The first question we discussed was whether the most responsible course of action was to stop all research into this application of our system. The unanimous decision reached in response to this question was 'no'. However, we all agreed that it was <b>essential to proceed cautiously and engage in extensive future discussions about the ethics of implementing Cohera in the natural rubber industry. </b>
            <br></br><br></br>
            The following activity we did was a brief brainstorming session on stakeholder gaps that had been identified during the debate. We realized that before reaching a conclusion on the morality of our project, we must first ensure we have as complete a picture as possible. <b>We identified smallholder farmers as the main gap in our stakeholder landscape for this application.</b>
            <br></br><br></br>
            Next, a <b>decision was made not to spin Cohera out of iGEM using a startup model.</b> This had been an ongoing discussion since our consultation with Stephan Frigon in early July, but was finalized in our conversations following the debate period. We realized that to create a project truly human-centred and beneficial for the world in this sector, we would face greater challenges within a startup model.
            <br></br><br></br>
            Finally, we finished the evening by creating a preliminary values map for our team, inspired by the conversations we had that evening. 
            <ul>
              <li>Nonprofit</li>
              <li>Hollistic</li>
              <li>Human-centered</li>
              <li>Transparent</li>
              <li>Aware</li>
              <li>Agent of positive growth</li>
              <li>Environmentally conscious</li>
            </ul>
          </p>

          <div id="yang-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
               <img
              src="https://static.igem.wiki/teams/5556/hp/yuejing-yang.webp"
              alt="Yuejing Yang"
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
            <img
              src="https://static.igem.wiki/teams/5556/hp/yuefeng-yang.webp"
              alt="Yuefeng Yang"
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
            <h2 style={styles.heading}>Yuejing and Yuefeng Yang</h2>
          </div>
          <div style={styles.separator}></div>
            
            {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
            <p style={styles.paragraph}>
            Yuejing and Yuefeng Yang are smallholder farmers located in Handan, Hebei. They shared detailed insights into both the <b>lived realities of smallholder farming and the broader shifts occurring in their community.</b>
            <br></br><br></br>
            In the past, being a farmer in their communities was an all-encompassing lifestyle, where days began at early hours and work continued throughout the day, without weekends or rest. Today, the majority of the process has been mechanized. 
            <br></br><br></br>
            Despite these advances, <b>many people are trying to leave the industry.</b> Those who have received higher education often transition into higher-paying professions, while many others take up blue-collar jobs in nearby cities. This shift has left older adults as the primary group that continues to farm. Education has played a significant role in this transition. In the 1980s, only about 10% of children in their region pursued higher education, with most focusing on school until a certain age, when they would join their families in the fields. Today, that number has risen to around 60%, and it continues to increase.
            <br></br><br></br>
            Older generations face different challenges in adapting to technology and change. Those over the age of 60 often depend entirely on farming for income, as they lack both formal education and literacy skills. For them, switching to city-based jobs feels overwhelming and inaccessible. Meanwhile, people under 50 frequently supplement farming with part-time jobs elsewhere, and most young people are opting out of farming altogether.
            <br></br><br></br>
            When asked about the potential impact of biomanufacturing and similar technologies, the Yangs acknowledged that <b>such innovations could raise concerns,</b> particularly for older farmers whose primary livelihood still comes from agriculture. However, they also emphasized that <b>farming communities are highly adaptable. With sufficient time and support to adjust, people could transition into new roles or find ways to incorporate these technologies into their existing practices. </b>
          </p>
            </div>
          </DropdownSection>
          

          <div id="closing-section" style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}>
            <h2 style={styles.heading}>Closing the Loop</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            {/* DropdownSection for text only */}
          <DropdownSection title="Membrane Transport">
            <div>
            <p style={styles.paragraph}>
            One concern our team identified during ideation was whether a charged intermediate molecule could successfully cross the membrane to reach another microbe in a split pathway biosynthesis system. We <b>explored this issue in our Human Practices work</b>, notably through consultation with Professor Codruta Ignea, and addressed this concern with <b>a plan for a future iteration</b> where the intermediate molecule could be biochemically modified inside the cell to enable diffusion.
          </p>
            </div>
          </DropdownSection>
            {/* DropdownSection for text only */}
          <DropdownSection title="Transparency">
            <div>
            <p style={styles.paragraph}>
            Through our consultation with Stephan Frigon, we recognized the environmental concerns surrounding rubber recycling as a gap that the Cohera project cannot currently address. However, we believe that the introduction of this technology into the rubber industry would still <b>lead to shifts toward more sustainable practices</b> by reducing reliance on monoculture agricultural practices. <br></br><br></br>
            Additionally, throughout the development of our biomanufacturing system's application, our team raised concerns about its potential to disrupt the livelihoods of people currently working in the rubber industry. We recognized that <b>reduced reliance on traditional rubber farming could create a risk of job loss, disproportionately affecting smallholder farmers.</b><br></br><br></br>
            Through our Human Practices work—including a teamwide bioethics debate and a follow-up consultation with smallholder farmers Yuejing and Yuefeng Yang—<b>we explored ways to minimize these consequences.</b> These discussions led us to plan for a nonprofit spinout model following iGEM, rather than a startup approach, to ensure that we manage transitions toward the biosynthesis of natural rubber in a way that prioritizes the well-being and resilience of affected communities.
          </p>
            </div>
          </DropdownSection>
          </p>
        </div>
      </div>
    </div>
  );
}
