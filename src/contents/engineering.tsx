import { useState } from "react";
import EngineeringHero from "../components/EngineeringHero";

export function Engineering() {
  // Define categories and their cycles
  const categories = [
    {
      id: 1,
      title: "Cloning",
      description:
        "Cloning description goes here. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      cycles: [
        {
          name: "Cycle 1",
          dbtl: {
            Design: "Design phase content for Cloning Cycle 1.",
            Build: "Build phase content for Cloning Cycle 1.",
            Test: "Test phase content for Cloning Cycle 1.",
            Learn: "Learn phase content for Cloning Cycle 1.",
          },
        },
        {
          name: "Cycle 2",
          dbtl: {
            Design: "Design phase content for Cloning Cycle 2.",
            Build: "Build phase content for Cloning Cycle 2.",
            Test: "Test phase content for Cloning Cycle 2.",
            Learn: "Learn phase content for Cloning Cycle 2.",
          },
        },
      ],
    },
    {
      id: 2,
      title: "Protein Purification",
      description: "Protein Purification description goes here.",
      cycles: [
        {
          name: "Cycle 1",
          dbtl: {
            Design: "Design phase content for Protein Purification Cycle 1.",
            Build: "Build phase content for Protein Purification Cycle 1.",
            Test: "Test phase content for Protein Purification Cycle 1.",
            Learn: "Learn phase content for Protein Purification Cycle 1.",
          },
        },
      ],
    },
    // 3rd Category
    {
      id: 3,
      title: "Cocolturing",
      description: "Protein Purification description goes here.",
      cycles: [
        {
          name: "Cycle 1",
          dbtl: {
            Design: "Design phase content for Protein Purification Cycle 1.",
            Build: "Build phase content for Protein Purification Cycle 1.",
            Test: "Test phase content for Protein Purification Cycle 1.",
            Learn: "Learn phase content for Protein Purification Cycle 1.",
          },
        },
      ],
    },
    // 4th category
    {
      id: 4,
      title: "Clicking",
      description: "Protein Purification description goes here.",
      cycles: [
        {
          name: "Cycle 1",
          dbtl: {
            Design: "Design phase content for Protein Purification Cycle 1.",
            Build: "Build phase content for Protein Purification Cycle 1.",
            Test: "Test phase content for Protein Purification Cycle 1.",
            Learn: "Learn phase content for Protein Purification Cycle 1.",
          },
        },
      ],
    },
    // 5th category
    {
      id: 5,
      title: "Reversibility",
      description: "Protein Purification description goes here.",
      cycles: [
        {
          name: "Cycle 1",
          dbtl: {
            Design: "Design phase content for Protein Purification Cycle 1.",
            Build: "Build phase content for Protein Purification Cycle 1.",
            Test: "Test phase content for Protein Purification Cycle 1.",
            Learn: "Learn phase content for Protein Purification Cycle 1.",
          },
        },
      ],
    },
  ];

  // State for selected category and cycle
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [cycleIdx, setCycleIdx] = useState(0);
  type DBTLPhase = "Learn" | "Design" | "Build" | "Test";
  const [currentPhase, setCurrentPhase] = useState<DBTLPhase>("Design");
  const currentCycle = selectedCategory.cycles[cycleIdx];

  // Compute clean display title like: "Cycle X: Name of cycle"
  const cycleTitle = (() => {
    const raw = (currentCycle?.name || "").trim();
    const onlyNumbered = /^cycle\s*\d+$/i.test(raw);
    const cleaned = raw.replace(/^cycle\s*\d+\s*:*/i, "").trim();
    if (onlyNumbered || !cleaned) return `Cycle ${cycleIdx + 1}`;
    return `Cycle ${cycleIdx + 1}: ${cleaned}`;
  })();

  // Handlers
  const handleCategoryClick = (cat: (typeof categories)[0]) => {
    setSelectedCategory(cat);
    setCycleIdx(0); // Reset to first cycle on category change
  };

  return (
    <div className="engineering-container">
      <EngineeringHero title="Engineering" />
      <div className="engineering-main-content-container">
        {/* Categories Bar */}
        <div className="categories-container">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`category-btn${selectedCategory.id === cat.id ? " active" : ""}`}
              onClick={() => handleCategoryClick(cat)}
            >
              <span className="category-badge">{cat.id}</span>
              {cat.title}
            </button>
          ))}
        </div>

<<<<<<< HEAD
        {/* Dynamic Category Header with lines */}
        <div className="category-header-with-lines">
          <div
            className={`category-header-line${selectedCategory ? " active" : ""}`}
          />
          <div className="category-header-content">
            <h2 className="category-header-title">{selectedCategory.title}</h2>
