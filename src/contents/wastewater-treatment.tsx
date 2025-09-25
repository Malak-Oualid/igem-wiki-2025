import { PageNavigation, DescriptionBox, DropdownSection } from "../components";
import { useState } from "react";

export function WastewaterTreatment() {
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [hoveredStar, setHoveredStar] = useState<boolean>(false);
  const navigationHeadings = [
    {
      id: "heading-section",
      title: "Heading 1",
      subHeadings: [
        { id: "subheading-1-section", title: "Subheading" },
        { id: "subheading-2-section", title: "Subheading 2" },
      ],
    },
    {
      id: "heading2-section",
      title: "Heading 2",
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
    <div className="page-wrapper" style={{ background: "none" }}>
      {/* Hero/Header Section with background */}
      <div
        style={{
          backgroundImage: "url(/mcgill/temp.webp)",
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
                    src="/mcgill/mcgill.png"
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
                      fill="#EBF3F4"
                    />
                    <path
                      d="M1196 390V395H1201V390H1196ZM14.5 390L8.5 384L-2 395H14.5V390ZM6 0V-5H-10L1 6L6 0ZM1196 0H1201V-5H1196V0ZM1196 390V385H14.5V390V395H1196V390ZM14.5 390L20.5 396C68 342 97 273 97 200H89C89 272 61 339 14.5 390ZM89 200H97C97 120 63 48 8 6L6 0L1 6C57 52 89 122 89 200ZM6 0V5H1196V0V-5H6V0ZM1196 0H1191V390H1196H1201V0H1196Z"
                      fill="#82A4BF"
                      mask="url(#path-1-inside-1_295_102)"
                    />
                  </g>
                  <text
                    x="50%"
                    y="20%"
                    textAnchor="end"
                    dominantBaseline="middle"
                    fill="#31373F"
                    fontFamily="Onest, sans-serif"
                    fontSize="48"
                    fontWeight="400"
                  >
                    <tspan x="95%" dy="0">
                      First line
                    </tspan>
                    <tspan x="95%" dy="1.2em">
                      Second line
                    </tspan>
                    <tspan x="95%" dy="1.2em">
                      Third line
                    </tspan>
                  </text>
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
                fontSize: "1.5em",
                fontStyle: "normal",
                fontWeight: 600,
                lineHeight: "normal",
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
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
                  stroke="#416E91"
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
                fontSize: "1.5em",
                fontStyle: "normal",
                fontWeight: 600,
                lineHeight: "normal",
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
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
                  stroke="#416E91"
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
                fontSize: "1.5em",
                fontStyle: "normal",
                fontWeight: 600,
                lineHeight: "normal",
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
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
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </DescriptionBox>

          {/* Heading Section */}
          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Heading</h2>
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
            <h2 style={styles.heading}>Heading 2</h2>
          </div>
          <div style={styles.separator}></div>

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
        </div>
      </div>
    </div>
  );
}
