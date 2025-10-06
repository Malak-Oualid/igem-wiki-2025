
export const ProofOfConcept = () => {
  
  return (
    <div className="container mt-4">
      <h1>Proof of Concept</h1>
      <p>This is the proof of concept page.</p>

      
<p style ={{
            fontSize: "1.2rem",
          }}>McGill iGEM 2025 designed Cohera to create system-based cell-cell adhesion that is strong, flexible, and adaptable across domains of life.

See our Design page, Engineering page, and Results page for more details on how we were able to achieve our proof of concept.
</p>

<h1>Bond Formation Between Membrane-Bound SpyTag and SpyCatcher</h1>

<p style ={{
            fontSize: "1.2rem",
          }}>The first objective that Cohera set out to accomplish is the formation of resilient cell-cell networks. For our proof of concept, we cloned membrane protein fusions of SpyTag (SpyTag-EhaA) and SpyCatcher (SpyCatcher-EhaA) under the control of an IPTG-inducible promoter into <i>E. coli</i> to endow it with the ability to form bonds. In <i>S. cerevisiae</i> we cloned SpyTag and SpyCatcher into Aga2p fusions to leverage the Aga1-Aga2 yeast surface display system.
</p>

<p style ={{
            fontSize: "1.2rem",
          }}>Samples of SpyTag-EhaA in BL21 and SpyCatcher-EhaA in BL21 were induced with 0 mM, 0.1 mM, and 1.0 mM of IPTG, and subsequently imaged via fluorescence microscopy. Uninduced <i>E. coli</i> samples (0 mM IPTG) demonstrated no aggregation as expected. Samples induced with 0.1 mM and 1.0 mM IPTG demonstrated an increase in aggregate size as IPTG concentration for induction increased, suggesting the modulation of IPTG concentration as a method for control of aggregation size (Figure 1).

</p>
<img src="https://static.igem.wiki/teams/5556/results/e-coli-aggregation.webp" alt="microbial-bullseye" style={{ objectFit: "contain"}}></img>

<p style ={{
            fontSize: "1.0rem",
          }}><b>Figure 1. Composite red fluorescence and bright-field of cleavage assay microscopy image.</b> (a) 10× magnification. Uninduced SpyTag-EhaA in BL21 and SpyCatcher-EhaA in BL21 demonstrates no aggregation of <i>E. coli</i>. (b) 40× magnification. SpyTag-EhaA in BL21 and SpyCatcher-EhaA in BL21 induced with 0.1 mM IPTG demonstrates aggregation of <i>E. coli</i>i. (c) 40× magnification. SpyTag-EhaA in BL21 and SpyCatcher-EhaA in BL21 induced with 1.0 mM IPTG demonstrates large aggregations of <i>E. coli</i>.

</p>

<p style ={{
            fontSize: "1.0rem",
          }}><b>Samples of <i>S. cerevisiae</i> </b>EBY100 transformed with either pYD1-SpyCatcher-Aga2 or pYD1-SpyTag-Aga2 were induced in SC/galactose media and subsequently mixed together. Imaging under confocal microscopy revealed successful formation of yeast-only aggregates in our induced samples (Figure 2).

</p>

<img src="https://static.igem.wiki/teams/5556/results/yeast-aga-microscopy.webp" alt="microbial-bullseye" style={{ objectFit: "contain"}}></img>


<p style ={{
            fontSize: "1.0rem",
          }}><b>Figure 2. Bright field microscopy image for SpyTag-Aga2 and SpyCatcher-Aga2 in <i>S. cerevisiae</i>; 100x magnification.</b> (a) Induced SpyTag-Aga2 and SpyCatcher-Aga2 in <i>S. cerevisiae</i> generated sizable aggregates. (b) The uninduced sample demonstrated little aggregation.

</p>

<h1>Bond Cleavage via Membrane-Bound TEV Protease</h1>

<p style ={{
            fontSize: "1.2rem",
          }}>In addition to fortitude, many applications call for flexibility and control. To confer reversibility to our system, membrane-bound tobacco etch virus (TEV) protease (TEV-EhaA) was cloned into a pTwist-tet-mRuby2 backbone where expression was controlled by an anhydrotetracycline (aTc)-induced promoter. The TEV protease recognition site was engineered into the linker regions of our surface-displayed adhesion proteins.

</p>

<p style ={{
            fontSize: "1.2rem",
          }}>SpyTag-EhaA and SpyCatcher-EhaA in BL21 were induced with IPTG and samples were mixed to form aggregates. aTc was subsequently added to induce expression of TEV-EhaA and samples were incubated for 1 hour.
          
          </p>

<p style ={{
            fontSize: "1.2rem",
          }}>Under the fluorescence microscope, samples expressing TEV-EhaA after expression of SpyTag-EhaA and SpyCatcher-EhaA demonstrated a lack of cell aggregation similar to the lack of aggregation present in uninduced samples. However, samples that were induced to express SpyTag-EhaA and SpyCatcher-EhaA but not TEV-EhaA still demonstrated cell aggregation, indicating that the lack of aggregates in our experimental sample was due to successful cleavage of the intercellular link when TEV-EhaA was induced (Figure 3).
          </p>

<img src="https://static.igem.wiki/teams/5556/results/yeast-aga-microscopy.webp" alt="microbial-bullseye" style={{ objectFit: "contain"}}></img>

<p style ={{
            fontSize: "1.0rem",
          }}><b>Figure 3: Composite red fluorescence and bright-field microscopy image of the cleavage assay between the cotransformed SpyCatcher-EhaA and TEV-EhaA BL21 mixed with SpyTag-EhaA BL21; 100× magnification.</b> (a) TEV-EhaA in <i>E. coli</i> was induced with 0.1 mM aTc, resulting in no aggregation. (b) TEV-EhaA in <i>E. coli</i> in which no aTc was added for TEV-EhaA induction presented aggregation of <i>E. coli</i>. (c) For samples in which expression of SpyTag-EhaA and SpyCatcher-EhaA were not induced by IPTG, no aggregation was shown.

</p>

<p style ={{
            fontSize: "1.2rem",
          }}>After observing that the inter-microbial link formed by SpyTag-EhaA and SpyCatcher-EhaA could be cleaved by TEV-EhaA, we wished to validate the ability of our system to fully control the adhesion state of our microbes via reformation of the inter-organismal link after cleavage.

          </p>

          <p style ={{
            fontSize: "1.2rem",
          }}>Cultures of SpyTag-EhaA and SpyCatcher-EhaA in BL21 were induced, then mixed together. After incubation for bond formation, TEV-EhaA expression in the mixed <i>E. coli</i> samples was induced with aTc. After another incubation to allow bonds to be severed, IPTG was added once again to induce SpyTag-EhaA and SpyCatcher-EhaA a second time. Samples which were not reinduced with IPTG after cleavage by TEV-EhaA were also imaged to serve as a positive control for proper bond cleavage. 

          </p>


          <p style ={{
            fontSize: "1.2rem",
          }}>Using red fluorescence microscopy, <i>E. coli</i>-<i>E. coli</i> aggregates were observed to have reformed in samples reinduced with IPTG after cleavage by TEV-EhaA. These aggregates were not present in samples which were not induced with IPTG after cleavage by TEV-EhaA, indicating that inter-organismal bonds had successfully been reformed after cleavage (Figure 4)
          </p>

<img src="https://static.igem.wiki/teams/5556/results/reformation-microscopy.webp" alt="microbial-bullseye" style={{ objectFit: "contain"}}></img>

<p style ={{
            fontSize: "1.0rem",
          }}><b>Figure 4. Composite red fluorescence and bright-field microscopy image of aggregate reformation; 100× magnification.</b> <i>E. coli</i> BL21 were co-transformed with SpyTag-EhaA or SpyCatcher-EhaA under an IPTG-inducible promoter and TEV-EhaA under an anhydrotetracycline (aTc) promoter. (a) <i>E. coli</i> which were not induced with IPTG exhibited no aggregation. (b) <i>E. coli</i> which were induced with IPTG formed <i>E. coli</i> aggregations. (c) <i>E. coli</i> which were induced with IPTG and subsequently induced with aTc to express TEV-EhaA exhibited no <i>E. coli</i> aggregation. (d) <i>E. coli</i> which were induced with IPTG, induced with aTc to express TEV-EhaA, and then reinduced with IPTG exhibited <i>E. coli</i> aggregation similar to pre-aTc induction

</p>

<h1>Inter-organismal Adhesion</h1>

<p style ={{
            fontSize: "1.2rem",
          }}>Samples of <i>S. cerevisiae</i> EBY100 transformed with either pYD1-SpyCatcher-Aga2 or pYD1-SpyTag-Aga2 were induced in SC/galactose media and subsequently mixed with samples of <i>E. coli</i> expressing the complementary adhesion protein.

</p>
<p style ={{
            fontSize: "1.2rem",
          }}>Confocal microscopy revealed sizable aggregates in our induced samples that were lacking in the controls (Figure 5).
</p>

<img src="https://static.igem.wiki/teams/5556/engineering/aga2-yeast-st-bacteria.webp" alt="microbial-bullseye" style={{ objectFit: "contain"}}></img>

<p style ={{
            fontSize: "1.0rem",
          }}><b>Figure 5. Composite red fluorescence and bright field microscopy image for SpyTag-Aga2 in <i>S. cerevisiae</i> and SpyCatcher-EhaA in <i>E. coli</i>; 100x magnification.</b> (a) The mixed uninduced species show no sign of assembly formation. (b) Induced SpyTag and SpyCatcher create aggregates in the experimental sample.

</p>
<p style ={{
            fontSize: "1.2rem",
          }}>We conducted a Welch’s two-sample <i>t</i>-test on the captured images to quantitatively analyze this result. This test confirmed that the size of aggregates in our experimental sample was significantly larger than in our controls (p &lt; 0.005).

</p>

<h1>Discussion: Beyond Proof of Concept</h1>
<p style ={{
            fontSize: "1.2rem",
          }}>Through our experimentation, we have shown that Cohera is capable of creating strong, inter-species systems where adhesion can be controlled and tuned at will. Just like the cells it adheres together, Cohera lays a <b>strong and flexible foundation for multicellular engineering</b>. We see Cohera as a versatile toolbox that synthetic biologists can use to construct solutions by bringing cells together like pieces in a puzzle.
</p>
<p style ={{
            fontSize: "1.2rem",
          }}>See our Part Collection page for how Cohera can be modified and expanded beyond its proof of concept and our Applications page for more detail on how Cohera can tackle real-world issues.
</p>
    </div>
    
  );
};

