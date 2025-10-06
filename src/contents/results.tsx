import { Dropdown } from "react-bootstrap";
import { DescriptionBox } from "../components/DescriptionBox";
import { DropdownSection } from "../components/DropdownSection";
import { PageNavigation } from "../components/PageNavigation";

export function Results() {
    // Define the navigation structure
  const navigationHeadings = [
    {
      id: 'toolbox-construction',
      title: 'Toolbox Construction',
      subHeadings: [
        {id: 'toolbox-cloning', title: "Cloning Core and Validation Parts Results"},
        {id: 'toolbox-protein', title: "Protein Purification for Validation Parts"},
        {id: 'toolbox-discussion', title: "Discussion of Toolbox Construction results"}
      ]
    },
    {
      id: 'goal-1',
      title: 'Goal 1: Bond Formation Between Membrane-Bound SpyTag and SpyCatcher',
      subHeadings:[
        {id: 'ecoli-bond', title: 'Validating E. coli- E. coli Bond Formation'},
        {id: 'goal-1-discussion', title: "Discussion of Results"},
        {id: 'goal-1-next', title: "Next Steps"}
      ]
    },
    {
      id: 'goal-2',
      title: 'Goal 2: Bond Cleavage via Membrane-Bound TEV Protease',
      subHeadings: [
        {id: 'goal-2-1', title: 'Confirming Accessibility of TEV Site on Membrane-Bound SpyTag and SpyCatcher'},
        {id: 'goal-2-2', title: 'Validating Activity of TEV-EhaA'},
        {id: 'goal-2-3', title: 'Manipulation of Adhesion State'}
      ]
    }
  ];

  // Style objects
  const styles = {
    headingContainer: {
      marginTop: '40px',
      marginBottom: '30px'
    },
    heading: {
      color: '#121212',
      margin: 0,
      fontSize: '2.5rem',
      fontWeight: 'bold' as const
    },
    separator: {
      backgroundColor: '#374D82',
      height: '4px',
      width: '100%',
      marginBottom: '30px'
    },
    paragraph: {
      color: '#31373F',
      fontFamily: 'Onest',
      fontSize: '1.75rem',
      fontStyle: 'normal',
      fontWeight: 400,
      lineHeight: 'normal',
    },
    highlight: {
      backgroundColor: '#8BB6E8',
      padding: '2px 4px'
    },
    highlightOrange: {
      backgroundColor: '#F4A261',
      padding: '2px 4px'
    }
  };

  return (
    <>
      <DescriptionBox>
        <p>The advantages of the Cohera toolbox come from the combination of the strength of the covalent isopeptide bond, the adaptability of the adhesion state, and the modularity of facilitating inter-organismal interactions. In our experimentation, we aimed to <b>construct our cell adhesion toolbox</b> and validate those three key attributes: the <b>formation of a covalent bond</b> between membrane-bound SpyTag and SpyCatcher, the <b>cleavage of the bond</b> between microbes by membrane-bound TEV protease, and the operation of Cohera between <b>different microbial species</b> using <i>E. coli</i> and <i>S. cerevisiae</i>.
        </p>
      </DescriptionBox>


      <div className="row">
          {/* Sidebar Navigation */}
          <PageNavigation headings={navigationHeadings} /> {/* Main Content */}
          <div className="col-lg-9">
              {/* Heading Section */}
              <div id="toolbox-construction" style={styles.headingContainer}>
                  <h2 style={styles.heading}>
                      <span style={styles.highlightOrange}>Toolbox Construction</span>
                  </h2>
              </div>
              <div style={styles.separator}></div>
              

              <p style={styles.paragraph}>
                  The validation of our cell-cell adhesion system started with the cloning of the constructs that compose the system into our proof-of-concept species: <i>E. coli</i> and <i>S. cerevisiae</i>. We followed standard restriction-ligation cloning procedures: PCR, PCR purification, restriction digest, gel electrophoresis, gel extraction or column-based purification of digest products, ligation, and transformation into competent DH5ɑ. Cloning success was validated by colony PCR, diagnostic digest, and whole-plasmid sequencing.
              </p>

              <DropdownSection title="Cloning for Core and Validation Parts">
                  <div id="toolbox-cloning">
                      <p style={styles.paragraph}>
                          <h3>Successful Cloning of pET-28-SpyTag-EhaA</h3>

                          SpyTag fused with the bacterial membrane protein EhaA formed the insert and was cloned into the backbone pET-28. The digested miniprep of colony 1 from the transformation plate showed a higher length than the digested pET-28 backbone when run in an agarose gel, validating the successful ligation (Figure 1). The sequencing result showed a 100% complementarity to the desired cloning sequence. This construct was used in downstream experiments to validate the foundational clicking system, bond cleavage, and inter-organismal adhesion.
                          <br></br><br></br>
                          <img src="https://static.igem.wiki/teams/5556/results/pet-28-spytag-ehaa-agarose-gel.webp" alt="st-ehaa-gel" style={{width: "50rem"}}></img>
                          <br></br><br></br>
                          <b>Figure 1. Agarose gel of digested pET-28-SpyTag-EhaA and digested pET-28 backbone.</b> The digested pET-28-SpyTag-EhaA samples from colony 1 and colony 3 exhibit bands at the expected length of 6,500 bp for the plasmid, while the digested pET-28 backbone exhibits a band slightly lower around the expected length of 5,300 bp.
                      </p>
                      <p style={styles.paragraph}>
                          <h3>Successful Cloning of pET-28-SpyCatcher-EhaA</h3>

                          The insert, SpyCatcher, was PCR amplified from the SpyCatcher-649 insert gBlock. SpyTag was excised out of the previously cloned pET-28-SpyTag-EhaA through restriction enzyme digestion and the resulting pET-28-EhaA backbone was purified via gel extraction. The ligation result of SpyCatcher into pET-28-EhaA was validated via diagnostic digest. The digested miniprep of colony 1 and colony 2 from June 11th showed a greater length than the digested pET-28-SpyTag-EhaA, which matched expectations as SpyCatcher is ~300 bp longer than SpyTag (Figure 2). The sequencing result showed a 100% complementarity to the desired cloning sequence. This construct was used in downstream experiments to validate the foundational clicking system, bond cleavage, and inter-organismal adhesion.
                          <br></br><br></br>
                          <img src="https://static.igem.wiki/teams/5556/results/pet28-spycatcher-ehaa-agarose-gel.webp" alt="st-ehaa-gel" style={{width: "40rem"}}></img>
                          <br></br><br></br>
                          <b>Figure 2. Agarose gel of digested pET-28-SpyCatcher-EhaA plasmids.</b> Bands are visible at approximately 6,800 bp for all pET-28-SpyCatcher-EhaA samples, matching the expected length of the plasmid.
                      </p>
                      <p style={styles.paragraph}>
                          <h3>Successful Cloning of pESC-W-SpyCatcher-649</h3>
                          The SpyCatcher with the synthetic 649-stalk tether formed the insert for this workflow, referred to as SpyC-649. SpyC-649 was ligated with the yeast backbone pESC-W. The digested miniprep of colony 5 and colony 12 showed a greater length than the digested pESC-W backbone, confirming the success of our ligation (Figure 3). The sequencing result showed a 100% complementarity to the desired cloning sequence. This construct was used in downstream experiments to validate the foundational clicking system and inter-organismal adhesion.
                          <br></br><br></br>
                          <img src="https://static.igem.wiki/teams/5556/results/pesc-l-gfp-gel.webp" alt="st-ehaa-gel" style={{width: "30rem", height:"40rem"}}></img>
                          <br></br><br></br>
                          <b>Figure 3. Agarose gel of digested pESC-W-SpyCatcher-649 and digested pESC-W backbone.</b> The digested pESC-W-SpyCatcher-649 from colonies 5 and 12 exhibit bands at the expected length of 9,300 bp, while the digested pESC-W backbone exhibits a band at the expected length of 6,500 bp.
                      </p>

                      <p style={styles.paragraph}>
                          <h3>Successful Cloning of pESC-L-GFP</h3>
                          In this workflow, eGFP was cloned into the yeast backbone pESC-L. A diagnostic digest showed a band at the right length for pESC-L-GFP, validating the successful ligation (Figure 4). The sequencing result showed a 100% complementarity to the desired cloning sequence. This construct was used in downstream experiments to validate the foundational clicking system and inter-organismal adhesion.
                          <br></br><br></br>
                          <img src="https://static.igem.wiki/teams/5556/results/pesc-l-gfp-colpcr.webp" style={{width: "40rem"}}></img>

                          <br></br><br></br>
                          <b>Figure 4. Agarose gel of diagnostic digest of pESC-L-GFP.</b> The bands are at the expected length of 8,450 bp, and upshifted relative to the negative control unmodified plasmid.
                      </p>

                      <p style={styles.paragraph}>
                          <h3>Successful Cloning of pTwist-Tet-mRuby-TEV-EhaA</h3>
                          In this workflow, the TEV-EhaA insert was cloned into a pTwist-Tet-mRuby backbone, selected to avoid a conflict of origin of replication with the pET-28 backbone used for other constructs. The digested miniprep of colony 3, colony 5, and colony 8 showed a length that matched the desired cloning sequence when run in an agarose gel (Figure 5). The sequencing result showed a 100% complementarity to the target sequence. This construct was used in downstream experiments to validate the foundational clicking system, bond cleavage, and inter-organismal adhesion.
                          <br></br><br></br>
                          <img src="https://static.igem.wiki/teams/5556/results/mruby-tev-ehaa-colpcr-agarose-gel.webp" style={{width: "50rem"}}></img>
                          <br></br><br></br>

                          <b>Figure 5. Agarose gel of amplified mRuby-TEV-EhaA insert from colony PCR.</b> Colonies 3, 5, 8, 9, and 11 exhibit bands at 2,000 bp which correspond to the length of the mRuby-TEV-EhaA insert.
                      </p>

                      <p style={styles.paragraph}>
                          <h3>Successful Cloning of pYD1-Aga2-SpyCatcher</h3>

                          The SpyCatcher insert was cloned into the yeast backbone pYD1 as an alternative display system to using the 649-stalk anchor protein. After ligation and transformation, the products of colony PCR had the correct length (~500 bp) for most of the colonies that we screened (Figure 6). The sequencing result showed a 100% complementarity to the desired cloning sequence. This construct was used in downstream experiments to validate inter-organismal adhesion.
                          <img src="https://static.igem.wiki/teams/5556/results/aga2-spycatcher-colpcr-agarose-gel.webp" style={{width: "50rem"}}></img>
                          <br></br><br></br>

                          <b>Figure 6. Colony PCR of pYD1-Aga2-SpyCatcher for different insert-to-backbone ligation ratios.</b> Bands other than col 1 and col 9 at the correct length corresponding to the length of Aga2-SpyCatcher (~500 bp) Colonies with the brightest band, colony 4 and colony 5 with a ligation ratio of 10:1 and colony 5 and colony 6 with a ligation ratio of 3:1 were sequenced.

                      </p>

                      <p style={styles.paragraph}>
                          <h3>Successful Cloning of pYD1-Aga2-SpyTag</h3>
                          The SpyTag insert was cloned into the yeast backbone pYD1 as an alternative display system to using the 649-stalk anchor protein. After ligation and transformation, the products of colony PCR had the correct length (~500 bp) for most of the colonies that we screened (Figure 7). The sequencing result showed a 100% complementarity to the desired cloning sequence. This construct was used in downstream experiments to validate inter-organismal adhesion.
                          <br></br><br></br>

                          <img src="https://static.igem.wiki/teams/5556/results/aga2-spytag-colpcr-agarose-gel.webp" style={{width: "55rem"}}></img>

                          <br></br><br></br>

                          <b>Figure 7. Colony PCR of pYD1-Aga2-SpyTag for different insert-to-backbone ligation ratios.</b> All bands are at the correct length corresponding to the length of Aga2-SpyTag (~200 bp). Colonies with the brightest band, colony 10 and colony 11 with the ligation ratio of 10:1 were sequenced.

                      </p>
                  </div>
              </DropdownSection>

              <DropdownSection title="Protein Purification for Validation Parts">
                  <div id="toolbox-protein">
                      <p style={styles.paragraph}>
                          <h3> Discovery of Optimal Protein Expression Conditions and Successful Protein Purification of SpyTag-GFP</h3>
                          SpyTag-GFP is a 30 kDa fusion protein consisting of SpyTag and GFP linked by a GS linker sequence. The SpyTag domain grants SpyTag-GFP the ability to form isopeptide bonds with SpyCatcher domains, while the GFP domain serves as a well-characterized marker for fluorescence microscopy. Thus, SpyTag-GFP is ideal for downstream validation of the ability for membrane-bound SpyCatcher to induce cell adhesion.
                          <br></br><br></br>
                          Large amounts of pure SpyTag-GFP protein were required to employ SpyTag-GFP for intermediate assays. Thus, protein expression tests were conducted to determine optimal growth temperature conditions and IPTG concentration for maximal production of soluble SpyTag-GFP in BL21 liquid cultures. Cultures were grown across three different temperatures (16 °C, 25 °C, 37 °C) and four different IPTG concentrations (0 mM, 0.1 mM, 0.5 mM, 1.0 mM), with the 0 mM IPTG samples serving as negative protein expression controls. Samples were taken at one day post-induction and 0 hours post-induction, which served as another negative control. Our resulting gels showed that cultures grown at 37 °C and induced with either 0.1 mM or 0.5 mM IPTG demonstrated the best bands in the soluble overnight fractions at the right length for SpyTag-GFP (Figure 8).
                          <br></br><br></br>
                          <img src="https://static.igem.wiki/teams/5556/results/st-gfp-protein-expr-test.webp" style={{width: "50rem"}}></img>
                          <br></br><br></br>
                          <b>Figure 8. SDS-PAGE gel of SpyTag-GFP in BL21 grown at 37 °C induced at different IPTG concentrations.</b> Bands corresponding to the length of ST-GFP (~30 kDa) appear in whole cell and soluble experimental samples that are absent in the controls induced with 0 mM IPTG or taken 0h after induction.
                          <br></br><br></br>

                          After determining optimal temperature conditions and IPTG concentrations for protein expression, 4 L of SpyTag-GFP in BL21 were grown at 37 °C and induced with 0.1 mM IPTG for large-scale protein expression and extraction. One day after induction, the 4 L culture was pelleted and sonicated, and the SpyTag-GFP in the cell lysate was purified through nickel bead chromatography.
                          <br></br><br></br>
                          Samples taken at each step of the protein purification process were loaded into an SDS-PAGE gel, including the final pure SpyTag-GFP sample. The pure protein was at the correct length for ST-GFP (30 kDa) with no contamination (Figure 9). There was also no band in the final elution lane, which indicated that the protein purification for ST-GFP was of high yield. Quantification with a nanodrop revealed a final concentration of our purified protein of 1 mg/mL.
                          <img src="https://static.igem.wiki/teams/5556/results/st-gfp-protein-purif.webp" style={{width: "50rem"}}></img>

                          <br></br><br></br>

                          <b>Figure 9. SDS-PAGE gel containing protein samples taken from each step of the nickel bead chromatography protein purification of SpyTag-GFP.</b> High protein concentration of pure SpyTag-GFP is observed in the pure protein sample, with a faint band corresponding to SpyTag-GFP present in the initial elusion sample. This gel was destained overnight, meaning only extremely concentrated bands such as SpyTag-GFP in pure protein retain dye in the gel.
                      </p>

                      <p style={styles.paragraph}>
                          <h3> Discovery of Optimal Protein Expression Conditions and Successful Protein Purification of GFP-RFP</h3>

                          GFP-RFP is a 56 kDa protein designed by linking GFP and RFP, which form a fluorescent protein Förster Resonance Energy Transfer (FRET) pair with GFP as the donor fluorophore and RFP as the acceptor fluorophore, using a linker sequence containing a TEV recognition sequence. Due to the TEV recognition sequence in its linker and the size and fluorescent properties of GFP and GFP as a pair, GFP-RFP serves as an useful protein to validate the activity of the membrane-bound TEV protease in the Cohera toolbox.
                          <br></br><br></br>
                          Since samples of GFP-RFP were required in large amounts and of high purity, we first ran protein expression tests similar to those that were run for SpyTag-GFP. For each protein expression test, twelve cultures were grown at three different temperatures (16 °C, 25 °C, 37 °C) and four different IPTG concentrations (0 mM, 0.1 mM, 0.5 mM, 1.0 mM), with samples taken at 0 hours post-induction and one day post-induction. The samples induced with 0 mM IPTG and the samples taken 0 hours post-induction served as our control group.
                          <br></br><br></br>
                          Initial protein expression tests lacked discernable bands at 56 kDa in experimental groups that were not present in control groups. However, discernable bands were present at ~30 kDa in experimental groups that were not present in control groups (Figure 10). In addition, we noticed that pelleted cells had a green tint. This contradicted our expectations that the pellet would appear red in color, as green light emitted by GFP, the donor fluorophore, and wavelengths present in white light would excite RFP, the acceptor fluorophore, and increase emission of red light.
                          <br></br><br></br>
                          <img src="https://static.igem.wiki/teams/5556/results/gfp-rfp-protein-expr-test.webp" style={{width: "50rem"}}></img>
                          <br></br><br></br>
                          <b>Figure 10. SDS-PAGE gel of GFP-RFP in BL21 induced with 1.0 mM IPTG grown at various temperature conditions with bands present at the incorrect mass.</b> Bands are clearly present in samples taken after overnight induction which are not present in the control zero hour post-induction samples.
                          <br></br><br></br>
                          One possible explanation for these protein expression results were that the GFP-RFP linker was cleaved into GFP and RFP, which are both close to 30 kDa in mass, by a protease in BL21. Thus, samples that should have contained GFP-RFP would actually contain GFP and RFP that were not fused. Another possible explanation was that our GFP-RFP in BL21 contained a vector conferring ampicillin resistance, but lacked the GFP-RFP insert. However, after checking our cultures, we realized that the GFP-RFP in BL21 cultures were actually grown with kanamycin, which would prevent the growth of the BL21 that actually contained the pET23-mNeonGreen-mRuby3 plasmid. This led us to suspect that the plasmid present in the BL21 cultures was not pET23-mNeonGreen-mRuby3, and to confirm this hypothesis, plasmids were miniprepped from GFP-RFP in BL21 cultures and sequenced. Through sequencing, we matched the plasmids present in the suspected GFP-RFP in BL21 cultures to be our pET-28-SpyTag003-sfGFP construct instead of pET23-mNeonGreen-mRuby3.
                          <br></br><br></br>
                          We reran protein expression tests with BL21 containing the correct plasmid and grown in the correct ampicillin cultures, and our resulting gel showed the presence of bands at 56 kDa in the experimental group that are absent in the control group in cultures grown at 37 °C (Figure 11). As there was no significant difference observed between IPTG concentration for induction, 0.5 mM IPTG was chosen for future protein expression.
                          <br></br><br></br>
                          <img src="https://static.igem.wiki/teams/5556/results/gfp-rfp-protein-expr-test-success.webp" style={{width: "50rem"}}></img>
                          <br></br><br></br>
                          <b>Figure 11. SDS-PAGE gel of GFP-RFP in BL21 grown at 37 °C induced at different IPTG concentrations.</b> Bands corresponding to the length of GFP-RFP (~56 kDa) appear in whole cell and soluble experimental samples that are absent in the controls induced with 0 mM IPTG.
                          <br></br><br></br>
                          The large-scale protein expression started by growing 4 L of GFP-RFP in BL21 liquid culture at 37 °C induced with 0.5 mM IPTG. After overnight induction, the 4 L culture was pelleted, sonicated, and purified for GFP-RFP using nickel column chromatography. The proteins extracted from each step of the nickel column chromatography were loaded into an SDS-PAGE to determine the purity of GFP-RFP.
                          <br></br><br></br>
                          The pure protein lane was overloaded without dilution causing a very thick band to appear in the gel. Despite this, the band can still serve as a reference point for GFP-RFP. The final elution of GFP-RFP showed contamination at molecular weights of around 27 kDa and 18 kDa, which suggested that the link between GFP and RFP might have been cleaved by a protease for some portion of the protein. However, the band for the desired protein looked significantly thicker than the contaminants of GFP-RFP (Figure 12). Quantification with a nanodrop revealed a final concentration of our purified protein of 3.5 mg/mL.
                          <br></br><br></br>
                          <img src="https://static.igem.wiki/teams/5556/results/gfp-rfp-protein-purif.webp" style={{width: "50rem"}}></img>

                          <br></br><br></br>
                          <b>Figure 12. SDS-PAGE gel containing protein samples taken from each step of the nickel bead chromatography protein purification of GFP-RFP.</b> Overloading of pure protein fraction with high concentration of GFP-RFP resulted in an extremely thick band around 56 kDa. Contamination of pure protein sample by proteins with masses of approximately 30 kDa and 18 kDa may be observed in the pure protein and final elusion fractions, which may indicate that protein purification was not completely successful in purifying GFP-RFP or that the GFP-RFP linker may be getting cleaved.
                      </p>
                  </div>
              </DropdownSection>

              {/*
              <div id="toolbox-discussion" style={styles.headingContainer}>
                  <h2 style={styles.heading}>
                      Discussion of Toolbox Construction Results
                  </h2>
              </div>
              <div style={styles.separator}></div> */}
              <p style={styles.paragraph} id="toolbox-discussion">
                  <h2>Discussion of Toolbox Results</h2>
                  Our toolbox construction started with the cloning of all of the core plasmids of the Cohera system using restriction-ligation cloning: pET-28-SpyTag-EhaA, pET-28-SpyCatcher-EhaA, pESC-W-SpyCatcher-649, pESC-L-GFP, pTwist-Tet-mRuby-TEV-EhaA, pYD1-Aga2-SpyCatcher, and pYD1-Aga2-SpyTag. Our colony PCR and diagnostic digest gels demonstrated DNA at the expected length for each construct, and our sequencing results with total complementarity for each construct further confirmed successful cloning.
                  <br></br><br></br>
                  For downstream application of SpyTag-GFP and GFP-RFP in intermediate assays, optimal conditions for post-induction growth temperature and IPTG induction concentrations were found for these proteins. Through protein expression trials, we determined that SpyTag-GFP should be induced with 0.1 mM of IPTG and grown at 37 °C, and that GFP-RFP should be induced with 0.5 mM of IPTG and grown at 37 °C.
                  <br></br><br></br>
                  Protein purification by nickel bead chromatography was performed for SpyTag-GFP and GFP-RFP, and the presence and purity of protein was evaluated on SDS-PAGE gels. Our purified SpyTag-GFP demonstrated high concentration and purity at the expected size, while purified GFP-RFP demonstrated high concentration at the expected size, though showing contamination by proteins at 27 kDa and 18 kDa.
              </p>

              { /* Goal 1 */ }
              <div id="goal-1" style={styles.headingContainer}>
                  <h2 style={styles.heading}>
                      <span style={styles.highlightOrange}>Goal 1: Bond Formation Between Membrane-Bound SpyTag and SpyCatcher</span>
                  </h2>
              </div>
              <div style={styles.separator}></div>

              <DropdownSection title="Validating E. coli-E. coli Bond Formation">
                  <div id="ecoli-bond">
                      <p style={styles.paragraph}>
                          <h3>
                              Cotransformation of <i>E. coli</i> with pET-28-SpyTag-EhaA or pET-28-SpyCatcher-EhaA and pTwist-Tet-mRuby-TEV-EhaA
                          </h3>
                          In order to endow <i>E. coli</i> with the ability to form and cleave bonds using the Cohera system while also allowing microbial aggregation to be easily imaged via fluorescence microscopy, we cotransformed BL21 with either pET-28-SpyTag-EhaA or pET-28-SpyCatcher-EhaA as well as pTwist-Tet-mRuby-TEV-EhaA. Transformations were plated on plates containing both kanamycin and ampicillin, to select for transformed colonies that carried both plasmids.
                          <br></br><br></br>
                          Overnight growth was observed on cotransformed plates with a lack of colonies present on negative control plates, indicating that cotransformation of <i>E. coli</i> was successful. The cotransformation of <i>E. coli</i> with our core bond formation and cleavage constructs was our first step to performing microscopy assays of bond formation and cleavage. Our <i>E. coli</i> cotransformed with pTwist-Tet-mRuby-TEV-EhaA and pET-28-SpyCatcher/SpyTag-EhaA expresses TEV-EhaA upon induction with anhydrotetracycline (aTc), SpyCatcher/SpyTag-EhaA upon induction with isopropyl-beta-D-thiogalactopyranoside (IPTG), and RFP constitutively.
                          <br></br><br></br>

                          <h3>
                              Assessing SpyCatcher-EhaA Activity on <i>E. coli</i> Surface Using SpyTag-GFP
                          </h3>
                          Since the SpyCatcher protein is much larger in size than SpyTag and may fold incorrectly when fused to the membrane anchor proteins, we decided to verify the correct folding and activity of SpyCatcher-EhaA on the surface of <i>E. coli</i> by checking if induced samples of SpyCatcher-EhaA in BL21 were able to form isopeptide bonds with purified SpyTag-GFP. If SpyCatcher-EhaA was expressed as expected, with SpyCatcher extended into the extracellular space, SpyTag-GFP would form isopeptide bonds with the SpyCatcher-EhaA and fluoresce green on the surface of <i>E. coli</i> in fluorescence microscopy images.
                          <br></br><br></br>
                          Our green fluorescence microscopy images demonstrated green fluorescence at the positions of <i>E. coli</i> (Figure 13). Since the <i>E. coli</i> transformed with SpyCatcher-EhaA was not co-transformed with GFP constructs, the only source of green fluorescence was SpyTag-GFP, indicating that SpyCatcher-EhaA was expressed and folded as expected.
                          <br></br><br></br>

                          <img src="https://static.igem.wiki/teams/5556/results/sc-ehaa-st-gfp.webp" style={{width: "50rem"}}></img>

                          <br></br><br></br>

                          <b>Figure 13. Composite green fluorescence and bright-field microscopy images; 100× magnification.</b> (a) SpyCatcher-EhaA in BL21 induced with IPTG which has formed bonds with SpyTag-GFP. SpyTag-GFP, the location of which is identified by green fluorescence, was only present where <i>E. coli</i>i is located. (b) SpyCatcher-EhaA in BL21 induced with IPTG without SpyTag-GFP added. (c) SpyCatcher-EhaA in BL21 not induced with IPTG with SpyTag-GFP added.

                          <br></br><br></br>

                          <h3>

                              <i>E. coli</i> Aggregate Formation and Size Control

                          </h3>

                          Our next step in validation was to confirm the formation of an isopeptide bond between SpyTag-EhaA and SpyCatcher-EhaA on the surface of BL21. As the BL21 samples were cotransformed with pTwist-Tet-mRuby-TEV-EhaA and either pET-28-SpyTag-EhaA or pET-28-SpyCatcher-EhaA, we were able to visualize the formation of bonds between <i>E. coli</i> by observing the red fluorescent aggregations of <i>E. coli</i> in samples in which our system was induced.
                          <br></br><br></br>
                          Samples of SpyTag-EhaA in BL21 and SpyCatcher-EhaA in BL21 were induced with 0 mM, 0.1 mM, and 1.0 mM of IPTG, and subsequently imaged via fluorescence microscopy. <i>E. coli</i> samples induced with 0 mM IPTG demonstrated no aggregation as expected. Samples induced with 0.1 mM and 1.0 mM IPTG demonstrated an increase in aggregate size as IPTG concentration for induction increased, suggesting the modulation of IPTG concentration as a method for control of aggregation size (Figure 14).
                          <br></br><br></br>
                          <img src="https://static.igem.wiki/teams/5556/results/e-coli-aggregation.webp" style={{width: "50rem"}}></img>
                          <br></br><br></br>
                          <b>Figure 14. Composite red fluorescence and bright-field of cleavage assay microscopy image.</b> (a) 60× magnification. Uninduced SpyTag-EhaA in BL21 and SpyCatcher-EhaA in BL21 demonstrates no aggregation of <i>E. coli</i>. (b) 100× magnification. SpyTag-EhaA in BL21 and SpyCatcher-EhaA in BL21 induced with 0.1 mM IPTG demonstrates aggregation of <i>E. coli</i>i. (c) 100× magnification. SpyTag-EhaA in BL21 and SpyCatcher-EhaA in BL21 induced with 1.0 mM IPTG demonstrates large aggregations of <i>E. coli</i>.
                      </p>
                  </div>
              </DropdownSection>
              <div id="goal-1-discussion">
                  <p style={styles.paragraph}>
                      <h3>
                          Discussion of Goal 1 Results
                      </h3>

                      The first goal for the validation of our toolbox, the formation of isopeptide bonds between membrane-bound SpyTag and SpyCatcher, started with the cotransformation of BL21 with pTwist-Tet-mRuby-TEV-EhaA and SpyTag-EhaA, in addition to cotranformation of BL21 with pTwist-Tet-mRuby-TEV-EhaA and SpyCatcher-EhaA. The transformations for both pairs of constructs were successful, and colonies of SpyTag-EhaA + TEV-EhaA in BL21 and SpyCatcher-EhaA + TEV-EhaA in BL21 were harvested for downstream characterization of the activity of SpyTag-EhaA and SpyCatcher-EhaA <i>in vivo</i>.
                      <br></br><br></br>
                      To ensure the correct membrane expression and folding of SpyCatcher-EhaA in BL21, we performed green fluorescence microscopy on induced SpyCatcher-EhaA in BL21 incubated with SpyTag-GFP. Our negative controls consisted of uninduced SpyCatcher-EhaA in BL21 with SpyTag-GFP and induced SpyCatcher-EhaA in BL21 without SpyTag-GFP. Fluorescence microscopy images showed green fluorescence where <i>E. coli</i>was present only in our experimental sample, indicating correct activity of SpyCatcher-EhaA at the outer membrane.
                      <br></br><br></br>
                      Samples of induced SpyTag-EhaA in BL21 and induced SpyCatcher-EhaA in BL21 demonstrated significant aggregation of <i>E. coli</i>, while no aggregation was observed in our negative controls. This indicated successful formation of cellular assemblies via isopeptide bonds between SpyTag-EhaA and SpyCatcher-EhaA when expressed in <i>E. coli</i>.
                      <br></br><br></br>
                      Finally, to characterize how aggregates of <i>E. coli</i> varied in response to changes in the concentration of IPTG, we imaged mixed samples of SpyTag-EhaA in BL21 and SpyCatcher-EhaA in BL21 with different concentrations of IPTG added (0 mM, 0.1 mM, 1.0 mM). We observed that samples incubated with higher inducer concentrations exhibited higher amounts of aggregation than those induced with lower concentrations, implying a positive correlation between aggregate size and inducer concentration.
                  </p>
              </div>

              <div id="goal-1-next">
                  <p style={styles.paragraph}>
                      <h3>Next Steps</h3>
                      In our future work, we would like to investigate the kinetics of assembly formation by imaging samples throughout their induction period, in order to see aggregates being formed in real time.
                      <br></br><br></br>
                      In addition, further investigating the effect of titrating IPTG concentration in a more fine-grained manner and over different induction times would allow us to develop a precise quantitative relationship between aggregate size, inducer concentration, and induction time, allowing us to generate assemblies with greater precision.
                      <br></br><br></br>
                      Finally, the aggregates formed by E .coli lacking the RFP plasmid could be compared with aggregates formed by cotransformed <i>E. coli</i> to investigate the effect of carrying the pTwist-Tet-mRuby-TEV-EhaA construct on aggregation.
                  </p>
              </div>


              <div id="goal-2" style={styles.headingContainer}>
                <h2 style={styles.heading}>
                    <span style={styles.highlightOrange}>Goal 2: Bond Cleavage via Membrane-Bound TEV Protease</span>
                </h2>
              </div>
              <div style={styles.separator}></div>
              
              <DropdownSection title="Confirming Accessibility of TEV Site on Membrane-Bound SpyTag and SpyCatcher">
                <div id="goal-2-1">
                  <p style={styles.paragraph}>
                    <h3>Soluble TEV Cleavage of <i>E. coli</i> Aggregates</h3>
                    The first step of validation for the ability of membrane-bound TEV protease to cleave the bond formed between membrane-bound SpyTag and SpyCatcher was to confirm the ability of soluble TEV to recognize and cleave the TEV recognition site on our fusion proteins. Since this TEV was known to be functional and was not limited by interactions with the membrane, it served as a strong positive control for our design.
                    <br></br><br></br>
                    Samples of BL21 containing SpyTag-EhaA + TEV-EhaA or SpyCatcher-EhaA + TEV-EhaA were separately induced with 0.1 mM IPTG and incubated for 1 h. <i>E. coli</i> samples were then washed and resuspended in TEV buffer before being mixed together in order to form <i>E. coli</i> aggregates. Part of the samples was kept in LB broth as a control to study whether resuspension in TEV buffer had any influence on aggregate size. The similar size and shape of the aggregates in the two samples indicated that the use of TEV buffer instead of LB broth had no impact on aggregation formation (Figure 15).
                    <br></br><br></br>
                    <img src="https://static.igem.wiki/teams/5556/results/e-coli-aggregates-resuspended.webp" style={{width: "50rem"}}></img>
                    <br></br><br></br>
                    <b>Figure 15: Composite red fluorescence and bright-field microscopy image; 100x magnification.</b> SpyCatcher-EhaA in BL21 mixed with SpyTag-EhaA in BL21 with no soluble TEV added after the incubation. The effect of resuspension in (a) TEV buffer on the aggregation is compared with (b) the aggregation in LB broth. 
                    <br></br><br></br>
                    5 uL of soluble TEV protease from NEB was added into samples of SpyCatcher-EhaA and SpyTag-EhaA in <i>E. coli</i> as they were being mixed to observe whether the TEV recognition site in the linker sequence of SpyTag-EhaA was accessible. Incubation lasted for 2 hours before imaging with red fluorescence microscopy. 
                    <br></br><br></br>
                    <i>E. coli</i> samples which had been induced to express SpyTag-EhaA and SpyCatcher-EhaA and mixed with TEV protease contained no bacterial aggregates, implying successful cleavage of the inter-organismal bond by the protease (Figure 16).
                    <br></br><br></br>
                    <img src='https://static.igem.wiki/teams/5556/results/soluble-tev-microscopy.webp' style={{width: "40rem"}}></img>

                    <br></br><br></br>
                    <b>Figure 16: Composite red fluorescence and bright-field microscopy image of soluble TEV incubation assay; 100x magnification.</b> A volume of 5 uL of TEV protease from NEB was mixed  with<i>E. coli</i> induced with 0.1 mM IPTG SpyCatcher-EhaA and SpyTag-EhaA expression. No aggregation of cells were observed. 
                    <br></br><br></br>

                    <h3>Soluble TEV Cleavage of <i>E. coli</i> Aggregates of Different Sizes</h3>

                    We further characterized the extent to which soluble TEV is able to cleave aggregates apart by varying the incubation time before the addition of the TEV protease, thus allowing for the formation of larger and denser assemblies pre-cleavage.
                    <br></br><br></br>
                    To do so, we prepared samples containing BL21 expressing our adhesion proteins. The samples were induced with 0.1 mM IPTG and incubated independently for one hour, before being mixed for either 1 hour and 45 minutes or 2 hours and 45 minutes to form aggregates. 5 uL of TEV protease from NEB was then added, and incubation was allowed to proceed for 1 hour before imaging.
                    <br></br><br></br>
                    Under red fluorescence microscopy, we noted that cellular aggregation was present in the <i>E. coli</i> sample in which TEV protease was not added, but not in the samples which had been incubated with TEV protease. This was independent of the incubation time before adding protease, showing that even large aggregates could be disbanded by cleavage (Figure 17). 
                    <br></br><br></br>
                    <img src="https://static.igem.wiki/teams/5556/results/soluble-tev-microscopy-time-variation.webp" style={{width: "55rem"}}></img>
                    <br></br><br></br>
                    <b>Figure 17: Composite red fluorescence and bright-field microscopy image of soluble TEV protease incubation assay; 100× magnification.</b> (a) Mixture of <i>E. coli</i> expressing SpyTag-EhaA and SpyCatcher-EhaA which was incubated for 2 hours 45 minutes, then subsequently mixed with 5 μL soluble TEV protease. (b) Mixture of <i>E. coli</i> expressing SpyTag-EhaA and SpyCatcher-EhaA which was incubated for 1 hour 45 minutes, then subsequently mixed with 5 μL soluble TEV protease. (c) Mixture of <i>E. coli</i> expressing SpyTag-EhaA and SpyCatcher-EhaA which was not incubated with soluble TEV protease. No significant difference was found between samples which were incubated with TEV protease for different amounts of time. 
                  </p>
                </div>
              </DropdownSection>
              <DropdownSection title="Validating Activity of TEV-EhaA">
                <div id="goal-2-2">
                  <p style={styles.paragraph}>
                    <h3>GFP-RFP Cleavage with Soluble TEV</h3>
                    GFP-RFP serves as a useful protein for intermediate assays testing the activity of membrane-bound TEV, as cleavage of GFP-RFP by TEV protease is detectable by both change in protein sizes in a sample and changes in fluorescent readouts. Both GFP and RFP are roughly 27 kDa, while the GFP-RFP fusion protein is 56 kDa. By testing for the presence and concentration of proteins at masses corresponding to cleaved or uncleaved GFP-RFP, cleavage at the TEV recognition sequence in the linker is easily observable in SDS-PAGE gels.
                    <br></br><br></br>
                    Due to the importance of GFP-RFP for validating and characterizing our fusion TEV protease, initial experiments seeking to cleave GFP-RFP with soluble TEV were performed to serve as positive controls for downstream assays involving membrane-bound TEV protease. Varying volumes of NEB TEV protease (0 uL, 0.01 uL, 0.1 uL, 1 uL) were added to samples of purified GFP-RFP and incubated, and the products of the reaction were run in an SDS-PAGE gel. Successful cleavage was observed in the 0.1 uL and 1.0 uL samples, which contain distinct bands at 27 kDa, indicating that GFP and RFP were cleaved apart at high volumes of soluble TEV. The bands present at 56 kDa in the 0 uL and 0.01 uL wells confirmed that GFP-RFP was present and uncleaved in the samples at low volumes of soluble TEV (Figure 18).
                    <br></br><br></br>
                    <img src="https://static.igem.wiki/teams/5556/results/gfp-rfp-soluble-tev.webp" style={{width: "50rem"}}></img>
                    <br></br><br></br>
                    <b>Figure 18. An SDS-PAGE gel loaded with GFP-RFP samples with varying volumes of soluble TEV ordered from NEB.</b> The mass of GFP-RFP is 56 kDa, while the mass of both GFP and RFP are approximately 27 kDa. Samples of GFP-RFP with TEV protease demonstrated successful recognition and cleavage of TEV recognition sites at TEV protease at volumes as low as 0.1uL. 
                    <br></br><br></br>
                    <h3>GFP-RFP Cleavage with TEV-EhaA</h3>
                    After confirming that the cleavage assay using our purified GFP-RFP and soluble TEV protease was successful, the next step towards our goal was to use the same assay to evaluate the activity of our TEV-EhaA fusion expressed in <i>E. coli</i>. Liquid cultures of TEV-EhaA in BL21 were induced with 100 ng/mL aTc and incubated for one hour, then pelleted. Pellets were resuspended in TEV buffer to a final OD of 0.1, 0.5, or 1.0. Finally, 10 uL of GFP-RFP was added to each reaction, incubated overnight, and the products were run on an SDS-PAGE gel.
                    <br></br><br></br>
                    The lanes corresponding to our negative control samples which contained uninduced <i>E. coli</i> exhibited the same bands as our purified GFP-RFP samples, meaning our controls behaved as expected and did not cleave GFP-RFP. For GFP-RFP samples added to induced <i>E. coli</i>, concentrated bands at 27 kDa were present, corresponding to the size of GFP and RFP cleaved from GFP-RFP. The darkness of the band at 27 kDa increased as the concentration of cells in the mixture increased, indicating that TEV-EhaA was able to successfully cleave TEV recognition sites and that the concentration of cells expressing TEV-EhaA was positively correlated with the amount of TEV recognition site cleavage (Figure 19).
                    <br></br><br></br>
                    <img src="https://static.igem.wiki/teams/5556/results/gfp-rfp-tev-ehaa-sds-page.webp" style={{width: "50rem"}}></img>
                    <br></br><br></br>
                    <b>Figure 19. An SDS-PAGE gel loaded with GFP-RFP samples cleaved by induced TEV-EhaA.</b> TEV-EhaA in BL21 cultures were either induced with 100 ng/mL aTc or not induced, then incubated for 1 hour and diluted to OD 0.1, OD 0.5, or OD 1.0. GFP-RFP were added into all TEV-EhaA in BL21 cultures and run through an SDS-PAGE gel in addition to pure GFP-RFP. Bands at 27 kDa corresponding to the size of cleaved GFP-RFP were observed for GFP-RFP added to TEV-EhaA in BL21 with OD 0.5 and OD 1.0.  
                    <br></br><br></br>
                    <h3>GFP-RFP Cleavage Assay in LB vs TEV Buffer</h3>
                    Although we confirmed the ability of GFP-RFP to be cleaved by membrane-bound TEV protease in TEV buffer, we were concerned by our system's applications being limited if our fusion protein was inactive when in a more general non-reducing solution. To compare the activity of soluble TEV and membrane-bound TEV in reducing and non-reducing environments, we prepared samples of GFP-RFP, which were subsequently added to soluble TEV in TEV buffer, soluble TEV in LB broth, <i>E. coli</i> expressing TEV-EhaA in TEV buffer, and <i>E. coli</i> expressing TEV-EhaA in LB broth. We also prepared a sample of pure GFP-RFP to compare the concentration of uncleaved and cleaved GFP-RFP between the samples. 
                    <br></br><br></br>
                    Comparing the brightness of the 56 kDa bands, where we expected the uncleaved GFP-RFP to be located, and the 27 kDa bands, where we expected the cleaved GFP-RFP to be located, between each sample and the negative control, we find that TEV-EhaA in LB broth is able to effectively recognize and cleave TEV recognition sites despite the non-reducing environment (Figure 20). Though TEV-EhaA in TEV buffer seems to cleave sites more effectively than in LB broth, the cleavage ability of TEV-EhaA in LB broth is still acceptable for LB to be used in future cleavage and microscopy assays.
                    <br></br><br></br>
                    <img src="https://static.igem.wiki/teams/5556/results/gfp-rfp-tev-lb-cleavage-sds-page.webp" style={{width: "50rem"}}></img>
                    <br></br><br></br>
                    <b>Figure 20. An SDS-PAGE gel loaded with GFP-RFP samples cleaved in TEV buffer or LB broth.</b> GFP-RFP cleaved with membrane-bound TEV protease in LB broth and in TEV buffer show significant amounts of proteins at 27 kDa compared with GFP-RFP samples that were not cleaved with TEV protease, indicating successful cleavage of GFP-RFP by membrane-bound TEV protease in both reducing and non-reducing environments.
                    <br></br><br></br>
                    <h3>TEV-EhaA Cleavage of <i>E. coli</i> Aggregates</h3>
                    <br></br><br></br>
                    <h3>TEV-EhaA Cleavage of <i>E. coli</i> Aggregates</h3>
                    After validating that our protease was functional in the membrane via a cleavage assay, we proceeded to confirm its ability to sever the bonds between our microbes.
                    <br></br><br></br>
                    SpyTag-EhaA and SpyCatcher-EhaA in BL21 were induced with IPTG, and samples were mixed to form aggregates. aTc was subsequently added to induce expression of TEV-EhaA, and samples were incubated for 1 hour.
                    <br></br><br></br>
                    Under the fluorescence microscope, samples expressing TEV-EhaA after expression of SpyTag-EhaA and SpyCatcher-EhaA demonstrated a lack of cell aggregation similar to the lack of aggregation present in uninduced samples. However, samples that were induced to express SpyTag-EhaA and SpyCatcher-EhaA but not TEV-EhaA still demonstrated cell aggregation, indicating that the lack of aggregates in our experimental sample was due to successful cleavage of the intercellular link when TEV-EhaA was induced (Figure 21). 
                    <br></br><br></br>
                    <img src="https://static.igem.wiki/teams/5556/results/gfp-rfp-inducible-tev-microscopy.webp" style={{width: "55rem"}}></img>
                    <br></br><br></br>
                    <b>Figure 21: Composite red fluorescence and bright-field microscopy image of the cleavage assay between the cotransformed SpyCatcher-EhaA and TEV-EhaA BL21 mixed with SpyTag-EhaA BL21; 100× magnification.</b> (a) TEV-EhaA in <i>E. coli</i> was induced with 0.1 mM aTc, resulting in no aggregation. (b) TEV-EhaA in <i>E. coli</i> in which no aTc was added for TEV-EhaA induction presented aggregation of <i>E. coli</i>. (c) For samples in which expression of SpyTag-EhaA and SpyCatcher-EhaA were not induced by IPTG, no aggregation was shown.
                  </p>
                </div>
              </DropdownSection>
              <DropdownSection title="Manipulation of Adhesion State">
                <div id="goal-2-3">
                  <p style={styles.paragraph}>
                    <h3>
                      Reformation of <i>E. coli</i>-<i>E. coli</i> Aggregates After Cleavage with TEV-EhaA
                    </h3>
                    After observing that the inter-organismal link formed by SpyTag-EhaA and SpyCatcher-EhaA could be cleaved by TEV-EhaA, we wished to validate the ability of our system to fully control the adhesion state of our microbes via reformation of the inter-organismal link after cleavage. 
                    <br></br><br></br>
                    Cultures of SpyTag-EhaA and SpyCatcher-EhaA in BL21 were induced to protein expression, and then mixed together. After incubation for bond formation, TEV-EhaA expression in the mixed <i>E. coli</i> samples was induced with aTc. After another incubation to allow bonds to be severed, IPTG was added once again to induce SpyTag-EhaA and SpyCatcher-EhaA a second time. Samples which were not reinduced with IPTG after cleavage by TEV-EhaA were also imaged to serve as a positive control for proper bond cleavage. 
                    <br></br><br></br>
                    Using red fluorescence microscopy, <i>E. coli</i>-<i>E. coli</i> aggregates were observed to have reformed in samples reinduced with IPTG after cleavage by TEV-EhaA. These aggregates were not present in samples which were not induced with IPTG after cleavage by TEV-EhaA, indicating that inter-organismal bonds had successfully been reformed after cleavage (Figure 22).
                    <br></br><br></br>
                    <img src="https://static.igem.wiki/teams/5556/results/reformation-microscopy.webp" style={{width: "40rem"}}></img>
                    <br></br><br></br>
                    <b>Figure 22. Composite red fluorescence and bright-field microscopy image of aggregate reformation; 100× magnification.</b> <i>E. coli</i> BL21 were co-transformed with SpyTag-EhaA or SpyCatcher-EhaA under an IPTG-inducible promoter and TEV-EhaA under an anhydrotetracycline (aTc) promoter. (a) <i>E. coli</i> which were not induced with IPTG exhibited no aggregation. (b) <i>E. coli</i> which were induced with IPTG formed <i>E. coli</i> aggregations. (c) <i>E. coli</i> which were induced with IPTG and subsequently induced with aTc to express TEV-EhaA exhibited no <i>E. coli</i> aggregation. (d) <i>E. coli</i> which were induced with IPTG, induced with aTc to express TEV-EhaA, and then reinduced with IPTG exhibited <i>E. coli</i> aggregation similar to pre-aTc induction. 
                    <br></br><br></br>
                  </p>
                </div>
              </DropdownSection>
              <p style={styles.paragraph}>
                <h3>
                  Discussion of Goal 2 Results
                </h3>
                The soluble TEV cleavage assay provided a reference for what GFP-RFP cleavage looks like on SDS-PAGE gel. Based on that reference, we moved on to test the cleavage ability of TEV-EhaA when expressed in BL21. As the band corresponding to cleaved GFP-RFP was present in the soluble TEV cleavage assay as well as the TEV-EhaA cleavage assay, we concluded that the TEV recognition sequence on GFP-RFP was cleavable by TEV protease, and that TEV-EhaA was functional in the membrane and capable of cleaving its recognition site. 
                <br></br><br></br>
                We then showed that TEV-EhaA was also able to sever the inter-organismal connections produced by our adhesion proteins in both the reducing environment of an optimized TEV protease buffer as well as simple LB broth. 
                <br></br><br></br>
                Finally, we established the fine control that Cohera grants over cell-cell assemblies by showing that we could reform <i>E. coli</i> aggregates after dissolution by TEV protease by re-inducing expression of our SpyTag and SpyCatcher fusion proteins.

              </p>
          </div>
      </div>
    </>
  );
}
