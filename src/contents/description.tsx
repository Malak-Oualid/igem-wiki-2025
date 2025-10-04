import { DescriptionBox } from "../components/DescriptionBox";
import { DropdownSection } from "../components/DropdownSection";
import { ImpactScrollImages } from "../components/ImpactScrollImages";
import { PageNavigation } from "../components/PageNavigation";

export function Description() {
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
      title: "Our system",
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
    {
      id: "heading4-section",
      title: "References",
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
      color: "#31373F",
      fontFamily: "Onest",
      fontSize: "1.75rem",
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "normal",
    },
    highlight: {
      backgroundColor: "#31373F",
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
            <p>d</p>
          </DescriptionBox>

          {/* Heading Section */}
          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Introduction</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
           Evolution is biology’s best engineer. Selective pressures in nature drive adaptation in living organisms, giving rise to unique features that allow life to prosper in new habitats. One of nature’s greatest feats is multicellularity—joining together single cells into a whole that is greater than the sum of its parts. The existence of multicellular systems enables complex phenomena, such as pattern formation and division of labour, and culminates in the emergence of higher-order life.
 </p><p style={styles.paragraph}>
The basis of multicellularity is cell-cell adhesion, dictating the organization of larger structures: tissues, organs, and multicellular organisms. A few in the field of synthetic biology (SynBio) have recognized the power of natural adhesion, and have developed synthetic adhesion systems to mimic its properties. Engineering adhesion creates possibilities for SynBio to flourish in novel niches—anything as simple as bringing two cells together and as complex as controlling the architecture of entire organisms.
</p><p style={styles.paragraph}>
Existing adhesion systems employ various inter-cell bond formation strategies, each with its own set of strengths and weaknesses. A popular method of synthetic adhesion utilizes nanobody-antigen binding [1]. While highly specific and interchangeable, this method suffers from relatively low bond strength and vulnerability to environmental disruption, which limits its use in diverse applications where resilient adhesion is required.

          </p>
          <img
            src="https://static.igem.wiki/teams/5556/project/description/desc-intro.webp"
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
            Figure 1: Picture of Aggregate of Choice, Bullseye from [1]
An “aggregate”, or assembly of many microorganisms through synthetic adhesion that creates large blobs. **THISIMAGEISAPLACEHOLDER**

          </div>
<p style={styles.paragraph}>
           Alternatively, covalent adhesion through click chemistry-based bonding can be implemented with non-canonical amino acids (ncAAs) 
           using genetic code expansion (GCE) [2]. While these bonds are significantly stronger than nanobody-antigen interactions, GCE cannot
            be implemented in a wide roster of organisms (cit). This inflexibility limits modular implementation across organisms.
             Additionally, while the adhesion strength conferred by ncAA systems is desirable, this binding is irreversible, leaving
            little control over systems requiring flexibility.
</p>
 <img
            src="https://static.igem.wiki/teams/5556/project/description/desc-intro.webp"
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
            Figure 2: Side-By-Side of Nanobody-Antigen Binding and ncAA Binding. (Media Should Make)
A diagram of two notable systems for synthetic cell-cell adhesion and their respective differences. **THIS IS THE RIGHT IMAGE**
</div>

<p style={styles.paragraph}>
  These tools for cell-cell adhesion have enabled new possibilities in multicellular engineering in limited environments.
 They have begun to approach the prowess of natural adhesion, but a critical gap remains.
            </p>
            <p style={styles.paragraph}>
  What if you wanted to create a complex, layered system to clean up the environment with hardy microbes? You might need multiple species collaborating to uptake pollutants or provide nutrition, with resilient bonds to keep the system together in turbulent water. 
            </p>
          <p style={styles.paragraph}>
  Or what if you dreamed up a live therapeutic that combines the strengths of different microbes to treat a disease, while being adjustable on command? You’d need a tailor-made administrative method to account for every patient.
            </p>
<p style={styles.paragraph}>
  There is a need for a synthetic adhesion system that balances fortitude and control. That’s why McGill iGEM endeavored to deliver a solution: Cohera.
            </p>
      

          {/* Heading 2 Section */}
          <div id="heading2-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Our System</h2>
            <p style={styles.paragraph}>
              Cohera fills the gap in existing synthetic cell-cell adhesion
              methods as a modular, standard toolkit usable in a diverse roster
              of organisms, eliminating the trade-off between bond strength and
              tunable control. Specifically, Cohera aims to: Create inter-cell
              bonds that are mechanically resilient; Control the formation and
              dissociation of bonds between organisms; Expand the range of
              inter-organismal interactions. To achieve our goals, we engineered
              a set of complementary fusion proteins for expression in each
              organism.
            </p>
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
            src="https://static.igem.wiki/teams/5556/project/description/desc-intro.webp"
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
            src="https://static.igem.wiki/teams/5556/project/description/desc-intro.webp"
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
          <DropdownSection
            title="Small Scale Visual: Animation of SpyTag and Spy Catcher clicking on left half, TEV Protease like a shark mouth on right half. Paragraph below wrapped into animation, describing visual. (Media should make)
"
          >
            <div id="heading2-subheading-section">
              <p>
                SpyTag and SpyCatcher are a pair of highly specific adhesion
                partners engineered from the S. pyogenes fibronectin-binding
                protein FbaB by the Howarth Lab at Cambridge University (cit).
                This peptide-protein pair is capable of rapidly forming an
                isopeptide bond with each other and, when combined with other
                protein domains, can form the basis of complex protein
                assemblies. The Tobacco Etch Virus (TEV) protease is a
                sequence-specific cysteine protease. Its efficiency and high
                specificity to its cleavage site (ENLYFQ/S) makes it a popular
                choice for researchers to controllably remove affinity tags from
                or cleave fusion proteins [citation needed].
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection
            title="Visual: 2 columns, animation on one side text on the other. Membrane proteins “pop” out of the E. coli as you scroll, pop back in while scrolling up. Same for SC. In EC the anchor domain is barrel-like, in SC it is like a long disordered string. As you continue to scroll, SC comes down from top and EC comes from top, connecting on right side. (Media should make)
"
          >
            <div id="heading2-subheading2-section">
              <p>
                SpyTag, SpyCatcher, and the TEV protease are presented on the
                membrane of selected microbes through surface display methods.
                In E. coli, these proteins are fused to a truncated EhaA
                autotransporter, which is derived from the enterohemorrhagic E.
                coli strain O157:H7. In S. cerevisiae, they are displayed via
                the synthetic 649-stalk and attached to the yeast cell wall by
                the GPI anchor [citation needed].
              </p>
            </div>
          </DropdownSection>
          {/* Heading 2 - Subheading 3 using DropdownSection */}
          <DropdownSection title="Visual: Cells stay in place and shake! (Media should make)">
            <div id="heading2-subheading-section">
              <p>
                A TEV protease cleavage site is then engineered into the linker
                sequences of the membrane-bound adhesion proteins, allowing for
                the controllable separation of cells following the inducible
                expression of the protease.
              </p>
            </div>
          </DropdownSection>
          {/* Heading 2 - Subheading 4 using DropdownSection */}
          <DropdownSection title="Visual: Animation TEV “biting” and separation. At final scroll, cells fly off to the side. (Media Should Make)">
            <div id="heading2-subheading-section">
              <p>
                See our [Design page] for more details regarding engineering
                choices.
              </p>
            </div>
          </DropdownSection>
          {/* Heading 2 - Subheading 4 using DropdownSection */}
          <DropdownSection title="THE BIG PICTURE(S): Whether SEM or Confocal, pictures in a series: Together, Separated. Reversible Rxn arrows! (Wet lab makes)">
            <div id="heading2-subheading-section">
              <p>
                We confirmed the proper functioning of our system through
                microscopy-based validation experiments. Confocal microscopy
                following the induction of SpyTag, SpyCatcher, and/or the TEV
                protease in E. coli and S. cerevisiae was used to visualize
                aggregation formation and dissociation respectively between the
                two species. See our [Proof of Concept page] for more details
                regarding experimental validation.
              </p>
            </div>
          </DropdownSection>

          {/* Heading Section */}
          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Impact</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            iGEM’s Foundational Advance Village fosters iGEMers who, rather than
            narrowing in on how SynBio can solve a specific real-world problem,
            seek to further long-term progress. Foundational Advance teams
            develop a core upgrade to the essential toolkit of synthetic
            biologists that drives change across many different areas of human
            endeavor. With Cohera, we have turned one of the basic tricks used
            by nature—cell-cell adhesion—into a tunable parameter to be
            engineered with precision and ease. Our work opens doors for new,
            creative solutions to emerge, addressing problems across all iGEM
            Villages. We see endless potential in Cohera. To showcase its
            versatility, our team crafted roadmaps detailing how our project
            could solve three distinct and pressing challenges. By selecting
            case studies that span issues in human health, environment, and
            manufacturing, we hope to inspire synthetic biologists tackling
            problems of many different natures to think about how our system
            could create unexpected connections in their own work. In
            healthcare, our tool could make yeast-based Live Microbial Therapies
            (LMTs) for the treatment of Colorectal Cancer (CRC) a reality. CRC
            claims nearly one million lives every year, and current therapeutic
            modalities are only mildly effective while being highly invasive and
            prohibitively costly (cit). LMTs are alternatives to current
            treatment options based on the use of microbes with natural or
            engineered therapeutic properties to treat the disease (cit).
            Current versions of these therapies have shown promising results in
            mice models, but suffer from short gastrointestinal transit times
            that greatly limit their efficacy (cit). By using Cohera to tether
            the therapeutic yeast to a gut microbe with a strong gut-colonizing
            capacity, we can mitigate the retention challenge currently faced by
            LMTs and thus elevate CRC treatment to start saving lives.
          </p>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection
            title="Figure #: Biorender or Other Relevant Pic of LMT in the gut microbiome (media should make)
"
          >
            <div id="subheading-1-section">
              <p>
                In the environmental field, Cohera has the potential to amplify
                symbiotic relationships used in wastewater treatment to
                never-before-seen efficiencies. Micro-algal Bacterial Granular
                Sludge (MBGS) is a technology that uses multicellular structures
                composed of microalgae and bacteria to purify water. In these
                structures, a layer of microalgae surrounds a core of bacteria,
                forming spherical biofilms. The different species trade oxygen
                and carbon dioxide while metabolizing organic pollutants in
                wastewater, thereby acting as a self-sustaining treatment system
                (cit). The catch: existing technology is limited by lengthy
                assembly times, often exceeding a month in duration, as well as
                a high risk of structural disruption from environmental
                stressors (cit). With Cohera, these symbiotic granules can be
                assembled in a fraction of the time and sustain significant
                environmental stress without dissociation. Granule size can also
                be modulated via selective bond cleavage, thus enabling the
                consistent maintenance of optimal geometry for efficient
                purification. By optimizing MBGS wastewater treatment, Cohera
                paves the way for greater bio-based environmental remediation.
                Finally, in manufacturing, we propose a revolution in the way we
                currently produce natural rubber. This material is an
                indispensable element of essentially all human activities—for
                instance, it is used to make airplane tires, medical gloves, and
                machinery. It is currently made by processing latex harvested
                from the rubber tree, Hevea brasiliensis. The industry
                surrounding this process is deeply exploitative of workers in
                local communities in Southeast Asia, where over X% of all
                natural rubber is produced. In addition, the drastic
                deforestation and establishment of large rubber tree
                monocultures involved in rubber cultivation are profoundly
                disruptive to the local landscape and have dire environmental
                consequences. With Cohera, we envision the creation of
                multicellular biofactories, where cells with distinct
                specializations are linked together in a joint effort to
                synthesize a product of interest. In this case, we plan to
                engineer E. coli to drive the generation of a large amount of
                Isopentenyl Pyrophosphate (IPP), the key monomer comprising
                natural rubber. The E. coli will be physically linked to a
                strain of S. cerevisiae capable of rapidly stringing together
                IPP molecules into the desired final product of natural rubber,
                thereby overcoming current biosynthesis challenges. To learn
                more about the challenges we have selected as case studies and
                how exactly Cohera can solve them, please consult our
                Applications page. — More citations needed
              </p>
            </div>
          </DropdownSection>

          {/* Heading Section */}
          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              References (To Be Formatted Coherently at Finish)
            </h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            (intro) [1] Glass and Riedel-Kruse [2] Song et. al (Our system)
            (impact)
          </p>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection
            title="
Figure 1: Picture of Aggregate of Choice, Bullseye from [1]
An “aggregate,” or assembly of many microorganisms through synthetic adhesion that creates large blobs.
"
          >
            <div id="subheading-1-section">
              <p>jj</p>
            </div>
          </DropdownSection>

          {/* Subheading 2 using DropdownSection */}
          <DropdownSection
            title="Figure 2: Side-By-Side of Nanobody-Antigen Binding and ncAA Binding. (Media Should Make)
A diagram of two notable systems for synthetic cell-cell adhesion and their respective differences.
"
          >
            <div id="subheading-2-section">
              <p>jj</p>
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
                  "https://static.igem.wiki/teams/5556/project/description/desc-impact-1.webp",
                  "https://static.igem.wiki/teams/5556/project/description/desc-impact-2.webp",
                  "https://static.igem.wiki/teams/5556/project/description/desc-impact-3.webp",
                  "https://static.igem.wiki/teams/5556/project/description/desc-impact-4.webp",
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
