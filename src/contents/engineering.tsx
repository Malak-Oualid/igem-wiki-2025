import { useState } from "react";
import EngineeringHero from "../components/EngineeringHero";

export function Engineering() {
  // Define categories and their cycles
  const categories = [
    {
      id: 1,
      title: "Cloning",
      description:
        "The full implementation of Cohera required a plethora of proteins to be expressed in our microbial chassis at different times. Each of these proteins required its own vector, which meant we had a significant amount of cloning work to do over the summer. This work culminated in the successful construction of 9 plasmids, with many lessons learnt along the way that would allow us to now reclone the same number of constructs in a fraction of the time. This series of DBTL cycles highlights the main cloning challenges we faced and the solutions that we designed to overcome them.",
      cycles: [
        {
          name: "Iteration 1: DNA Yield Troubleshooting",
          dbtl: {
            Design:
              "The cloning method we selected for our project was classic restriction-ligation cloning. This workflow contains several steps during which DNA is purified to remove contaminants, the main ones being purification of PCR products, agarose gel extraction, and bacterial miniprep. We struggled with obtaining satisfactory yields of pure DNA from each of these steps at different times throughout the first months of summer, which forced us to develop strategies to ensure greater consistency in our yields.",
            Build:
              "PCR was conducted using Q5 polymerase from NEB. PCR products, gel extraction products, and miniprep products were all purified via spin-column based purification, using columns from BioBasic.",
            Test: "We evaluated the concentration and quality of the DNA we obtained from the different steps of our cloning workflow in two ways: via Nanodrop quantification, and by running our products in an agarose gel and comparing the brightness of our bands with those in a ladder with defined masses of DNA at various lengths.",
            Learn: `A key lesson that improved our yields across all workflows was to pool the products of several reactions if we foresee that the yields from any individual reaction will be poor. For instance, in the case of agarose gel extraction, it was very difficult for us to obtain highly concentrated and pure DNA post-purification. We resolved this issue by running DNA samples in duplicate or triplicate in agarose gels, and pooling the gel extracts into a single spin column, thereby amplifying our yields.
Specifically regarding gel extraction, we learnt that this process could be avoided entirely in special cases in which the DNA fragments which we wish to remove from our sample are small, such as when cutting off the very ends of a PCR amplicon using restriction enzymes. In such cases, simple spin-column based purification is enough, as small fragments are not retained. This allowed us to avoid the significant bottleneck imposed by poor gel extraction yields.
On the PCR front, we learnt that it is often favorable to drop annealing temperature and increase extension time when amplifying off of a pure template, as the risk of unspecific product formation is low. This allowed us to significantly improve our yields across amplicons.
Finally, a key learning for minipreps was that the size of the culture grown overnight should be scaled to the size of the container the culture is being grown in: the volume of the culture should not exceed a quarter of the volume of the container. We already applied this principle when working with recombinant protein expression, but it took us some time to realize that we should also be doing this for minipreps. This served to make our yields more consistent and larger.`,
          },
        },
        {
          name: "Iteration 2: DH5a <i>E. coli</i> Competency",
          dbtl: {
            Design:
              "A key step of any cloning workflow is transformation of the cloning products into <i>E. coli</i>. Due to the large number of constructs we were planning on assembling, we could not afford to purchase competent cells from a vendor such as NEB for all of our reactions, and therefore looked into ways to make our own competent cells from scratch. Of all the methods that were available to us, two stood out: CaCl2-based competization, and a method used by a graduate student in one of our PI’s labs which made use of the CCMB80 buffer.",
            Build:
              "We made batches of competent <i>E. coli</i> DH5a using both methods at different points throughout the early summer and flash-froze them in a dry ice-ethanol bath for long term storage.",
            Test: `The competency of different competent cell batches was tested by transforming them with a set amount of a standard purified plasmid backbone, plating the cells, and comparing colony counts. Some representative results are presented below.
[ test transfo of CaCl2 cells (mid), test transfo of ccmb80 cells (good) ] // cant find plates, if we find add, if not just delete.
`,
            Learn:
              "The cells competized by the CCMB80 method were clearly superior to the other method we tested, so these cells were used for the remainder of our cloning work throughout the summer.",
          },
        },
        {
          name: "Iteration 3: Positive Colony Screening",
          dbtl: {
            Design:
              "All cloning workflows end with screening of colonies following transformation to identify successfully built constructs. Our method of choice for this task was colony PCR. For this purpose, we initially made use of the same insert-specific primers as we used for amplification of our inserts for regular PCR. However, we also decided to experiment with using backbone-specific sequencing primers.",
            Build:
              "Colony PCR for all of our transformations was performed using Taq polymerase master mix from FroggaBio. ",
            Test: (
              <>
                <p>
                  Colony PCR products were run on agarose gels for analysis of
                  the length of the amplicons. In some cases, we elected to try
                  colony PCR using both insert-specific and backbone-specific
                  primers to compare results. An example of such a procedure on
                  our pESC-W-SpyCatcher-649 construct is shown below.
                </p>
                <figure className="dbtl-media">
                  {/* NOTE: Replace the src below with your actual asset path (e.g., put a file in /public and reference it as /images/..., or import a file and use that variable) */}
                  <img
                    src="/images/engineering/cloning/iteration-3-placeholder.png"
                    alt="Positive colony screening (placeholder) — replace later"
                    style={{
                      width: "100%",
                      height: "auto",
                      borderRadius: 8,
                      border: "1px dashed #ccd3e0",
                      background: "#f7f9ff",
                      padding: 8,
                    }}
                  />
                  <figcaption
                    style={{
                      textAlign: "center",
                      color: "#5a6b8a",
                      fontSize: 14,
                      marginTop: 8,
                    }}
                  >
                    Figure ZZ: Colony PCR of <i>E. coli</i> BL21 transformed
                    with a pESC-W-SpyCatcher-649 ligation. Run using
                    insert-specific primers (left) and backbone-specific primers
                    (right).
                  </figcaption>
                </figure>
              </>
            ),
            Learn:
              "Since backbone-specific primers generate a PCR product no matter whether cloning was successful or unsuccessful, they gave us more confidence in the results of the screening than insert-specific primers. This is because with the latter, if there was no amplification in a specific reaction, we were unsure if it was an indicator of unsuccessful cloning or if the reaction had failed. In addition, in a few cases, backbone-specific primers revealed successful transformants where insert-specific primers failed. For these reasons, we switched to using backbone-specific primers for screening when possible.",
          },
        },
        {
          name: "Iteration 4: Construction of Core Cohera Plasmids",
          dbtl: {
            Design:
              "The cloning troubleshooting described in previous iterations was completed throughout the time during which we were assembling the core constructs required for Cohera to function: pET-28-SpyTag-EhaA, pET-28-SpyCatcher-EhaA, pTwist-Tet-mRuby-TEV-EhaA, pESC-W-SpyCatcher-649, and pESC-L-GFP. Consequently, the construction of these plasmids is described together in this final iteration of our cloning cycles. ",
            Build:
              "As described in previous iterations, we used the restriction-ligation method of cloning. Inserts were ordered from IDT as gBlock fragments and were amplified by PCR. Backbones were transformed into <i>E. coli</i> DH5a. Cultures of the <i>E. coli</i> were then grown and our plasmid was miniprepped. PCR and miniprep products were purified via spin column-based purification. Both inserts and backbones were then digested with the appropriate restriction enzymes and purified once more before ligation. Ligation reactions were transformed into <i>E. coli</i> DH5a and plated onto selective LB-agar plates.",
            Test: `Colonies that grew on selective plates were screened via colony PCR, with backbone specific primers. Any colonies which showed amplification at the correct size by this test then had plasmid miniprepped out, and a diagnostic digest was run as a secondary validation test. If this too showed a plasmid at the right size, plasmids were sent for whole-plasmid sequencing.
Following this methodology, we eventually got successful results for all of our basic constructs.
`,
            Learn:
              "Once the constructs encoding the core proteins of the Cohera system were correctly assembled, we were ready to proceed to validating our system itself.",
          },
        },
      ],
    },
    {
      id: 2,
      title: "Protein Purification",
      description:
        "To independently verify the bond formation and cleavage of the Cohera system, intermediate assays were conducted with two proteins outside of the core components of Cohera – SpyTag-GFP and GFP-RFP. We aimed to discover the optimal conditions for the extraction and purification of these two proteins in order to reliably maximize the amount and purity of our protein samples. Our troubleshooting process for finding these optimal conditions was documented in the following DBTL cycles.",
      cycles: [
        {
          name: "Iteration 1: Protein Expression Trials for SpyTag-GFP",
          dbtl: {
            Design:
              "As the SpyTag-GFP plasmid was the first construct between SpyTag-GFP and GFP-RFP to be successfully cloned, small-scale protein expression tests were first conducted for SpyTag-GFP expression. For these expression tests, growth conditions varied by three different factors – incubator temperature, concentration of the inducer molecule IPTG, and time after induction before samples were pelleted – to find the combination of factors which best promoted protein expression of SpyTag-GFP. ",
            Build:
              "Initially, SpyTag-GFP in BL21 liquid cultures were grown in twelve different conditions, with three different incubator temperatures (16°C, 25°C, 37°C) and with four different concentrations of IPTG at induction (0mM, 0.1mM, 0.5mM, 1.0mM). Cells from each culture were taken and pelleted at four different time points after induction (0 hours after induction, 1 hour after induction, 2 hours after induction, one day after induction) for a total of 48 conditions. Pelleted cells were subsequently lysed using freeze-thaw lysis in a dry-ice ethanol bath and ran through an SDS-PAGE.",
            Test: (
              <>
                <p>
                  The resulting SDS-PAGE gels were examined to determine at
                  which growth conditions the bands corresponding to SpyTag-GFP
                  (~30kDa) appeared most concentrated. However, our initial gels
                  were inconclusive due to band faintness and lack of strong
                  contrast.
                </p>
                <figure className="dbtl-media">
                  {/* NOTE: Replace the src below with your actual asset path (e.g., put a file in /public and reference it as /images/..., or import a file and use that variable) */}
                  <img
                    src="/images/engineering/cloning/iteration-3-placeholder.png"
                    alt="Positive colony screening (placeholder) — replace later"
                    style={{
                      width: "100%",
                      height: "auto",
                      borderRadius: 8,
                      border: "1px dashed #ccd3e0",
                      background: "#f7f9ff",
                      padding: 8,
                    }}
                  />
                  <figcaption
                    style={{
                      textAlign: "center",
                      color: "#5a6b8a",
                      fontSize: 14,
                      marginTop: 8,
                    }}
                  >
                    Figure X. Inconclusive protein expression Coomassie assay
                    for SpyTag-GFP. Cell lysates of SpyTag-GFP in BL21 grown at
                    37°C, induced with 0mM or induced with 0.5mM IPTF, and
                    pelleted at 0 hours, 1 hour, 2 hours, or one day after
                    induction were loaded onto the SDS-PAGE. Bands possibly
                    corresponding to SpyTag-GFP are visible in the samples
                    induced with 0.5mM IPTG and pelleted after 1 hour, 2 hours,
                    and one day after induction, but are too faint to determine
                    with confidence.
                  </figcaption>
                </figure>
              </>
            ),
            Learn:
              "The poor quality of our gels led us to reexamine the methods we used to stain our gels. Through further research, we discovered that we may obtain better SDS-PAGE gels by staining using Coomassie brilliant blue R-250 instead of Coomassie brilliant blue G-250 dye and prepare more informative samples by using different lysis and fractionation methods.",
          },
        },
        {
          name: "Iteration 2: SDS-PAGE Staining Method Tests",
          dbtl: {
            Design:
              "Next, we aimed to observe whether the Coomassie brilliant blue R-250 dye improved staining of protein compared to Coomassie brilliant blue G-250. In addition, we also tested if destaining with water or Coomassie destaining solution would improve the appearance of our gels.",
            Build:
              "Varying concentrations of BSA were loaded into four different SDS-PAGE gels, which were either stained with 100mL G-250 or R-250 and destained overnight with either 100mL of destain solution or 200mL of water. ",
            Test: "Gels stained with R-250 were found to have improved band resolution and contrast relative to gels stained with G-250, which had high background noise from retention of dye in the gel. In addition, gels destained with 100mL destain solution had reduced background noise compared to gels destained with 200mL water. ",
            Learn:
              "Continuing from these tests, SDS-PAGE gels were stained in 100mL R-250 Coomassie blue and destained in 100mL destain solution.",
          },
        },
        {
          name: "Iteration 3: Cell Lysis Tests",
          dbtl: {
            Design:
              "In subsequent protein expression trials, pelleted cells were lysed using freeze-thaw lysis in liquid nitrogen instead of a dry ice ethanol bath, and samples were fractionated into whole cell and soluble fractions. In addition, for increased time efficiency, samples were only collected at 0 hours and one day after induction.",
            Build:
              "A total of 48 SpyTag-GFP in BL21 protein samples were collected, having been grown at three different temperatures (16°C, 25°C, 37°C), induced at four different IPTG concentrations (0mM, 0.1mM, 0.5mM, 1.0mM), collected at two different times points (0 hours after induction, one day after induction), and separated into either whole cell or soluble fractions. Cells were lysed by freeze-thaw lysis in liquid nitrogen or in a dry ice-ethanol bath and ran in an SDS-PAGE. ",
            Test: (
              <>
                <p>
                  For each SDS-PAGE gel, the bands in the expected size range of
                  SpyTag-GFP were examined to find concentrated bands not
                  present in control samples. Separating samples into whole cell
                  and soluble fractions validated that SpyTag-GFP was soluble
                  and able to be purified by nickel bead chromatography.{" "}
                </p>
                <figure className="dbtl-media">
                  {/* NOTE: Replace the src below with your actual asset path (e.g., put a file in /public and reference it as /images/..., or import a file and use that variable) */}
                  <img
                    src="/images/engineering/cloning/iteration-3-placeholder.png"
                    alt="(placeholder) — replace later"
                    style={{
                      width: "100%",
                      height: "auto",
                      borderRadius: 8,
                      border: "1px dashed #ccd3e0",
                      background: "#f7f9ff",
                      padding: 8,
                    }}
                  />
                  <figcaption
                    style={{
                      textAlign: "center",
                      color: "#5a6b8a",
                      fontSize: 14,
                      marginTop: 8,
                    }}
                  >
                    Figure X. Protein expression Coomassie assay of SpyTag-GFP.
                    SpyTag-GFP in BL21 grown at 37°C induced with 0mM, 0.1mM, or
                    0.5mM IPTG, collected and lysed at 0 hours or one day after
                    induction, and separated into whole cell and soluble
                    fractions were loaded onto this SDS-PAGE gel. At the
                    expected size of SpyTag-GFP, a concentrated band of protein
                    was present in our induced overnight samples that was not
                    present in the control 0 hour or 0mM iPTG samples,
                    indicating successful protein expression.
                  </figcaption>
                </figure>
              </>
            ),
            Learn:
              "Based on our results, we determined that lysing cells using liquid nitrogen instead of a dry ice ethanol bath was more efficient for future protein expression trials with GFP-RFP, and fractionating lysates into soluble and whole cell fractions gave us useful information about the solubility of our protein. ",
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
    return `${cleaned}`;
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

        {/* Dynamic Category Header with lines */}
        <div className="category-header-with-lines">
          <div
            className={`category-header-line${selectedCategory ? " active" : ""}`}
          />
          <div className="category-header-content">
            <h2 className="category-header-title">{selectedCategory.title}</h2>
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
                  {(["Design", "Build", "Test", "Learn"] as DBTLPhase[]).map(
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
                  {typeof currentCycle.dbtl[currentPhase] === "string"
                    ? currentCycle.dbtl[currentPhase]
                        .trim()
                        .split(/\n\s*\n/)
                        .map((para: string) => (
                          <p key={para.slice(0, 24)}>{para}</p>
                        ))
                    : currentCycle.dbtl[currentPhase]}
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
                return `${cleaned}`;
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
