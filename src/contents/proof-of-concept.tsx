// ProofOfConcept.tsx / ProofOfConcept.jsx
// "use client"; // si tu es en app router et utilises des hooks côté client
import { DescriptionBox } from "../components/DescriptionBox";
import { DropdownSection, PageNavigation } from "../components";
// import { ImpactScrollImages } from "../components/ImpactScrollImages"; // décommente si tu l’utilises

function ProofOfConcept() {
  // Navigation latérale
  const navigationHeadings = [
    { id: "heading2-section", title: "Bond Formation",   subHeadings: [] },
    { id: "heading3-section", title: "Bond Cleavage",          subHeadings: [] },
    { id: "heading4-section", title: "Inter-Organismal Adhesion",    subHeadings: [] },
    { id: "heading5-section", title: "Discussion",                   subHeadings: [] },
  ];

  // Styles identiques au template
  const styles = {
    headingContainer: { marginTop: "40px", marginBottom: "30px" },
    heading: { color: "#121212", margin: 0, fontSize: "5rem", fontWeight: "bold" },
    separator: { backgroundColor: "#374D82", height: "4px", width: "100%", marginBottom: "30px" },
    paragraph: {
      color: "#31373F",
      fontFamily: "Onest",
      fontSize: "1.75rem",
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "normal",
    },
    caption: { fontSize: "1.6rem" },
  };

  // Helpers
  const Separator = () => <div style={styles.separator} />;
  const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => (
    <div id={id} style={styles.headingContainer}>
      <h2 style={styles.heading}>{children}</h2>
    </div>
  );

  return (
    <>
          <DescriptionBox>
            <p>
            McGill iGEM 2025 designed Cohera to create system-based cell-cell adhesion that is strong, flexible, and adaptable across domains of life.
            <br></br><br></br>
            See our <a href="https://2025.igem.wiki/mcgill/design" className="custom-link">Design page</a>, <a href="https://2025.igem.wiki/mcgill/engineering" className="custom-link">Engineering page</a>, and <a href="https://2025.igem.wiki/mcgill/results" className="custom-link">Results page</a> for 
            more details on how we were able to achieve our proof of concept.              
            </p>
          </DescriptionBox>

          {/* Subheading 1 using DropdownSection */}

          <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />
        {/* Main Content */}
        
        <div className="col-lg-9">

           {/* Bond Cleavage */}
          <H2 id="heading2-section">Bond Formation</H2>
          <Separator />

          <p style={styles.paragraph}>
            The first objective that Cohera set out to accomplish is the formation of resilient cell-cell networks.
            For our proof of concept, we cloned membrane protein fusions of SpyTag (SpyTag-EhaA) and SpyCatcher
            (SpyCatcher-EhaA) under the control of an IPTG-inducible promoter into <i>E. coli</i> to endow it with the
            ability to form bonds. In <i>S. cerevisiae</i> we cloned SpyTag and SpyCatcher into Aga2p fusions to leverage
            the Aga1-Aga2 yeast surface display system.
          </p>
          <p style={styles.paragraph}>
            Samples of SpyTag-EhaA in BL21 and SpyCatcher-EhaA in BL21 were induced with 0 mM, 0.1 mM, and 1.0 mM of
            IPTG, and subsequently imaged via fluorescence microscopy. Uninduced <i>E. coli</i> samples (0 mM IPTG)
            demonstrated no aggregation as expected. Samples induced with 0.1 mM and 1.0 mM IPTG demonstrated an increase
            in aggregate size as IPTG concentration for induction increased, suggesting the modulation of IPTG
            concentration as a method for control of aggregation size (Figure 1).
          </p>


          <DropdownSection title="Figure 1">
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              margin: "1.5em 0",
            }}
          >
            <img
              src="https://static.igem.wiki/teams/5556/results/e-coli-aggregation.webp"
              alt="E. coli aggregation microscopy"
              style={{
                width: "min(40vw, 1048px)",//smaller + responsive,
                height: "auto",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>
          <p style={styles.caption}>
            <b>Figure 1. Composite red fluorescence and bright-field of cleavage assay microscopy image.</b> (a) 10× magnification. Uninduced SpyTag-EhaA in BL21 and SpyCatcher-EhaA in BL21 demonstrates no aggregation of <i>E. coli</i>. (b) 40× magnification. SpyTag-EhaA in BL21 and SpyCatcher-EhaA in BL21 induced with 0.1 mM IPTG demonstrates aggregation of <i>E. coli</i>. (c) 40× magnification. SpyTag-EhaA in BL21 and SpyCatcher-EhaA in BL21 induced with 1.0 mM IPTG demonstrates large aggregations of <i>E. coli</i>.
          </p>
          </DropdownSection>

          <p style={styles.paragraph}>
            Samples of <i>S. cerevisiae</i> EBY100 transformed with either pYD1-SpyCatcher-Aga2 or pYD1-SpyTag-Aga2
            were induced in SC/galactose media and subsequently mixed together. Imaging under confocal microscopy revealed
            successful formation of yeast-only aggregates in our induced samples (Figure 2).
          </p>

           <DropdownSection title="Figure 2">
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              margin: "1.5em 0",
            }}
          >
            <img
              src="https://static.igem.wiki/teams/5556/results/yeast-aga-microscopy.webp"
              alt="Yeast Aga2 SpyTag/SpyCatcher microscopy"
              style={{
                width: "min(40vw, 1048px)",//smaller + responsive,
                height: "auto",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>
          <p style={styles.caption}>
            <b>Figure 2. Bright-field microscopy for SpyTag-Aga2 and SpyCatcher-Aga2 in <i>S. cerevisiae</i>; 100×.</b> (a) Induced SpyTag-Aga2 and SpyCatcher-Aga2 generated sizable aggregates. (b) The uninduced sample demonstrated little aggregation.
          </p>

          </DropdownSection>

          {/* Bond Cleavage */}
          <H2 id="heading3-section">Bond Cleavage</H2>
          <Separator />


          <p style={styles.paragraph}>
            In addition to fortitude, many applications call for flexibility and control. To confer reversibility to our
            system, membrane-bound tobacco etch virus (TEV) protease (TEV-EhaA) was cloned into a pTwist-tet-mRuby2
            backbone where expression was controlled by an anhydrotetracycline (aTc)-induced promoter. The TEV protease
            recognition site was engineered into the linker regions of our surface-displayed adhesion proteins.
          </p>
          <p style={styles.paragraph}>
            SpyTag-EhaA and SpyCatcher-EhaA in BL21 were induced with IPTG and samples were mixed to form aggregates. aTc
            was subsequently added to induce expression of TEV-EhaA and samples were incubated for 1 hour.
          </p>
          <p style={styles.paragraph}>
            Under the fluorescence microscope, samples expressing TEV-EhaA after expression of SpyTag-EhaA and
            SpyCatcher-EhaA demonstrated a lack of cell aggregation similar to the lack of aggregation present in
            uninduced samples. However, samples that were induced to express SpyTag-EhaA and SpyCatcher-EhaA but not
            TEV-EhaA still demonstrated cell aggregation, indicating that the lack of aggregates in our experimental sample
            was due to successful cleavage of the intercellular link when TEV-EhaA was induced (Figure 3).
          </p>


          <DropdownSection title="Figure 3">

            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                margin: "1.5em 0",
              }}
            >
              <img
                src="https://static.igem.wiki/teams/5556/results/gfp-rfp-inducible-tev-microscopy.webp"
                alt="Cleavage assay microscopy"
                style={{
                  width: "min(40vw, 1048px)",//smaller + responsive,
                  height: "auto",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </div>
            <p style={styles.caption}>
              <b>Figure 3. Composite red fluorescence and bright-field microscopy of the cleavage assay between cotransformed SpyCatcher-EhaA and TEV-EhaA BL21 mixed with SpyTag-EhaA BL21; 100×.</b> (a) TEV-EhaA in <i>E. coli</i> induced with 0.1 mM aTc results in no aggregation. (b) Without aTc for TEV-EhaA induction, aggregation is present. (c) When SpyTag-EhaA and SpyCatcher-EhaA were not induced by IPTG, no aggregation is shown.
            </p>

          </DropdownSection>


          <p style={styles.paragraph}>
            After observing that the inter-microbial link formed by SpyTag-EhaA and SpyCatcher-EhaA could be cleaved by
            TEV-EhaA, we wished to validate re-formation of the inter-organismal link after cleavage.
          </p>
          <p style={styles.paragraph}>
            Cultures of SpyTag-EhaA and SpyCatcher-EhaA in BL21 were induced, then mixed together. After incubation for
            bond formation, TEV-EhaA expression in the mixed <i>E. coli</i> samples was induced with aTc. After another
            incubation to allow bonds to be severed, IPTG was added once again to induce SpyTag-EhaA and SpyCatcher-EhaA
            a second time. Samples not re-induced with IPTG after cleavage by TEV-EhaA were imaged as positive control for
            proper bond cleavage.
          </p>
          <p style={styles.paragraph}>
            Using red fluorescence microscopy, <i>E. coli</i>-<i>E. coli</i> aggregates were observed to have reformed in samples
            re-induced with IPTG after cleavage by TEV-EhaA. These aggregates were not present in samples which were not
            induced with IPTG after cleavage by TEV-EhaA, indicating successful re-formation after cleavage (Figure 4).
          </p>

          <DropdownSection title="Figure 4">
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                margin: "1.5em 0",
              }}
            >
              <img
                src="https://static.igem.wiki/teams/5556/results/reformation-microscopy.webp"
                alt="Aggregate reformation microscopy"
                style={{ objectFit: "contain" }}
              />
            </div>
            <p style={styles.caption}>
              <b>Figure 4. Composite red fluorescence and bright-field microscopy of aggregate reformation; 100×.</b> <i>E. coli</i> BL21 were co-transformed with SpyTag-EhaA or SpyCatcher-EhaA (IPTG-inducible) and TEV-EhaA (aTc-inducible). (a) No IPTG → no aggregation. (b) With IPTG → aggregation. (c) With IPTG then aTc (TEV-EhaA) → no aggregation. (d) IPTG → aTc → IPTG → aggregation restored.
            </p>

          </DropdownSection>

          {/* Inter-Organismal Adhesion */}
          <H2 id="heading4-section">Inter-Organismal Adhesion</H2>
          <Separator />

          <p style={styles.paragraph}>
            Samples of <i>S. cerevisiae</i> EBY100 transformed with either pYD1-SpyCatcher-Aga2 or pYD1-SpyTag-Aga2 were
            induced in SC/galactose media and subsequently mixed with samples of <i>E. coli</i> expressing the
            complementary adhesion protein. Confocal microscopy revealed sizable aggregates in induced samples that were
            lacking in the controls (Figure 5).
          </p>

          <DropdownSection title="Figure 5">

          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              margin: "1.5em 0",
            }}
          >
            <img
              src="https://static.igem.wiki/teams/5556/engineering/aga2-yeast-st-bacteria.webp"
              alt="Inter-organismal adhesion microscopy"
              style={{
                width: "min(40vw, 1048px)",//smaller + responsive,
                height: "auto",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>
          <p style={styles.caption}>
            <b>Figure 5. Composite red fluorescence and bright-field microscopy for SpyTag-Aga2 in <i>S. cerevisiae</i> and SpyCatcher-EhaA in <i>E. coli</i>; 100×.</b> (a) Mixed uninduced species show no assembly formation. (b) Induced SpyTag/SpyCatcher creates aggregates in the experimental sample.
          </p>

          </DropdownSection>

          <p style={styles.paragraph}>
            We conducted a Welch’s two-sample <i>t</i>-test on the captured images to quantitatively analyze this result.
            This test confirmed that the size of aggregates in our experimental sample was significantly larger than in
            our controls (p &lt; 0.005).
          </p>

          {/* Discussion */}
          <H2 id="heading5-section">Discussion: Beyond Proof of Concept</H2>
          <Separator />


          <p style={styles.paragraph}>
            Through our experimentation, we have shown that Cohera is capable of creating strong, inter-species systems
            where adhesion can be controlled and tuned at will. Just like the cells it adheres together, Cohera lays a{" "}
            <b>strong and flexible foundation for multicellular engineering</b>. We see Cohera as a versatile toolbox that
            synthetic biologists can use to construct solutions by bringing cells together like pieces in a puzzle.
          </p>
          <p style={styles.paragraph}>
            See our <a href="https://2025.igem.wiki/mcgill/parts" className="custom-link">Part Collection page</a> for how Cohera can be modified and expanded beyond its proof of concept and 
            our <a href="https://2025.igem.wiki/mcgill/applications" className="custom-link">Applications page</a> for more detail on how Cohera can tackle real-world issues.
          </p>
        </div>
      </div>
    </>
  );
}

export default ProofOfConcept;
export { ProofOfConcept };
