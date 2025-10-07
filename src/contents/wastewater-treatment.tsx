// import { color } from "framer-motion";
import { DescriptionBox, DropdownSection, PageNavigation } from "../components";

export function WastewaterTreatment() {
  const navigationHeadings = [
    {
      id: "heading-section",
      title: "Dr. Rania Hamza",
    },
    {
      id: "heading2-section",
      title: "Dr. Pierre Juteau",
    },
    {
      id: "heading3-section",
      title: "Dr. Isabel Desgagné-Penix",
    },
    {
      id: "heading4-section",
      title: "Dr. Pierre Naider Fanfan",
    },
    {
      id: "heading5-section",
      title: "Dr. Miguel Uyaguari-Diaz",
    },
    {
      id: "heading6-section",
      title: "Gustavo Muro Marchani",
    },
    {
      id: "heading7-section",
      title: "Caroline Duncan",
    },
    {
      id: "heading8-section",
      title: "Simon Sieber",
    },
    {
      id: "heading9-section",
      title: "Dr. Pierre Juteau",
    },
    {
      id: "heading10-section",
      title: "Closing the Loop",
    },
    {
      id: "heading11-section",
      title: "Dr. Pierre Juteau",
    },
    {
      id: "heading12-section",
      title: "References",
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
      color: "#31373F",
      fontFamily: "Onest, sans-serif",
      fontSize: "1.75rem",
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "normal",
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
          backgroundImage:
            "url(https://static.igem.wiki/teams/5556/hp/background-wastewater.webp)",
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
                    border: "0.5em solid #8FA8D3",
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
                    src="https://static.igem.wiki/teams/5556/hp/w-w-management-title-icon.webp"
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
                  height="400" // ↑ increased rendered height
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
                      fill="#EBF3F4"
                    />
                    <path
                      d="M1196 390V395H1201V390H1196ZM14.5 390L8.5 384L-2 395H14.5V390ZM6 0V-5H-10L1 6L6 0ZM1196 0H1201V-5H1196V0ZM1196 390V385H14.5V390V395H1196V390ZM14.5 390L20.5 396C68 342 97 273 97 200H89C89 272 61 339 14.5 390ZM89 200H97C97 120 63 48 8 6L6 0L1 6C57 52 89 122 89 200ZM6 0V5H1196V0V-5H6V0ZM1196 0H1191V390H1196H1201V0H1196Z"
                      fill="#82A4BF"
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
                          fontSize: 32,
                          lineHeight: 1.2,
                          textAlign: "center",
                        }}
                      >
                        Close to Home and to our Hearts
                      </h2>

                      <div
                        style={{
                          marginTop: 12,
                          fontSize: 22,
                          lineHeight: 1.25,
                          textAlign: "left",
                        }}
                      >
                        <p style={{ margin: 0 }}>
                          Despite holding one of the largest renewable
                          freshwater supplies in the world, Canada has a
                          shameful history of chronic underfunding of water
                          services in Indigenous communities, with sparse
                          accountability or progress made in recent years toward
                          meaningful change. Today, 37 long-term boil water
                          advisories remain in First Nations communities, many
                          of which are linked to inadequate wastewater
                          management [1].
                        </p>
                        <p style={{ margin: "10px 0 0 0" }}>
                          This reality shaped the third application of Cohera.
                          In exploring wastewater treatment, we saw that the
                          challenges these communities face are layered and
                          deeply human—intertwined with infrastructure, policy,
                          and generations of lived experience. It pushed us to
                          ask not only what our system could do, but how it
                          might align with ongoing efforts to secure safe and
                          reliable water in affected Canadian communities.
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
                      colorInterpolationFilters="sRGB" // ← React-friendly attribute
                    >
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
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
                  fill="#416E91"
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
              <i>Critical Academic Consultation</i> <br />
              Dr. Rania Hamza
            </span>
          </div>
          {/* Row 2 */}
          <div style={{ display: "flex", alignItems: "center", gap: "2em" }}>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: "85px",
                minHeight: "85px",
              }}
            >
              {/* <svg
                width="105"
                height="105"
                viewBox="0 0 105 105"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              > */}
                {/* <path
                  d="M30.625 91.875H74.375M52.5 13.125V91.875M13.125 30.625H21.875C30.625 30.625 43.75 26.25 52.5 21.875C61.25 26.25 74.375 30.625 83.125 30.625H91.875M70 70L83.125 35L96.25 70C92.4437 72.8437 87.85 74.375 83.125 74.375C78.4 74.375 73.8063 72.8437 70 70ZM8.75 70L21.875 35L35 70C31.1937 72.8437 26.6 74.375 21.875 74.375C17.15 74.375 12.5563 72.8437 8.75 70Z"
                  stroke="#416E91"
                  stroke-width="5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                /> */}
                <img
                  src="https://static.igem.wiki/teams/5556/hp/fluent-emoji-high-contrast-maple-leaf.webp"
                  alt="Application 1"
                  className="application-image"
                />
              {/* </svg> */}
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
              <i>Connecting Cohera to our Local Communities</i> <br />
              Caroline Duncan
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
              Within the environmental sphere, the Cohera tool can be leveraged
              to improve Microalgal-Bacterial Granular Sludge wastewater
              treatment. <a href="http://2025.igem.wiki/mcgill/applications" className="custom-link">Click here</a> to learn more about the design of this
              application.
              <br /> <br />
              To ensure we are applying our tool in a way that is technically
              sound, environmentally conscious, and beneficial to our local
              communities, we have conducted <span style={{ color: "#F4A261", fontWeight: "bold" }}>8 application-specific consultations</span>. Scroll to learn more about our environment-based
              human practices work.
            </p>
          </DescriptionBox>

          {/* Heading Section */}
          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Project Milestone</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            After solidifying our first two use cases for Cohera, we began to
            realize
            <strong>
              {" "}
              the versatility of our cellular adhesion tool across various
              fields.{" "}
            </strong>
            At a mid-summer meeting, our advisors suggested that we broaden our
            project scope by developing a third system use case. The idea of a
            remediation-centred project appealed to our team, given the promise
            of using our tool to modulate microbial networks.
          </p>

          <p style={styles.paragraph}>
            We quickly settled on biological wastewater treatment: the field is
            ever-expanding, and{" "}
            <strong>
              the need for sustainable and innovative solutions remains
              critical, especially in communities with limited water
              infrastructure
            </strong>
            . Further, through literature review, we identified
            microalgal-bacterial granular sludge as being at the cutting edge of
            wastewater research. However, every paper we read relayed the same
            issues with this technology: slow formation time, poor stability and
            a need for granule modulation.
          </p>

          <p style={styles.paragraph}>
            We{" "}
            <strong>
              identified that Cohera could clearly fill these gaps
            </strong>{" "}
            and set out to further characterize a wastewater application of
            Cohera.
          </p>
          {/* Heading 2 Section */}
          <div
            id="heading2-section"
            style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}
          >
            {/* Profile picture */}
            <img
              src="https://static.igem.wiki/teams/5556/hp/rania-hamza.webp"
              alt="Dr. Rania Hamza"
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
            <h2 style={styles.heading}>Dr. Rania Hamza</h2>
          </div>
          <div style={styles.separator}></div>

          {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
              <p>
                Dr. Rania Hamza is an associate professor in the Department of
                Civil Engineering at Toronto Metropolitan University. As a
                biological wastewater treatment expert, Dr. Hamza works to
                optimize the performance and formation of microalgal-bacterial
                granular sludge (MBGS) technology for the degradation of
                pollutants. Our consultation with Dr. Hamza provided us with key
                insight into{" "}
                <strong>
                  the feasibility of applying our tool to improve MBGS
                  wastewater treatment.
                </strong>
                <br></br><br></br>
                <b><i>"You’re reviving an old dream of mine that I just did not have the time to do."</i></b>
                <br></br>
                After presenting an outline of our system,{" "}
                <strong>
                  Dr. Hamza agreed that the concept made sense and was worth
                  testing.{" "}
                </strong>
                She was able to confirm the ways in which our tool could address
                some current issues with MGBS wastewater treatment. First, with
                current MGBS systems, the granules that form are unable to
                maintain their structure in continuous flow reactors (the
                current type of bioreactor used to treat wastewater), and the
                granules take a long time to form.
                <strong>
                  {" "}
                  With the strong covalent adhesion mechanism of Cohera, we
                  could support quicker formation and long-term stability of the
                  granules.{" "}
                </strong>
                Secondly, she agreed that the{" "}
                <strong>
                  reversibility aspect of Cohera shows strong potential in
                  controlling the granule size and in resource recovery.{" "}
                </strong>
                According to Dr. Hamza, controlling granule size is currently
                the main point of research in MBGS technology. If the granules
                become too large, they lose their efficiency in aeration and
                pollutant degradation in the water. This consultation solidified
                the concept of leveraging the reversibility aspect of our system
                for easier control of granular size and algal recovery
                post-water treatment, thereby promoting a more circularly
                economic system.
              </p>
            </div>
          </DropdownSection>

          {/* Heading 3 Section */}
          <div
            id="heading3-section"
            style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}
          >
            {/* Profile picture */}
            <img
              src="https://static.igem.wiki/teams/5556/hp/pierre-juteau.webp"
              alt="Dr. Pierre Juteau"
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
            <h2 style={styles.heading}>Dr. Pierre Juteau</h2>
          </div>
          <div style={styles.separator}></div>
          {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
              <p>
                Dr. Pierre Juteau is a wastewater engineer and scientific
                advisor for the city of Montreal, with extensive expertise in
                biological treatment and environmental biotechnologies. We spoke
                with him to gain a better understanding of Montreal’s current
                wastewater treatment system and to explore whether our
                algae-bacterial granule application could be applicable in
                Montreal’s wastewater treatment facilities.
              </p>

              <p>
                He explained that the Jean-R.-Marcotte plant in Montreal
                currently operates with only advanced primary treatment, with
                secondary biological treatment not being expected to be
                implemented until 2040. He was{" "}
                <strong>
                  highly skeptical about the feasibility of introducing
                  engineered microbes into an open system
                </strong>
                , emphasizing that native microbial communities would outcompete
                such organisms and that this technology could face significant
                regulatory barriers.
              </p>

              <p>
                He described how, throughout his career, he has seen earlier
                attempts at environmental GMOs, such as hydrocarbon-degrading
                bacteria, fail for similar reasons. He noted that while
                commercial “bacterial cocktails” exist, they often lack robust
                evidence and are generally{" "}
                <strong>ineffective outside of narrow niche cases</strong>.
              </p>

              <p>
                He commended our team on developing a{" "}
                <strong>project that is conceptually innovative</strong> but
                stated that, based on his experience, we would likely{" "}
                <strong>
                  face significant regulatory and ecological challenges
                </strong>{" "}
                that would prevent real-world municipal deployment
                <strong>
                  {" "}
                  at the scale of wastewater filtration in Montreal
                </strong>{" "}
                . This conversation prompted us to{" "}
                <strong>
                  pivot our focus to smaller-scale wastewater treatment, where
                  we could have a large impact by addressing wastewater crises
                  in rural communities
                </strong>
                .
              </p>
            </div>
          </DropdownSection>

          {/* Heading 4 Section */}
          <div
            id="heading4-section"
            style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}
          >
            {/* Profile picture */}
            <img
              src="https://static.igem.wiki/teams/5556/hp/isabel-desgagne-penix.webp"
              alt="Dr. Isabel Desgagné-Penix"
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
            <h2 style={styles.heading}>Dr. Isabel Desgagné-Penix</h2>
          </div>
          <div style={styles.separator}></div>

          {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
              <p>
                We consulted with Dr. Isabel Desgagné-Penix, a professor at the
                Université de Québec à Trois-Rivières, whose research focuses on
                metabolic processes in algae and the use of synthetic biology
                tools to produce valuable natural compounds. Our goal for this
                consultation was to learn more about{" "}
                <strong>
                  the feasibility of displaying the Cohera system on the cell
                  membrane of microalgae.
                </strong>
              </p>

              <p>
                Dr. Desgagné-Penix explained that while algae may not yet have
                the same breadth of molecular tools as yeast or bacteria,
                expression strategies are still possible, with chloroplast
                expression offering a more reliable path than nuclear
                expression. Although this approach would require our team to
                build new expertise, we were encouraged by{" "}
                <strong>
                  her perspective that the surface display of our system in
                  algae could be achievable!
                </strong>
              </p>

              <p>
                Our conversation with Dr. Desgagné-Penix also highlighted
                broader considerations for working with algal strains. She
                emphasized the importance of strain selection and pointed us to
                helpful resources such as the Chlamydomonas Resource Center. She
                also shared practical advice on culture media, monitoring growth
                curves, and managing the sensitivity of algae for when we begin
                to work with it in the lab.
              </p>
            </div>
          </DropdownSection>

          {/* Heading 5 Section */}
          <div
            id="heading5-section"
            style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}
          >
            {/* Profile picture */}
            <img
              src="https://static.igem.wiki/teams/5556/hp/pierre-naider-fanfan.webp"
              alt="Dr. Pierre Naider Fanfan"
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
            <h2 style={styles.heading}>Dr. Pierre Naider Fanfan</h2>
          </div>
          <div style={styles.separator}></div>

          {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
              <p>
                Dr. Pierre Naider Fanfan is an engineer and the founder of the
                company Probiosphere. Probiosphere works with anaerobic granules
                of syntrophic oxidative bacteria for wastewater treatment and
                bioremediation. This method of wastewater treatment is extremely
                similar to algal-bacterial granular sludge treatment, the
                technology our team plans to improve with Cohera. Probiosphere{" "}
                <strong>
                  works specifically with non-genetically modified{" "}
                </strong>{" "}
                bacterial microbiomes, extracted from natural environments here
                in Canada.
              </p>

              <p>
                During our conversation with Dr. Fanfan, we discussed the{" "}
                <strong>
                  barriers to becoming established in biological wastewater
                  treatment.{" "}
                </strong>
                He described his company’s decision not to use genetically
                modified organisms for their treatment system and explained that
                this choice may improve perception and make municipalities and
                businesses more willing to adopt the Probiosphere system. He
                also noted that here{" "}
                <strong>
                  in Quebec, there is a general hesitancy toward biological
                  wastewater treatment, while the western part of Canada is much
                  more receptive to the technology.{" "}
                </strong>
                As a result, his company operates primarily in western Canada,
                with some projects also located internationally. This part of
                the conversation reminded us significantly of our recent
                conversation with Dr. Pierre Juteau (a scientific advisor for
                the city of Montreal), where we were met with significant
                skepticism surrounding the introduction of engineered microbes
                into an open wastewater treatment system.
              </p>

              <p>
                Our final topic of conversation was regarding the formation of
                anaerobic granules in upflow anaerobic sludge blanket reactors
                and how this process is a slow-going one. Upon hearing our
                project idea,{" "}
                <strong>
                  Dr. Fanfan reacted positively and expressed interest
                </strong>{" "}
                in controlling the formation and structure of granules using
                Cohera. He described how{" "}
                <strong>
                  our system aligns well with what industry experts are
                  currently seeking in terms of improvements in the field
                </strong>
                . We concluded our consultation with Dr. Fanfan by agreeing to
                stay in touch with updates on our progress, both leading up to
                and following the iGEM Grand Jamboree.
              </p>
            </div>
          </DropdownSection>

          {/* Heading 6 Section */}
          <div
            id="heading6-section"
            style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}
          >
            {/* Profile picture */}
            <img
              src="https://static.igem.wiki/teams/5556/hp/miguel-uyaguari-diaz.webp"
              alt="Dr. Miguel Uyaguari-Diaz"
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
            <h2 style={styles.heading}>Dr. Miguel Uyaguari-Diaz</h2>
          </div>
          <div style={styles.separator}></div>

          {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
              <p>
                Dr. Miguel Uyaguari-Diaz is an Assistant Professor in the
                Department of Microbiology at the University of Manitoba. His
                research focuses on developing water monitoring tools that
                support proactive management of and improvements to aquatic
                ecosystem health, with projects spanning both urban and rural
                environments. As part of this work, he collaborates closely with
                three Indigenous communities in Manitoba to test surface and
                drinking water in areas under boil water advisories.
              </p>

              <p>
                In our conversation, Dr. Uyaguari-Diaz{" "}
                <strong>
                  described common sources of contamination in the regions he
                  has studied
                </strong>
                , including aging infrastructure and seepage from septic tanks.
                He also noted{" "}
                <strong>barriers to effective water treatment</strong>, such as
                limited access to federal services and the correlated sentiments
                of distrust toward water services felt in some of these
                communities.
              </p>

              <p>
                For our project, he emphasized the importance of realistically
                assessing the daily wastewater capacity, determining whether the
                system would require continuous monitoring, and demonstrating
                how improvements in water quality could be clearly demonstrated.{" "}
                <strong>
                  He saw potential interest in our approach if it could improve
                  source water quality in ways that benefit drinking water and
                  aquatic life
                </strong>
                , particularly given the reliance on fishing in some of these
                communities. He{" "}
                <strong>
                  did not anticipate any strong reluctance to the adoption of
                  the system
                </strong>{" "}
                in places where infrastructure is currently lacking,{" "}
                <strong>provided that cost increases remain minimal. </strong>
                Dr. Uyaguari-Diaz emphasized that cost will be a critical
                factor, as increases in water service expenses could severely
                discourage uptake, especially in rural areas.
              </p>

              <p>
                Finally, we discussed possible next steps for this application
                of Cohera. Dr. Uyaguari-Diaz suggested that{" "}
                <strong>
                  a pilot study is a valuable future step, but one that we need
                  to proceed with carefully
                </strong>
                . Having a broker in the community to advocate for the project,
                along with ongoing community engagement and transparency at
                every step, would be key components to moving forward in an
                ethical and effective manner.
              </p>
            </div>
          </DropdownSection>

          {/* Heading 7 Section */}
          <div
            id="heading7-section"
            style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}
          >
            {/* Profile picture */}
            <img
              src="https://static.igem.wiki/teams/5556/hp/gustavo.webp"
              alt="Gustavo Muro Marchani"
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
            <h2 style={styles.heading}>Gustavo Muro Marchani</h2>
          </div>
          <div style={styles.separator}></div>

          {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
              <p>
                Gustavo Muro Marchani, founder of the UBC Okanagan iGEM team and
                current iGEM judge, met with our team to discuss the potential
                of incorporating algae into this application of our project. He
                generously{" "}
                <strong>provided us with several strains of microalgae</strong>{" "}
                along with buffers for their growth media, and shared practical
                guidance on how to culture them. He{" "}
                <strong>
                  cautioned that algae are notoriously difficult to engineer
                </strong>{" "}
                and highly susceptible to contamination, making culture
                maintenance a significant challenge.
              </p>

              <p>
                From a design perspective, Gustavo noted that{" "}
                <strong>membrane expression in algae should be feasible</strong>
                , given their well-defined tagging system for localized protein
                expression. However, he emphasized that stable genomic
                integration would be required, as algae do not perform well with
                plasmid-based systems. He also{" "}
                <strong>
                  raised concerns about the culture media requirements for
                  establishing a synthetic consortia using microalgae
                </strong>
                . Despite these challenges, he expressed enthusiasm for the
                concept and described our project idea as exciting and
                promising!
              </p>
            </div>
          </DropdownSection>

          {/* Heading 8 Section */}
          <div
            id="heading8-section"
            style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}
          >
            {/* Profile picture */}
            <img
              src="https://static.igem.wiki/teams/5556/hp/caroline-duncan.webp"
              alt="Caroline Duncan"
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
            <h2 style={styles.heading}>Caroline Duncan</h2>
          </div>
          <div style={styles.separator}></div>

          {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
              <p>
                Caroline Duncan is a PhD student in Civil Engineering at York
                University, working to develop interdisciplinary approaches for
                increasing drinking water safety in Northern communities. She is
                currently modelling the complex factors that play into water
                access through an engineering, socioeconomic, and governmental
                lens. We reached out to Caroline to gain a deeper understanding
                of the social perspectives surrounding access to water services
                and how they intersect with engineering design and technological
                implementation. We aimed to assess the current challenges in
                water, particularly in remote and Indigenous communities facing
                access barriers, and discuss how we, as scientists, can best
                incorporate these factors into our work.
              </p>

              <p>
                Next, we inquired about how engineers can design new
                technologies with these social factors in mind. Caroline said{" "}
                <strong>
                  the biggest aversion to incorporating new projects in small
                  communities is a lack of researcher-stakeholder engagement
                </strong>
                —historically,{" "}
                <strong>
                  after collecting data, most researchers don’t revisit these
                  communities or communicate the implications of their research,
                  exacerbating divides between scientists and the public
                </strong>
                . Caroline’s approach was to{" "}
                <strong>directly incorporate community members</strong> in her
                research. She developed and ran a youth water operator training
                program with her supervisor, Dr. Stephanie Gora, which provided
                a holistic approach to educate the high school students on the
                importance of water treatment. Subsequently, the students
                assisted in communicating the importance of safe water practices
                to the local residents by presenting their work.
              </p>

              <p>
                We further inquired about our own project and how the use of
                synthetically engineered organisms would be viewed in public and
                cultural opinion. She emphasized that new{" "}
                <strong>
                  technologies need to be discussed, explained, and preferably
                  co-developed with communities, particularly if community
                  members are expected to maintain them
                </strong>
                . She highlighted that the Indigenous{" "}
                <strong>
                  communities she worked with were very open to learning about
                  and piloting new water technologies, but that building trust
                  was a key factor
                </strong>{" "}
                in these conversations,{" "}
                <strong>
                  especially given the systemic lack of follow-through on
                  improved water services in many Indigenous communities across
                  Canada
                </strong>
                .
              </p>

              <p>
                This reiterated a topic of conversation we had with Dr.
                Uyaguari-Diaz.{" "}
                <strong>
                  Any future pilot project we undertake would have to be done in
                  collaboration with local communities - not in isolation from
                  them - to ensure the project makes meaningful change
                </strong>
                . By actively involving these communities in our research, we
                can ensure new water services are accepted and responsibly
                managed for generations to come.
              </p>

              <p>
                Overall, our conversation with Caroline broadened our
                perspective on improving water services in Canada.{" "}
                <strong>
                  These takeaways will inform our project by guiding us toward
                  low-cost, sustainable implementation strategies that integrate
                  social, cultural, and technical factors, while ensuring
                  community involvement at every stage of the process
                </strong>
                .
              </p>
            </div>
          </DropdownSection>

          {/* Heading 9 Section */}
          <div
            id="heading9-section"
            style={{
              ...styles.headingContainer,
              display: "flex",
              alignItems: "center",
              gap: "1em",
            }}
          >
            {/* Profile picture */}
            <img
              src="https://static.igem.wiki/teams/5556/hp/simon-sieber.webp"
              alt="Simon Sieber"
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
            <h2 style={styles.heading}>Simon Sieber</h2>
          </div>
          <div style={styles.separator}></div>

          {/* DropdownSection for text only */}
          <DropdownSection title="Consultation Summary">
            <div>
              <p>
                Simon Sieber is a researcher and project lead at the University
                of Zurich, whose work focuses on identifying and isolating
                natural products from cyanobacteria and other microorganisms
                using genetic techniques. We reached out to Simon to inquire
                about a project he had led involving{" "}
                <strong>
                  the development of a new surface display system in microalgae
                </strong>
                . In this consultation, we sought technical insights on this
                surface display system, as well as advice on genetically
                engineering algae, a species with which our team has no prior
                experience.
              </p>

              <p>
                Our conversation with Simon raised several key considerations
                for our project. He emphasized that their surface display
                system, which utilizes the GP1 cell wall anchor, has dual
                functionality and can be fused with both a fluorescent marker
                and a recombinant protein of interest—perfect for the validation
                of our adhesion system in algae.{" "}
                <strong>
                  He also brought up the variability in cell wall thickness of
                  different individual algae
                </strong>
                , which is important when considering the length of the linker
                needed when adhering two organisms—{" "}
                <strong>something we’d have to troubleshoot</strong>. He further
                directed us toward the cloning and transformation protocols that
                his lab used, and provided suggestions for algae culturing
                conditions and the feasibility of the setup.
              </p>

              <p>
                Finally, he spoke more about his own research, which used <i>C. reinhardtii</i> 
                (an algal species our team has been researching) as
                a catch-and-release system for mercury through membrane display
                and membrane dissolution using the GP1 anchor system. He also
                directed us to his colleague, João Molino, who is continuing the
                development of this surface display system and is equally
                involved in the iGEM community.
              </p>

              <p>
                Overall, our conversation with Simon was{" "}
                <strong>
                  helpful from a technical perspective and provided us with new
                  insights on functionalizing algae with our adhesion system
                  moving forward
                </strong>
                .
              </p>

              <p>
                Overall, our conversation with Caroline broadened our
                perspective on improving water services in Canada.{" "}
                <strong>
                  These takeaways will inform our project by guiding us toward
                  low-cost, sustainable implementation strategies that integrate
                  social, cultural, and technical factors, while ensuring
                  community involvement at every stage of the process
                </strong>
                .
              </p>
            </div>
          </DropdownSection>

          {/* Heading 10 Section */}
          <div id="heading10-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Closing the Loop</h2>
          </div>
          <div style={styles.separator}></div>

          {/* Heading 9 - Subheading 1 using DropdownSection */}
          <DropdownSection title="Deploying Cohera in Canada">
            <div id="heading9-subheading1-section">
              <p>
                During our consultation with a scientific advisor to the City of
                Montreal, we learned that implementing a system like Cohera in a
                treatment plant as large as Montreal’s would be unfeasible in
                the near future. This insight prompted us to{" "}
                <strong>refocus on smaller-scale wastewater filtration</strong>.
                This decision was reinforced by our conversation with the
                founder of Probiosphere, who highlighted the hesitancy in Quebec
                to adopt biological treatment systems. Taken together,{" "}
                <strong>
                  these discussions suggested that a pilot project would be
                  better suited to smaller-scale communities in Western Canada
                </strong>
                , where Probiosphere has faced less resistance to the adoption
                of their approach.
              </p>
            </div>
          </DropdownSection>

          {/* Heading 9 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Transparency">
            <div id="heading9-subheading2-section">
              <p>
                Wastewater services in rural and Indigenous communities are a
                complex issue.{" "}
                <strong>
                  While Cohera may one day contribute to part of the solution,
                  we recognize that we will never resolve the entire problem
                </strong>
                . We therefore call upon the government to take action in
                addressing the wastewater crisis in Canada,{" "}
                <strong>
                  an issue that extends beyond the scope of what our system
                  could address
                </strong>
                .
              </p>
            </div>
          </DropdownSection>

          {/* Refferences */}
          <div id="heading11-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>References</h2>
          </div>
          <div style={styles.separator}></div>

          <p>
            [1] “Active long-term drinking water advisories,” Indigenous
            Services Canada,
            https://www.sac-isc.gc.ca/eng/1614387410146/1614387435325 (accessed
            Sep. 27, 2025).
          </p>
        </div>
      </div>
    </div>
  );
}