=======
        {/* Main Content */}
        <div className="col-lg-9">
          {/* Initial Description Box */}
          <DescriptionBox>
            <p>First Box</p>
          </DescriptionBox>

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
>>>>>>> dbf6766 (feat: eng hero final)
          </div>
          <div
            className={`category-header-line${selectedCategory ? " active" : ""}`}
          />
        </div>

        {/* Category Description Box */}
        <div className="category-description-box">
          {selectedCategory.description}
        </div>

        {/* Category Header and Description */}
        <div className="category-content-row">
          <div className="dbtl-wheel-and-content-box">
            <div className="dbtl-wheel-svg-container">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 367 366"
                preserveAspectRatio="xMidYMid meet"
                fill="none"
                className="dbtl-wheel-svg"
              >
                {/* Design (orange) */}
                <path
                  d="M208.857 2.39172C230.268 21.3935 227.333 52.5997 203.45 67.9402C252.02 75.8653 292.418 116.047 299.71 164.957C302.182 181.58 297.964 196.596 313.026 208.723C331.843 223.863 360.098 214.563 365.768 191.22C369.398 176.235 364.254 148.381 360.052 133.18C341.205 64.8504 279.627 10.5177 208.857 2.39172Z"
                  fill={currentPhase === "Design" ? "#FF9D01" : "#FFC66A"}
                  style={{ cursor: "pointer" }}
                  onClick={() => setCurrentPhase("Design")}
                />
                {/* Learn (blue) */}
                <path
                  d="M2.80305 158.176C16.2588 143.623 36.2647 138.772 53.9688 149.076C60.3491 152.784 63.6705 157.434 68.3824 162.81C78.2386 111.057 120.846 71.1072 173.696 66.3645C177.403 66.0246 181.528 66.7043 185.297 66.3799C223.981 63.182 227.488 9.80711 191.894 1.18679C175.07 -2.89164 140.991 4.4001 124.322 10.0697C59.8702 32.0068 11.4543 90.4643 2.78763 158.176H2.80305Z"
                  fill={currentPhase === "Learn" ? "#6288E7" : "#A8BDF4"}
                  style={{ cursor: "pointer" }}
                  onClick={() => setCurrentPhase("Learn")}
                />
                {/* Test (dark blue) */}
                <path
                  d="M158.695 364.105C141.331 348.394 139.431 322.116 155.883 304.999L164.102 298.573C115.223 290.277 74.0057 248.843 67.7335 199.346C66.1732 187.034 68.4442 176.621 61.6159 165.359C45.7965 139.297 3.37465 149.2 1.22729 180.128C0.238586 194.511 2.41684 210.376 5.6456 224.373C22.5309 297.692 83.8928 354.157 158.695 364.105Z"
                  fill={currentPhase === "Test" ? "#465F9C" : "#A8BDF4"}
                  style={{ cursor: "pointer" }}
                  onClick={() => setCurrentPhase("Test")}
                />
                {/* Build (blue) */}
                <path
                  d="M363.204 209.867C351.942 219.754 343.754 223.647 328.104 222.195C315.575 221.036 306.275 212.524 299.154 202.93C289.313 257.495 246.922 294.293 192.249 300.102C181.373 301.261 175.148 298.99 165.075 306.096C143.463 321.328 147.526 355.207 172.367 363.951C186.889 369.064 218.496 363.503 233.713 359.285C299.988 340.886 355.387 281.085 363.976 212.168C364.439 210.515 364.192 209.743 363.204 209.851V209.867Z"
                  fill={currentPhase === "Build" ? "#6288E7" : "#A8BDF4"}
                  style={{ cursor: "pointer" }}
                  onClick={() => setCurrentPhase("Build")}
                />
                <defs>
                  {/* Orange glow filter for selected segment and label */}
                  <filter
                    id="orange-glow"
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                  >
                    <feFlood
                      floodColor="#FF9D01"
                      floodOpacity="0.9"
                      result="flood"
                    />
                    <feComposite
                      in="flood"
                      in2="SourceAlpha"
                      operator="in"
                      result="mask"
                    />
                    <feGaussianBlur in="mask" stdDeviation="6" result="glow" />
                    <feMerge>
                      <feMergeNode in="glow" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <radialGradient
                    id="paint0_radial_623_452"
                    cx="0"
                    cy="0"
                    r="1"
                    gradientTransform="matrix(-9.4931 -85.8397 -65.6925 12.4045 299.738 130.814)"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0.0334263" stopColor="#FFC66A" />
                    <stop offset="1" stopColor="#FF9D00" />
                  </radialGradient>
                  <radialGradient
                    id="paint1_radial_623_452"
                    cx="0"
                    cy="0"
                    r="1"
                    gradientTransform="matrix(-78.5219 90.9526 119.432 59.7975 81.3095 57.7875)"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#A8BDF4" />
                    <stop offset="1" stopColor="#6288E7" />
                  </radialGradient>
                  <radialGradient
                    id="paint2_radial_623_452"
                    cx="0"
                    cy="0"
                    r="1"
                    gradientUnits="userSpaceOnUse"
                    gradientTransform="translate(82.5445 257.247) rotate(-90) scale(106.858 81.5574)"
                  >
                    <stop stopColor="#466FD6" />
                    <stop offset="1" stopColor="#4D6AAE" />
                  </radialGradient>
                  <radialGradient
                    id="paint3_radial_623_452"
                    cx="0"
                    cy="0"
                    r="1"
                    gradientTransform="matrix(-78.2902 91.0977 119.08 59.8929 229.332 260.81)"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#A8BDF4" />
                    <stop offset="1" stopColor="#6288E7" />
                  </radialGradient>
                </defs>
                {/* Labels for each segment */}
                <g
                  fontFamily="inherit"
                  fontWeight={700}
                  fontSize={20}
                  fill="#fff"
                >
                  {/* Learn */}
                  <text
                    x={120}
                    y={140}
                    textAnchor="middle"
                    transform="rotate(-40 20 150)"
                    style={{ cursor: "pointer" }}
                    onClick={() => setCurrentPhase("Learn")}
                  >
                    Learn
                  </text>
                  {/* Design */}
                  <text
                    x={280}
                    y={110}
                    textAnchor="middle"
                    transform="rotate(50 300 120)"
                    style={{ cursor: "pointer" }}
                    onClick={() => setCurrentPhase("Design")}
                  >
                    Design
                  </text>
                  {/* Build */}
                  <text
                    x={255}
                    y={310}
                    textAnchor="middle"
                    transform="rotate(-40 255 275)"
                    style={{ cursor: "pointer" }}
                    onClick={() => setCurrentPhase("Build")}
                  >
                    Build
                  </text>
                  {/* Test */}
                  <text
                    x={105}
                    y={310}
                    textAnchor="middle"
                    transform="rotate(40 105 280)"
                    style={{ cursor: "pointer" }}
                    onClick={() => setCurrentPhase("Test")}
                  >
                    Test
                  </text>
                </g>
              </svg>
            </div>
            <div className="dbtl-content-box">
              {/* Cycle Navigation (Chevron + Centered Title) */}
              <nav className="cycle-navigation" aria-label="Cycle navigation">
                <button
                  className="cycle-chevron"
                  onClick={() => setCycleIdx((idx) => Math.max(0, idx - 1))}
                  disabled={cycleIdx === 0}
                  aria-label="Previous cycle"
                  type="button"
                >
                  &#8592;
                </button>
                <div className="cycle-nav-title">{cycleTitle}</div>
                <button
                  className="cycle-chevron"
                  onClick={() =>
                    setCycleIdx((idx) =>
                      Math.min(selectedCategory.cycles.length - 1, idx + 1)
                    )
                  }
                  disabled={cycleIdx === selectedCategory.cycles.length - 1}
                  aria-label="Next cycle"
                  type="button"
                >
                  &#8594;
                </button>
              </nav>
              <div className="cycle-info">
                {/* <h3>
                  {currentCycle.name}: {selectedCategory.title}
                </h3> */}
                <div className="dbtl-phase-tabs">
                  {(["Learn", "Design", "Build", "Test"] as DBTLPhase[]).map(
                    (phase) => (
                      <button
                        key={phase}
                        className={`dbtl-phase-tab${currentPhase === phase ? " active" : ""}`}
                        onClick={() => setCurrentPhase(phase)}
                        type="button"
                      >
                        {phase}
                      </button>
                    )
                  )}
                </div>
                <div className="dbtl-phase-content">
                  {currentCycle.dbtl[currentPhase]}
                </div>
                {/* Cycle navigation bar INSIDE the content box (original position) */}
              </div>
            </div>
          </div>
          {/*  Cycle Navbar below the DBTL content box */}
          <nav className="cycle-navbar" aria-label="All cycles">
            {selectedCategory.cycles.map((cycle, idx) => {
              const label = (() => {
                const raw = (cycle?.name || "").trim();
                const onlyNumbered = /^cycle\s*\d+$/i.test(raw);
                const cleaned = raw.replace(/^cycle\s*\d+\s*:*/i, "").trim();
                if (onlyNumbered || !cleaned) return `Cycle ${idx + 1}`;
                return `Cycle ${idx + 1}: ${cleaned}`;
              })();
              return (
                <button
                  key={`${cycle.name}-${idx}`}
                  className={`cycle-badge${cycleIdx === idx ? " active" : ""}`}
                  onClick={() => setCycleIdx(idx)}
                  aria-current={cycleIdx === idx ? "true" : undefined}
                  type="button"
                >
                  {label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
