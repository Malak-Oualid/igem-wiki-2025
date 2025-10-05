import { PageNavigation, DescriptionBox, DropdownSection } from "../components";
import { useState } from "react";

export function GastrointestinalTherapeutic() {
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
                    src="https://static.igem.wiki/teams/5556/home/mcgill.webp"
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
                    "#FFC3C3", // 1
                    "#A45757", // 2
                    "#CB6464", // 3
                    "#F17979", // 4
                    "#FF9090", // 5
                    "#FFA6A6", // 6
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
                      Overview
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      Central hub for gastrointestinal therapeutic research.
                      This comprehensive approach integrates all aspects of
                      treatment development and implementation.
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
                      Targeted Therapy
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      Advanced targeted therapy approaches for precision
                      treatment of gastrointestinal cancer cells.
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
                      Drug Delivery
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      Innovative drug delivery systems to maximize therapeutic
                      efficacy while minimizing side effects.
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
                      Biomarkers
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      Identification and utilization of biomarkers for
                      personalized treatment strategies.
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
                      Immunotherapy
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      Harnessing the immune system to fight gastrointestinal cancer
                      through innovative approaches.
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
                      Clinical Trials
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      Latest clinical trial results and their implications for
                      treatment protocols.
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
                      Resistance Mechanisms
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      Understanding and overcoming drug resistance in gastrointestinal
                      cancer treatment.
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
                      Future Directions
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      Emerging technologies and future prospects in gastrointestinal
                      cancer therapeutics.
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
                      Interactive Diagram
                    </h2>
                    <p style={{ margin: 0, marginBottom: "1em" }}>
                      Click on any colored section of the circle to see detailed
                      information about that topic.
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
          <DropdownSection title="Subheading">
            <div id="subheading-1-section" style={{ padding: "1em 0" }}>
              <p>
                Content for the first subheading goes here. This demonstrates
                the dropdown structure that matches the layout shown in the image.
              </p>
              {/* Centered Sample PDF embedding */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "2em 0" }}>
                <div style={{ width: "100%", maxWidth: "600px" }}>
                  <embed
                    src="https://static.igem.wiki/teams/5556/hp/hp-collab-infographic.pdf"
                    type="application/pdf"
                    width="100%"
                    height="850px"
                    style={{ border: "1px solid #ccc", borderRadius: "8px" }}
                  />
                </div>
              
              </div>
            </div>
          </DropdownSection>
          {/* Subheading 2 using DropdownSection */}
          <DropdownSection title="Subheading 2">
            <div id="subheading-2-section" style={{ padding: "1em 0" }}>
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
            <div id="heading2-subheading-section" style={{ padding: "1em 0" }}>
              <p>
                Content for the first subheading under Heading 2. This shows how
                nested content can be organized with the dropdown component.
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Subheading 2">
            <div id="heading2-subheading2-section" style={{ padding: "1em 0" }}>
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
