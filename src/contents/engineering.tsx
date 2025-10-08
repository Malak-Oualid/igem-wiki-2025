import { useEffect, useState } from "react";
import EngineeringHero from "../components/EngineeringHero";

export function Engineering() {
  // Define categories and their cycles
  const categories = [
    {
      id: 1,
      title: "Cloning",
      description: (
        <>
          The full implementation of Cohera required a plethora of proteins to
          be expressed in our microbial chassis at different times. Each of
          these proteins required its own vector, which meant we had a
          significant amount of cloning work to do over the summer. This work
          culminated in the successful construction of 9 plasmids, with many
          lessons learnt along the way that would allow us to now reclone the
          same number of constructs in a fraction of the time. This series of
          DBTL cycles highlights the main cloning challenges we faced and the
          solutions that we designed to overcome them.
        </>
      ),
      cycles: [
        {
          name: <> Iteration 1: DNA Yield Troubleshooting</>,
          key: "cloning-iter-1",
          dbtl: {
            Design:
              "The cloning method we selected for our project was classic restriction-ligation cloning. This workflow contains several steps during which DNA is purified to remove contaminants, the main ones being purification of PCR products, agarose gel extraction, and bacterial miniprep. We struggled with obtaining satisfactory yields of pure DNA from each of these steps at different times throughout the first months of summer, which forced us to develop strategies to ensure greater consistency in our yields.",
            Build:
              "PCR was conducted using Q5 polymerase from NEB. PCR products, gel extraction products, and miniprep products were all purified via spin-column based purification, using columns from BioBasic.",
            Test: "We evaluated the concentration and quality of the DNA we obtained from the different steps of our cloning workflow in two ways: via Nanodrop quantification, and by running our products in an agarose gel and comparing the brightness of our bands with those in a ladder with defined masses of DNA at various lengths.",
            Learn: (
              <>
              A key lesson that improved our yields across all workflows was to pool the products of several reactions if we foresee that the yields from any individual reaction will be poor. For instance, in the case of agarose gel extraction, it was very difficult for us to obtain highly concentrated and pure DNA post-purification. We resolved this issue by running DNA samples in duplicate or triplicate in agarose gels, and pooling the gel extracts into a single spin column, thereby amplifying our yields.
              <br></br><br></br>
              Specifically regarding gel extraction, we learnt that this process could be avoided entirely in special cases in which the DNA fragments which we wish to remove from our sample are small, such as when cutting off the very ends of a PCR amplicon using restriction enzymes. In such cases, simple spin-column based purification is enough, as small fragments are not retained. This allowed us to avoid the significant bottleneck imposed by poor gel extraction yields.
              <br></br><br></br>
              On the PCR front, we learnt that it is often favorable to drop annealing temperature and increase extension time when amplifying off of a pure template, as the risk of unspecific product formation is low. This allowed us to significantly improve our yields across amplicons.
              <br></br><br></br>
              Finally, a key learning for minipreps was that the size of the culture grown overnight should be scaled to the size of the container the culture is being grown in: the volume of the culture should not exceed a quarter of the volume of the container. We already applied this principle when working with recombinant protein expression, but it took us some time to realize that we should also be doing this for minipreps. This served to make our yields more consistent and larger.
              </>
            )
},
        },
        {
          name: (
            <>
              Iteration 2: DH5a <em>E. coli</em> Competency
            </>
          ),
          key: "cloning-iter-2",
          dbtl: {
            Design: (
              <>
                A key step of any cloning workflow is transformation of the
                cloning products into <i>E. coli</i>. Due to the large number of
                constructs we were planning on assembling, we could not afford
                to purchase competent cells from a vendor such as NEB for all of
                our reactions, and therefore looked into ways to make our own
                competent cells from scratch. Of all the methods that were
                available to us, two stood out: CaCl2-based competization, and a
                method used by a graduate student in one of our PI’s labs which
                made use of the CCMB80 buffer.
              </>
            ),
            Build: (
              <>
                We made batches of competent <i>E. coli</i> DH5a using both
                methods at different points throughout the early summer and
                flash-froze them in a dry ice-ethanol bath for long term
                storage.
              </>
            ),
            Test: (
              <>
              The competencies of different competent cell batches were tested by transforming them with a set amount of a standard purified plasmid backbone, plating the cells, and comparing colony counts.
              </>
            ),
              Learn: (
                <>
              The cells competized by the CCMB80 method were clearly superior to the other method we tested, so these cells were used for the remainder of our cloning work throughout the summer.
                </>
            ),
          },
        },
        {
          name: "Iteration 3: Positive Colony Screening",
          key: "cloning-iter-3",
          dbtl: {
            Design:
              "All cloning workflows end with screening of colonies following transformation to identify successfully built constructs. Our method of choice for this task was colony PCR. For this purpose, we initially made use of the same insert-specific primers as we used for amplification of our inserts for regular PCR. However, we also decided to experiment with using backbone-specific sequencing primers.",
            Build:
              "Colony PCR for all of our transformations was performed using Taq polymerase master mix from FroggaBio.",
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
                    src="https://static.igem.wiki/teams/5556/engineering/sc-649-colpcr.webp"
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
                    <b>
                      Figure 1: Colony PCR of <i>E. coli</i> BL21 transformed
                      with a pESC-W-SpyCatcher-649 ligation.
                    </b>{" "}
                    Run using (a) insert-specific primers and (b)
                    backbone-specific primers.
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
          key: "cloning-iter-4",
          dbtl: {
            Design:
              "The cloning troubleshooting described in previous iterations was completed throughout the time during which we were assembling the core constructs required for Cohera to function: pET-28-SpyTag-EhaA, pET-28-SpyCatcher-EhaA, pTwist-Tet-mRuby-TEV-EhaA, pESC-W-SpyCatcher-649, and pESC-L-GFP. Consequently, the construction of these plasmids is described together in this final iteration of our cloning cycles. ",
            Build: (
              <>
              As described in previous iterations, we used the restriction-ligation method of cloning. Inserts were ordered from IDT as gBlock fragments and were amplified by PCR. Backbones were transformed into <i>E. coli</i> DH5a. Cultures of the <i>E. coli</i> were then grown and our plasmid was miniprepped. PCR and miniprep products were purified via spin column-based purification. Both inserts and backbones were then digested with the appropriate restriction enzymes and purified once more before ligation. Ligation reactions were transformed into <i>E. coli</i> DH5a and plated onto selective LB-agar plates.
              </>
            ),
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
          key: "protein-purification-iter-1",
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
                    src="https://static.igem.wiki/teams/5556/engineering/poor-quality-sds-page.webp"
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
                    <b>
                      Figure 2. Inconclusive protein expression Coomassie assay
                      for SpyTag-GFP.{" "}
                    </b>
                       Cell lysates of SpyTag-GFP in BL21 grown at 37 °C, induced with
                       0 mM or induced with 0.5 mM IPTF, and pelleted at 0 hours, 1
                       hour, 2 hours, or one day after induction were loaded onto the
                       SDS-PAGE. Bands possibly corresponding to SpyTag-GFP are visible
                       in the samples induced with 0.5 mM IPTG and pelleted after 1
                       hour, 2 hours, and one day after induction, but are too faint to
                       determine with confidence.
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
          key: "protein-purification-iter-2",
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
          key: "protein-purification-iter-3",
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
                    src="https://static.igem.wiki/teams/5556/results/st-gfp-protein-expr-test.webp"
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
                    <b>
                      Figure 2. Protein expression Coomassie assay of
                      SpyTag-GFP.{" "}
                    </b>
                      SpyTag-GFP in BL21 grown at 37 °C induced with 0 mM, 0.1 mM, or
                      0.5 mM IPTG, collected and lysed at 0 hours or one day after
                      induction, and separated into whole cell and soluble fractions
                      were loaded onto this SDS-PAGE gel. At the expected size of
                      SpyTag-GFP, a concentrated band of protein was present in our
                      induced overnight samples that was not present in the control 0
                      hour or 0 mM IPTG samples, indicating successful protein
                      expression.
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
      title: "Reversibility",
      cycles: [
        {
          name: "Iteration 1 (Sample Health)",
          key: "reversibility-cycle-1",
          dbtl: {
            Design: (
              <>
                After cloning of the constructs necessary for adhesion in{" "}
                <i>E. coli</i>, an initial assay for same-species adhesion
                between strains expressing SpyTag-EhaA and SpyCatcher-EhaA was
                designed based on past literature. The goal of the assay was to
                provide initial confirmation that we were able to successfully
                create same-species aggregates, and to get a feel for testing
                adhesion experiments via confocal microscopy.{" "}
              </>
            ),
            Build: (
              <>
                Fresh cultures of our modified <i>E. coli</i> were inoculated
                from overnight cultures, grown to OD<sub>600</sub> = 0.5, and
                induced with 0.1 mM IPTG. The complementary SpyTag and
                SpyCatcher strains were grown independently for 1 hour
                post-induction to allow time for the proteins to be expressed.
                The cultures were subsequently mixed and incubated for another
                hour to allow for aggregate formation, before being visualized
                under confocal microscopy.
              </>
            ),
            Test: (
              <>
                <p>
                  Fluorescent confocal microscopy results revealed several gaps
                  in our experimental procedure, as there was significant
                  variability in appearance between samples treated identically.
                </p>
                <p>
                  First, some samples contained <i>E. coli</i> that appeared to
                  be highly stressed, as noticeable by deformed morphology or
                  the formation of clumpy aggregates even in negative control
                  samples not expressing SpyTag and SpyCatcher (Figure 3).
                </p>
                <figure className="dbtl-media">
                  {/* NOTE: Replace the src below with your actual asset path (e.g., put a file in /public and reference it as /images/..., or import a file and use that variable) */}
                  <img
                    src="https://static.igem.wiki/teams/5556/engineering/unexpected-aggregates.webp"
                    alt="(placeholder) — replace later"
                    style={{
                      width: "60%",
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
                    <b>
                      Figure 3: Uninduced <i>E. coli</i> displaying aggregation
                      and strange morphology.
                    </b>{" "}
                    Careful examination of our samples revealed that this was
                    due to the drying of the sample on the slide over time. This
                    was evidenced by the accumulation of microbes at the very
                    edges of the sample caused by rapid contraction of the
                    sample post-spreading on the slide.
                  </figcaption>
                </figure>
                <p>
                  Second, we noticed that not all of the samples containing
                  microbes expressing SpyTag and SpyCatcher formed aggregates,
                  with some forming many less assemblies than others. After
                  scanning the entirety of the slide, we realized that the cover
                  slips that we were placing on top of of our samples to
                  compress them into a narrower field of view had the effect of
                  pushing many of the larger bacterial aggregates to the very
                  edges of the slide while leaving individual microbes in the
                  interior of the sample (Figure 4).
                </p>
                {/* https://static.igem.wiki/teams/5556/engineering/cover-slip-microscopy.webp */}
                <figure className="dbtl-media">
                  {/* NOTE: Replace the src below with your actual asset path (e.g., put a file in /public and reference it as /images/..., or import a file and use that variable) */}
                  <img
                    src="https://static.igem.wiki/teams/5556/engineering/cover-slip-microscopy.webp"
                    alt="(placeholder) — replace later"
                    style={{
                      width: "90%",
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
                    <b>Figure 4: <i>E. coli</i> aggregates</b> visualized on (a) the
                    inside of the cover slip and on (b) the outside of the cover
                    slip.
                  </figcaption>
                </figure>
              </>
            ),
            Learn: (
              <>
                <p>
                  Following these initial observations, we made two major
                  changes to our experimental procedure:
                </p>
                <ol>
                  <li>
                    We prepared samples as close as possible to the time of
                    imaging to reduce sample drying and preserve microbe health
                    in a state representative of the experiment.
                  </li>
                  <li>
                    We stopped using cover slips and instead were careful to
                    scan through Z-stacks of our samples to observe microbes at
                    various depths. This prevented larger aggregates from being
                    pushed out of our view.
                  </li>
                </ol>
              </>
            ),
          },
        },
        {
          name: (
            <>
              Iteration 2 (<i>E. coli</i>-<i>E. coli</i> Aggregate Size
              Modulation)
            </>
          ),
          key: "reversibility-cycle-2",
          dbtl: {
            Design: (
              <>
                A range of induction conditions varying inducer concentration
                and induction time was selected to be tested to explore the
                space of <i>E. coli</i>-<i>E. coli</i> aggregates we could
                create. By this process, we aimed to establish baseline
                conditions for future experiments.
              </>
            ),
            Build: (
              <>
                <i>E. coli</i> cultures were induced at OD<sub>600</sub> = 0.5
                with an IPTG concentration of 0.01 mM, 0.1 mM, or 1 mM. They
                were then grown independently for 1 hour before being mixed with
                the complementary partner strain. The subsequent mixing time
                before imaging was also varied.
              </>
            ),
            Test: (
              <>
                <p>
                  Visual inspection of our samples showed that increasing either
                  the inducer concentration or the mixing time generally
                  increased average aggregate size.
                </p>
                {/* https://static.igem.wiki/teams/5556/results/e-coli-aggregation.webp */}
                <figure className="dbtl-media">
                  {/* NOTE: Replace the src below with your actual asset path (e.g., put a file in /public and reference it as /images/..., or import a file and use that variable) */}
                  <img
                    src="https://static.igem.wiki/teams/5556/results/e-coli-aggregation.webp"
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
                    <b>
                      Figure 5. Composite red fluorescence and bright-field of
                      cleavage assay microscopy image.
                    </b>{" "}
                    (a) 60× magnification. Uninduced SpyTag-EhaA in BL21 and
                    SpyCatcher-EhaA in BL21 demonstrates no aggregation of E.
                    coli. (b) 100× magnification. SpyTag-EhaA in BL21 and
                    SpyCatcher-EhaA in BL21 induced with 0.1 mM IPTG
                    demonstrates aggregation of E. coli. (c) 100× magnification.
                    SpyTag-EhaA in BL21 and SpyCatcher-EhaA in BL21 induced with
                    1.0 mM IPTG demonstrates large aggregations of E. coli.
                  </figcaption>
                </figure>
              </>
            ),
            Learn:
              "The combination of induction with 0.1 mM of IPTG, 1 h independent growth after induction, and 1 h mixing was selected as it formed aggregates of appropriate sizes to be used in downstream experiments. While varying the parameters allowed us to make bigger aggregates, the extra time and/or inducer required was deemed unnecessary for validation of further aspects of our system.",
          },
        },
        {
          name: "Iteration 3 (Initial GFP-RFP Assay Testing)",
          key: "reversibility-cycle-3",
          dbtl: {
            Design:
              "We wanted to have a way of evaluating the activity of our membrane-bound TEV protease that was not just breaking apart cellular assemblies in order to be able to troubleshoot this individual component of our collection and to be able to more easily quantify its performance. To fulfill this purpose, we adapted a cleavage assay from past literature involving incubating our protease with a substrate containing the protease recognition sequence. We started by experimenting with the amounts of protease and substrate used in the reaction to determine optimal assay conditions.",
            Build: (
              <>
                A GFP-RFP fusion protein containing a TEV recognition sequence
                in the linker region between the two fluorescent proteins was
                recombinantly expressed and purified from BL21 <i>E. coli</i>.
                This protein was incubated with different amounts of pure TEV
                protease, and the reaction contents were then analyzed via
                poly-acrylamide gel electrophoresis.{" "}
              </>
            ),
            Test: (
              <>
                The cleavage reactions were run on an SDS-PAGE gel, and protein
                bands were subsequently visualized via Coomassie staining
                (Figure 6).
                <figure className="dbtl-media">
                  {/* NOTE: Replace the src below with your actual asset path (e.g., put a file in /public and reference it as /images/..., or import a file and use that variable) */}
                  <img
                    src="https://static.igem.wiki/teams/5556/results/gfp-rfp-soluble-tev.webp"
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
                    <b>
                      Figure 6. An SDS-PAGE gel loaded with GFP-RFP samples with
                      varying volumes of soluble TEV ordered from NEB.
                    </b>{" "}
                    The mass of GFP-RFP is 56 kDa, while the mass of both GFP and
                RFP are approximately 27 kDa. Samples of GFP-RFP with as little
                as 0.1uL of TEV protease added demonstrate successful
                recognition and cleavage of TEV recognition sites.
                  </figcaption>
                </figure>
              </>
            ),
            Learn:
              "Using pure TEV protease allowed us to confirm the functionality of the assay as a way of evaluating protease activity. Further, there were noticeably different levels of substrate cleavage throughout the range of protease amounts we tested in our reaction, confirming that the amount of substrate we used was sufficient to distinguish between different protein concentrations and was not simply completely cleaved in all cases. ",
          },
        },
        {
          name: "Iteration 4 (Membrane-Bound TEV Protease Testing)",
          key: "reversibility-cycle-4",
          dbtl: {
            Design: (
              <>
              As an intermediate checkpoint in our journey to show that a protease-based system was able to dismantle cellular assemblies formed with our surface-displayed adhesion proteins, we evaluated our ability to cleave the bonds between our microbes with purified TEV protease not bound to any specific cells. We also wanted to make sure that our <i>E. coli</i> did not exhibit a significant stress response when grown in a buffer optimized for TEV protease activity.
              </>
            ),
            Build: (
              <>
              Assemblies of <i>E. coli</i> were formed as determined in previous DBTL cycle iterations. They were then washed and resuspended in TEV protease buffer, and were incubated with pure TEV protease before confocal imaging. The time delay between mixing of cultures and the addition of protease was varied to allow for the formation of different sized structures before cleavage.
              </>
            ),
            Test: (
              <>
                Microscopy images showed that the mixed samples with TEV
                protease added were essentially identical to negative controls
                containing uninduced <i>E. coli</i>, while negative controls
                still formed sizable assemblies (Figure 7).
                <figure className="dbtl-media">
                  {/* NOTE: The src below is updated to your provided image link */}
                  <img
                    src="https://static.igem.wiki/teams/5556/engineering/tev-ehaa-cleavage-success.webp"
                    alt="TEV-EhaA cleavage success microscopy"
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
                    <b>Figure 7: Composite red fluorescence and bright-field
                    microscopy image of TEV-EhaA cleavage assay; 100×
                    magnification.</b>{" "}
                    (a) SpyCatcher-EhaA and SpyTag-EhaA in BL21 induced with 0.1 mM
                IPTG without TEV protease added showed aggregation of bacteria.
                (b) SpyCatcher-EhaA and SpyTag-EhaA in BL21 induced with 0.1 mM
                IPTG incubated with 5 μL soluble TEV protease for 1 hour 45
                minutes showed no aggregation of bacteria.
                  </figcaption>
                </figure>
              </>
            ),
            Learn:
              "The fact that aggregates were present in none of the samples incubated with TEV protease, regardless of the mixing time before the protease was added, confirmed that we were able to dismantle assemblies even after they had grown to a significant size. In particular, accessibility of the TEV cleavage site in the linker region of our proteins was not a problem, validating our initial fusion designs.",
          },
        },
        {
          name: "Iteration 5 (Inducible TEV Testing via GFP-RFP Assay)",
          key: "reversibility-cycle-5",
          dbtl: {
            Design:
              "We applied the cleavable GFP-RFP assay developed in an earlier iteration to our inducible membrane-bound TEV protease to confirm its functionality and assay its activity relative to its pure counterpart.",
            Build: (
              <>
              Expression of our TEV fusion protein in <i>E. coli</i> was induced with anhydrotetracycline (aTc). Cells were grown 1.5 h post-induction before being harvested, washed, and resuspended in TEV protease buffer supplemented with aTc. Set amounts of cells were then used in a GFP-RFP cleavage assay. After incubation, the cells were pelleted out of solution and the supernatant was analyzed via SDS-PAGE.
              </>
            ),
              Test: (
              <>
                The supernatant collected from the cleavage reactions was run on
                an SDS-PAGE gel, and protein bands were subsequently visualized
                via Coomassie staining (Figure 8).{" "}
                <figure className="dbtl-media">
                  {/* NOTE: The src below is updated to your provided image link */}
                  <img
                    src="https://static.igem.wiki/teams/5556/results/gfp-rfp-tev-ehaa-sds-page.webp"
                    alt="SDS-PAGE of GFP/RFP TEV EhaA cleavage results"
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
                    <b>
                      Figure 8. An SDS-PAGE gel loaded with GFP-RFP samples
                      cleaved by induced TEV-EhaA.
                    </b>{" "}
                    TEV-EhaA in BL21 cultures were either induced with 100 ng/mL aTc
                or not induced, then incubated for 1 hour and diluted to OD 0.1,
                OD 0.5, or OD 1.0. GFP-RFP were added into all TEV-EhaA in BL21
                cultures and run through an SDS-PAGE gel in addition to pure
                GFP-RFP. Bands at 27 kDa corresponding to the size of cleaved
                GFP-RFP were observed for GFP-RFP added to TEV-EhaA in BL21 with
                OD 0.5 and OD 1.0.
                  </figcaption>
                </figure>
              </>
            ),
            Learn: (
              <>
                Our inducible protease showed significant cleavage of the target
                substrate, especially at higher cell densities. This established
                that our protein was correctly inserted into and active in the{" "}
                <i>E. coli</i> outer membrane, and indicated that we were ready
                to test our system on cellular assemblies.
              </>
            ),
          },
        },
        {
          name: "Iteration 6 (TEV Activity in LB vs TEV Buffer)",
          key: "reversibility-cycle-6",
          dbtl: {
            Design:
              "Previous tests confirmed that both our pure and our membrane-bound proteases were active in a preset TEV protease reaction buffer, but we were curious as to how these proteins would perform in a more natural medium for our microbes, such as LB broth. We therefore decided to rerun our previous cleavage assays using LB instead of TEV buffer, and compare target cleavage in both cases.",
            Build:
              "We ran cleavage reactions with both pure and inducible TEV protease as described in earlier iterations, but this time using both TEV buffer and LB as media. The amount of protease/cells to use was selected to match a reaction condition which had yielded significant but not complete cleavage of the substrate. This allowed us to better compare the performance of our proteases in both solutions, as there was room for us to observe them performing better and worse in LB.",
            Test: (
              <>
                The results of the cleavage reactions were run on an SDS-PAGE
                gel, and protein bands were subsequently visualized via
                Coomassie staining (Figure 9).
                <figure className="dbtl-media">
                  {/* NOTE: The src below is updated to your provided image link */}
                  <img
                    src="https://static.igem.wiki/teams/5556/results/gfp-rfp-tev-lb-cleavage-sds-page.webp"
                    alt="SDS-PAGE of GFP/RFP TEV LB cleavage"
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
                    <b>
                      Figure 9. An SDS-PAGE gel loaded with GFP-RFP samples
                      cleaved in TEV buffer or LB broth.
                    </b>{" "}
                    GFP-RFP cleaved with membrane-bound TEV protease in LB broth and
                in TEV buffer show significant amounts of proteins at 27 kDa
                compared with GFP-RFP samples that were not cleaved with TEV
                protease, indicating successful cleavage of GFP-RFP by
                membrane-bound TEV protease in both reducing and non-reducing
                environments.
                  </figcaption>
                </figure>
              </>
            ),
            Learn:
              "To our moderate surprise, our proteases performed quite well in LB despite the media not being adapted to optimize protein activity. These results led us to simply use LB in future assays involving dismantling of cellular assemblies to avoid any possible complications due to our microbes reacting adversely to an inhospitable buffer composition.",
          },
        },
        {
          name: "Iteration 7 (Assembly Dismantling with Inducible TEVp)",
          key: "reversibility-cycle-7",
          dbtl: {
            Design: (
              <>
                The next step was to finally evaluate whether our inducible TEV
                protease was able to dismantle <i>E. coli</i> aggregates, just
                as we did with the purified TEV protease. For this, we elected
                to induce expression of the protease in cultures containing
                pre-formed aggregates. We did not deem it necessary to transfer
                the cells to any TEV-specific buffer based on promising cleavage
                assay results in LB.
              </>
            ),
            Build: (
              <>
                Assemblies of <i>E. coli</i> were formed as determined in
                previous DBTL cycle iterations. After a predetermined mixing
                time delay, the cultures were spiked with aTc to induce
                expression of the membrane-bound protease. The time delay
                between mixing of cultures and the induction of the protease was
                varied to allow for the formation of different sized structures
                before cleavage.
              </>
            ),
            Test: (
              <>
                Microscopy images showed that the mixed samples with
                membrane-bound TEV protease induced were essentially identical
                to negative controls containing uninduced <i>E. coli</i>, while
                positive controls still formed sizable assemblies (Figure 10).
                <figure className="dbtl-media">
                  {/* NOTE: The src below is updated to your provided image link */}
                  <img
                    src="https://static.igem.wiki/teams/5556/results/gfp-rfp-inducible-tev-microscopy.webp"
                    alt="GFP/RFP inducible TEV microscopy"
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
                    <b>
                      Figure 10: Composite red fluorescence and bright-field
                      microscopy image of the cleavage assay between the
                      cotransformed SpyCatcher-EhaA and TEV-EhaA BL21 mixed with
                      SpyTag-EhaA BL21; 100× magnification. 
                    </b>{" "}
                     (a) <i>E. coli</i> expressing TEV-EhaA shows a lack of
                aggregates compared to (b) the sample not expressing the
                protease, and is very similar to (c) the uninduced negative
                control.
                  </figcaption>
                </figure>
                
              </>
            ),
            Learn:
              "This latest experiment confirmed that our inducible TEV protease was able to cleave bonds between cells in aggregates of various sizes, and in regular LB media. This completed proof of concept for the reversibility section of our project.",
          },
        },
        {
          name: "Iteration 8 (TEVp Activity Decay)",
          key: "reversibility-cycle-8",
          dbtl: {
            Design:
              "Beyond showing that our membrane-bound protease was able to fulfill the reversibility objective of our project, we wanted to show that we could close the loop and reform new aggregates between the same cells after cleavage. An intermediate experiment was designed to investigate for how long our inducible protease remains active in the outer membrane after its inducer, aTc, is removed from the microbes’ media. The GFP-RFP cleavable substrate, added at set increments of time after the inducer was removed, was used as an indicator of protease activity. ",
            Build: (
              <>
                We induced expression of our protease in <i>E. coli</i> with aTc
                and grew our cells for 1.5 h after induction. We then harvested
                our cells and washed them several times with sterile water to
                remove aTc. The cells were then split into several test tubes,
                and purified GFP-RFP was added to each tube after a different
                time delay had passed since washing. After incubation, the cells
                were pelleted out of solution and the supernatant was analyzed
                via SDS-PAGE.
              </>
            ),
            Test: (
              <>
                The supernatants were run on an SDS-PAGE gel, and protein bands
                were subsequently visualized via Coomassie staining (Figure 11).
                <figure className="dbtl-media">
                  {/* NOTE: The src below is updated to your provided image link */}
                  <img
                    src="https://static.igem.wiki/teams/5556/engineering/tev-ehaa-induction-time-assay.webp"
                    alt="TEV–EhaA induction time course assay"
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
                    <b>
                      Figure 11: An SDS-PAGE gel of GFP-RFP cleavage assay for
                      induction of TEV-EhaA production at different times from
                      induction of SpyTag-EhaA and SpyCatcher-EhaA productions.
                    </b>{" "}
                    No significant difference was observed.
                  </figcaption>
                </figure>
              </>
            ),
            Learn: (
              <>
                We learnt that our membrane-bound TEV protease’s activity does
                seem to decay over time, but not as drastically as we expected.
                We reasoned that the reason for this lack of significant change
                in visible activity was likely due to the fact that we conducted
                our reaction in a buffer optimized for protease activity and we
                let the reaction run for a very long period of time (overnight).
                We decided to still try reforming <i>E. coli</i> aggregates
                post-cleavage in LB buffer and see if our protease interfered
                significantly or not.
              </>
            ),
          },
        },
        {
          name: "Iteration 9 (Aggregate Reformation)",
          key: "reversibility-cycle-9",
          dbtl: {
            Design:
              "The capacity for our cells to form new bonds with each other after having an initial set of bonds cleaved was assayed by washing the inducer for our protease out of the cell media and re-inducing the expression of our adhesion proteins. A time delay was enforced between re-induction and imaging, corresponding to the delay between removal of aTc and inactivation of protease activity determined in previous iterations.",
            Build: (
              <>
                Assemblies of <i>E. coli</i> were formed and dismantled as
                determined in previous DBTL cycle iterations. Our cells were
                then harvested and washed thrice to remove aTc before being
                resuspended in fresh media containing IPTG. The cultures were
                then incubated for 1.5 h before imaging.
              </>
            ),
            Test: (
              <>
                Confocal imaging showed the presence of aggregates in our
                experimental sample (Figure 12).
                <figure className="dbtl-media">
                  {/* NOTE: The src below is updated to your provided image link */}
                  <img
                    src="https://static.igem.wiki/teams/5556/results/reformation-microscopy.webp"
                    alt="TEV–EhaA induction time course assay"
                    style={{
                      width: "60%",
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
                    <b>
                      Figure 12. Composite red fluorescence and bright-field
                      microscopy image of aggregate reformation; 100×
                      magnification.{" "}
                    </b>
                    <i>E. coli</i> BL21 were co-transformed with SpyTag-EhaA or
                SpyCatcher-EhaA under an IPTG-inducible promoter and TEV-EhaA
                under an anhydrotetracycline (aTc) promoter. (a) E. coli which
                were not induced with IPTG exhibited no aggregation. (b) E. coli
                which were induced with IPTG formed E. coli aggregations. (c) E.
                coli which were induced with IPTG and subsequently induced with
                aTc to express TEV-EhaA exhibited no E. coli aggregation. (d) E.
                coli which were induced with IPTG, induced with aTc to express
                TEV-EhaA, and then reinduced with IPTG exhibited E. coli
                aggregation similar to pre-aTc induction.
                  </figcaption>
                </figure>
              </>
            ),
            Learn:
              "Our validation of the protease-mediated reversibility aspect of our project culminated in the confirmation that we could regenerate bonds between cells that had previously been linked and separated, cementing our claim that Cohera provides a controllable and complete platform for robust yet tunable engineered cell-cell adhesion.",
          },
        },
      ],
    },
    // 4th category
    {
      id: 4,
      title: "Inter-Species Adhesion",
      description: "",
      cycles: [
        {
          name: (
            <>
              Iteration 1: Initial <i>E. coli</i>-<i>S. cerevisiae</i> Mixing
            </>
          ),
          key: "clicking-cycle-1",
          dbtl: {
            Design: (
              <>
                After cloning of the constructs necessary for adhesion in{" "}
                <i>S. cerevisiae</i>, an experiment very similar to the one in
                which <i>E. coli</i>-only assemblies were formed was designed to
                assay for the formation of inter-species aggregates. We decided
                to replicate the exact same experimental conditions as for the{" "}
                <i>E. coli</i> assays for this initial trial, only replacing the
                SpyCatcher-containing <i>E. coli</i> strain with a strain of{" "}
                <i>S. cerevisiae</i> displaying the same protein.
              </>
            ),
            Build: (
              <>
                <i>E. coli</i> cultures were induced with 0.1 mM IPTG and grown
                independently for 1 h after induction. Protein expression was
                induced in <i>S. cerevisiae</i> cultures containing the
                pESC-W-SpyCatcher-649 plasmid by transferring the cells from
                glucose media into galactose media and growing overnight. The
                two microbes were then mixed in equal volumes and incubated
                before imaging.
              </>
            ),
            Test: (
              <>
                Confocal imaging revealed that the concentrations of our
                microbes in solution was much too high to allow proper
                conclusions to be reached. There were too many <i>E. coli</i>{" "}
                cells to tell whether any of them were adhered to any of our
                yeast, and there were so many yeast cells in the field of view
                that they seemed to be forming aggregates with themselves
                (Figure 13).
                <figure className="dbtl-media">
                  {/* NOTE: The src below is updated to your provided image link */}
                  <img
                    src="https://static.igem.wiki/teams/5556/results/st-ehaa-sc-649-microsccopy.webp"
                    alt="SpyTag-EhaA / SpyCatcher-EhaA microscopy — SC649"
                    style={{
                      width: "60%",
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
                    <b>
                      Figure 13: Fluorescence and bright-field microscopy image
                      for <i>S. cerevisiae</i>-<i>E. coli</i> clicking assay;
                      100× magnification.
                    </b>{" "}
                    <i>S. cerevisiae</i> was induced in SC/galactose media for 1 day
                and mixed with <i>E. coli</i> induced with 0.1 mM IPTG. No
                adhesion between members of different microbial species was
                observed, and <i>S. cerevisiae</i> cells exhibited
                self-aggregation.
                  </figcaption>
                </figure>
              </>
            ),
            Learn: (
              <>
                As was the case when we first tested <i>E. coli</i>-only
                aggregates, this initial experiment flagged several issues that
                needed to be addressed before being able to properly experiment
                with mixed species aggregates. Our microbes definitely needed to
                be diluted before mixing. In addition, although it was hard to
                tell because of the density of cells in the field of view, our
                results raised concerns about our yeast aggregating to itself.
              </>
            ),
          },
        },
        {
          name: (
            <>
              Iteration 2: Assaying for <i>S. cerevisiae</i> Aggregation
            </>
          ),
          key: "clicking-cycle-2",
          dbtl: {
            Design:
              "To determine whether the aggregation between yeast observed in our first iteration was caused by the expression of our protein, we decided to grow and image different strains of yeast under similar conditions, and see if our modified strain showed any notable differences in terms of aggregation.",
            Build: (
              <>
                An unmodified CEN.PK2 strain of <i>S. cerevisiae</i> was grown
                in YPD media, while our modified strain containing both the
                pESC-W-SpyCatcher-649 plasmid and the pESC-L-GFP plasmid was
                grown in both YPD and selective media.{" "}
              </>
            ),
            Test: (
              <>
                Undiluted samples of all yeast cultures and diluted samples of
                our modified yeast strain were imaged (Figure 14).
                <figure className="dbtl-media">
                  {/* NOTE: The src below is updated to your provided image link */}
                  <img
                    src="https://static.igem.wiki/teams/5556/engineering/diluted-undiluted-yeast.webp"
                    alt="Diluted vs Undiluted Yeast Microscopy"
                    style={{
                      width: "80%",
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
                    <b>
                      Figure 14: Dilutions of modified and unmodified{" "}
                      <i>S. cerevisiae</i>.{" "}
                    </b>            
                      (a) Modified, undiluted. (b) Modified, diluted. (c) Unmodified,
                undiluted. (d) Unmodified, diluted.
                  </figcaption>
                </figure>
              </>
            ),
            Learn:
              "Comparing images of different yeast strains revealed that the aggregation did not seem to be a phenomenon occurring only in our modified yeast. In addition, the aggregates were smaller in both size and number in the dilutions we imaged. This led us to conclude that aggregation was simply induced by the great cell density of our yeast rather than any interactions caused by our proteins. ",
          },
        },
        {
          name: (
            <>
              Iteration 3: Initial <i>S. cerevisiae</i>-<i>E. coli</i> Mixing,
              Take 2
            </>
          ),
          key: "clicking-cycle-3",
          dbtl: {
            Design: (
              <>
                The experiment described in Iteration 1 was re-run, this time
                with dilutions of both our <i>E. coli</i> and our{" "}
                <i>S. cerevisiae</i>. Our objective was to see if we could
                observe the formation of assemblies using a more dilute sample.
                In addition, different induction conditions for our yeast were
                attempted, changing both induction media and induction duration.
              </>
            ),
            Build: (
              <>
                <i>E. coli</i> cultures were induced as described in previous
                iterations. <i>S. cerevisiae</i> cultures were induced using
                either galactose or galactose-raffinose media, and induction was
                allowed to proceed for up to 96 h.{" "}
              </>
            ),
            Test: (
              <>
                Samples were imaged via confocal microscopy (Figure 15).
                <figure className="dbtl-media">
                  {/* NOTE: The src below is updated to your provided image link */}
                  <img
                    src="https://static.igem.wiki/teams/5556/engineering/bacteria-yeast-ratios.webp"
                    alt="Bacteria to Yeast Ratio Microscopy"
                    style={{
                      width: "80%",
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
                    <b>Figure 15. Fluorescence microscopy images</b> of (a) 1:1
                    induced <i>S. cerevisiae</i> to induced <i>E. coli</i>, (b)
                    1:1 induced <i>S. cerevisiae</i> to uninduced <i>E. coli</i>
                    , (c) 5:1 induced <i>S. cerevisiae</i> to induced {""}
                    <i>E. coli</i>, (d) 5:1 induced <i>S. cerevisiae</i> to
                    uninduced <i>E. coli</i>. All conditions lacked evidence of
                    intercellular adhesion between <i>E. coli</i> and{" "}
                    <i>S. cerevisiae</i>.
                  </figcaption>
                </figure>
              </>
            ),
            Learn: (
              <>
                Dilutions significantly aided in the analysis of the images we
                collected. Unfortunately, we were unable to unambiguously
                confirm adhesion between our microbes in any of our experiments.
                We determined that we needed a way to confirm proper expression
                and functionality of the SpyCatcher displayed on our yeast, as
                we knew the SpyTag displayed on <i>E. coli</i> worked from
                previous bacteria-only aggregation experiments.
              </>
            ),
          },
        },
        {
          name: (
            <>
              Iteration 4: Confirming Protein Expression in <i>S. cerevisiae</i>
            </>
          ),
          key: "clicking-cycle-4",
          dbtl: {
            Design:
              "Before proceeding any further, we decided to check for proper protein expression in our yeast via Western blot using the FLAG tag we included in the design of our fusion protein. Since our protein is covalently anchored to the cell wall, we decided to analyze all fractions resulting from yeast cell lysis, reasoning that our protein might only be found in the insoluble fraction.",

            Build: (
              <>
                <i>S. cerevisiae</i> cultures were grown and protein expression
                was induced using galactose-raffinose media. Cells were grown
                for 3 days before being mechanically lysed with glass beads. The
                lysate was fractionated by centrifugation, and the insoluble
                fraction was resuspended in 8M urea.
              </>
            ),
            Test: (
              <>
                The different lysate fractions were run in an SDS-PAGE gel
                before being transferred onto a nitrocellulose membrane for
                Western blot analysis (Figure 16).
                <figure className="dbtl-media">
                  {/* NOTE: The src below has been updated to your provided image link */}
                  <img
                    src="https://static.igem.wiki/teams/5556/results/sc-649-western-blot.webp"
                    alt="Western blot for SC-649 samples"
                    style={{
                      width: "80%",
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
                    <b>
                      Figure 16: Western blot nitrocellulose membrane loaded
                      with samples of lysed SpyCatcher-649 in CEN.PK2 and lysed
                      pESC-W in CEN.PK2 and anti-FLAG antibodies.{" "}
                    </b>
                    Anti-FLAG antibodies on the membrane should adhere to the FLAG
                tag present on SpyCatcher-649, however, all samples presented
                bands around 100 kDa regardless of whether pESC-W-SpyCatcher-649
                was transformed into the cell samples.
                  </figcaption>
                </figure>
              </>
            ),
            Learn: (
              <>
                The Western blot revealed that our protein was in fact being
                expressed in our yeast, removing lack of expression as a
                possible variable influencing the success of our assays.
                Unexpectedly, our protein was quite visible in the soluble
                fraction of our cell lysate. This suggested possible issues with
                membrane localization, as if our protein was properly anchored
                to the cell wall it should be found predominantly in the
                insoluble fraction. However, it is to be expected that some of
                our protein is found in the cell, so this experiment did not
                provide definitive proof that localization was the issue. We
                needed further assays to determine whether or not this was the
                problem preventing adhesion between our microbes. Even more
                strangely, there was a band present at the height of our desired
                protein in our negative control, which consisted of{" "}
                <i>S. cerevisiae</i> transformed with the empty pESC-W backbone.
                We hypothesized that the negative control might have been
                contaminated at some point with our transformed sample, and
                decided to proceed for now with investigating the issue of
                surface display.
              </>
            ),
          },
        },
        {
          name: (
            <>
              Iteration 5: SpyTag-GFP on <i>E. coli</i>
            </>
          ),
          key: "clicking-cycle-5",
          dbtl: {
            Design: (
              <>
                A SpyTag-GFP fusion protein was previously developed and used in
                the laboratory of Dr. Mark Howarth to quantify the binding
                kinetics of the original SpyTag and SpyCatcher proteins with
                each other. We decided to make use of this protein to test the
                activity of our membrane-displayed SpyCatcher proteins. We first
                tested the validity of this method on SpyCatcher displayed on{" "}
                <i>E. coli</i> as a positive control, since we were confident
                that this protein was properly displayed from our work forming{" "}
                <i>E. coli</i>-only assemblies.
              </>
            ),
            Build: (
              <>
                A vector containing SpyTag-GFP was cloned into <i>E. coli</i>{" "}
                BL21, and the protein was recombinantly expressed and purified.{" "}
                <i>E. coli</i> expressing SpyCatcher-EhaA was then grown and
                induced with IPTG. After induction, the cells were incubated
                with purified SpyTag-GFP for up to 2 h before being harvested
                and washed to remove unbound protein.{" "}
              </>
            ),
            Test: (
              <>
                The microbes were imaged using fluorescent confocal microscopy
                to try and detect a fluorescent signal from SpyTag-GFP adhered
                to the cells (Figure 17).
                <figure className="dbtl-media">
                  {/* NOTE: The src below is replaced by your image link */}
                  <img
                    src="https://static.igem.wiki/teams/5556/results/sc-ehaa-st-gfp.webp"
                    alt="SC EhaA, SpyTag-GFP microscopy"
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
                    <b>
                      Figure 17. Composite green fluorescence and bright-field
                      microscopy images; 100× magnification.
                    </b>{" "}
                    (a) SpyCatcher-EhaA in BL21 induced with IPTG which has
                    formed bonds with SpyTag-GFP. SpyTag-GFP, the location of
                    which is identified by green fluorescence, was only present
                    where E. coli is located. (b) SpyCatcher-EhaA in BL21
                    induced with IPTG without SpyTag-GFP added. (c)
                    SpyCatcher-EhaA in BL21 not induced with IPTG with
                    SpyTag-GFP added.
                  </figcaption>
                </figure>
              </>
            ),
            Learn: (
              <>
                A relatively faint but clear signal was detected in samples
                incubated with SpyTag-GFP, and the signal was not present in the
                negative controls. This confirmed that our assay worked and
                could be used to assay for functional surface-displayed
                SpyCatcher.
              </>
            ),
          },
        },
        {
          name: (
            <>
              Iteration 6: SpyTag-GFP on <i>S. cerevisiae</i>
            </>
          ),
          key: "clicking-cycle-6",
          dbtl: {
            Design: (
              <>
                Following successful validation of the SpyTag-GFP assay on{" "}
                <i>E. coli</i>, we proceeded to apply the same experimental
                procedure to our modified <i>S. cerevisiae</i> cells to test for
                the presence of SpyCatcher on the cell surface.{" "}
              </>
            ),
            Build: (
              <>
                Our modified <i>S. cerevisiae</i> was grown and protein
                expression was induced using galactose-raffinose media over a
                period of 48-72 h. A similar cell:SpyTag-GFP protein ratio as
                used in the <i>E. coli</i> experiment was used with the{" "}
                <i>S. cerevisiae</i> cells. After up to 2 h of incubation with
                the purified protein, the yeast cells were harvested and washed
                before imaging.
              </>
            ),
            Test: (
              <>
                The microbes were imaged using fluorescent confocal microscopy
                to try and detect a fluorescent signal from SpyTag-GFP adhered
                to the cells (Figure 18).
                <figure className="dbtl-media">
                  {/* NOTE: The src below is updated to your provided image link */}
                  <img
                    src="https://static.igem.wiki/teams/5556/results/sc-649-st-gfp.webp"
                    alt="SC-649 + SpyTag-GFP microscopy"
                    style={{
                      width: "80%",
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
                    <b>
                      Figure 18: Fluorescence and bright-field microscopy image
                      for SpyCatcher-649 in CEN.PK2 and ST-GFP clicking assay;
                      100× magnification.
                    </b>{" "}
                    (a) SpyCatcher-649 in CEN.PK2 induced in SC/galactose media
                    and (b) SpyCatcher-649 in CEN.PK2 without galactose
                    induction were incubated for 2 days.
                  </figcaption>
                </figure>
              </>
            ),
            Learn: (
              <>
                The lack of signal from our yeast cells under confocal
                microscopy further cemented our suspicion that something was
                going wrong with the surface localization of our protein.
                However, given that the signal in the positive control we
                previously ran with <i>E. coli</i> cells was relatively faint,
                we reasoned that it was still possible that other factors were
                influencing the success of the assay, such as insufficient
                amounts of purified protein. We decided to try and develop a
                different kind of assay to provide more evidence for our
                hypothesis.{" "}
              </>
            ),
          },
        },
        {
          name: <>Iteration 7: TEV Cleavage Assay</>,
          key: "clicking-cycle-7",
          dbtl: {
            Design: (
              <>
                As an additional test for surface-localization of our SpyCatcher
                protein, we decided to incubate <i>S. cerevisiae</i> expressing
                SpyCatcher with pure TEV protease. Given that we modified our
                fusion protein to include a TEV cleavage site between the
                membrane anchor domain and the Spy protein, we should be able to
                cleave off just the SpyCatcher portion with TEV protease.
                Conveniently, this is also the section of the protein that
                contains the FLAG tag. The results of this assay can then be
                studied by immunoblotting to see if there is a shift in the size
                of the detected protein indicating successful cleavage.
              </>
            ),
            Build: (
              <>
                Our modified <i>S. cerevisiae</i> was grown and protein
                expression was induced using galactose-raffinose media over a
                period of 48-72 h. The cells were then harvested and resuspended
                in TEV protease buffer. Pure TEV protease was added to part of
                the sample, and the rest was conserved as a negative control.
                The samples were then incubated for several hours with mild
                agitation.
              </>
            ),
            Test: (
              <>
                In addition to fractionated yeast cell lysate, the media the
                cells were incubated in was also analyzed via Western blot
                (Figure 19).
                <figure className="dbtl-media">
                  {/* NOTE: The src below is updated to your provided image link */}
                  <img
                    src="https://static.igem.wiki/teams/5556/results/sc-649-tev-westernblot.webp"
                    alt="SC-649 TEV Western Blot"
                    style={{
                      width: "80%",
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
                    <b>
                      Figure 19: Western Blot nitrocellulose membrane with
                      anti-FLAG antibodies loaded with samples of lysed
                      SpyCatcher-649 in CEN.PK2 with and without TEV protease
                      from NEB added.
                    </b>{" "}
                    Samples of SpyCatcher-649 in CEN.PK2 in which TEV protease
                    were added presented bands at 100 kDa, around the size of
                    negative controls without TEV protease, instead of at the
                    expected size of SpyCatcher cleaved from the 649 stalk at 12
                    kDa.
                  </figcaption>
                </figure>
              </>
            ),
            Learn: (
              <>
                The lack of a downshifted band in any of the lanes corresponding
                to our experimental sample further suggested that there was a
                problem with the surface display of our protein. Since we were
                out of simple tools to troubleshoot this issue further, we opted
                to switch our focus to attempting adhesion using the Aga-based
                membrane display system instead.
              </>
            ),
          },
        },
        {
          name: <>Iteration 8: Cloning of Aga-based Constructs</>,
          key: "clicking-cycle-8",
          dbtl: {
            Design: (
              <>
                As the assays we ran using our pESC-W-SpyCatcher-649 construct
                were unsuccessful, we designed and assembled a vector using the
                Aga display system to present SpyCatcher as an alternative
                option.
              </>
            ),
            Build: (
              <>
                The pYD1 backbone containing the Aga2 protein necessary for
                surface display was graciously donated to us by Dr. Cestari of
                McGill University. SpyTag and SpyCatcher inserts were ordered as
                gBlocks from IDT and amplified via PCR. Our final construct was
                then assembled via restriction-ligation cloning.
              </>
            ),
            Test: (
              <>
                Our transformations were screened via colony PCR and diagnostic
                digest before being sent for sequencing.
              </>
            ),
            Learn: (
              <>
                Whole-plasmid sequencing confirmed that we successfully cloned
                our desired plasmid. With our new construct assembled and
                validated, we were ready to transform it into{" "}
                <i>S. cerevisiae</i> to make a new attempt at our adhesion
                assays.
              </>
            ),
          },
        },
        {
          name: (
            <>
              Iteration 9: Aga-based <i>S. cerevisiae</i>-<i>S. cerevisiae</i>{" "}
              Adhesion Assay
            </>
          ),
          key: "clicking-cycle-9",
          dbtl: {
            Design: (
              <>
                After successful cloning of the new constructs encoding SpyTag
                and SpyCatcher surface-displayed via the Aga system, we decided
                to run an intermediate test consisting in creating{" "}
                <i>S. cerevisiae</i>-only aggregates before jumping in to
                yeast-bacteria adhesion.
              </>
            ),
            Build: (
              <>
                <i>S. cerevisiae</i> EBY100 cultures were grown and protein
                expression was induced using galactose-raffinose media. Samples
                expressing complementary SpyTag and SpyCatcher fusion proteins
                were then mixed and incubated together for 1h30min.
              </>
            ),
            Test: (
              <>
                Samples were imaged via confocal microscopy.
                <figure className="dbtl-media">
                  <img
                    src="https://static.igem.wiki/teams/5556/results/yeast-aga-microscopy.webp"
                    alt="Yeast Aga display microscopy"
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
                    <b>
                      Figure 20. Bright field microscopy image for SpyTag-Aga2
                      and SpyCatcher-Aga2 in <i>S. cerevisiae</i>; 100x
                      magnification.{" "}
                    </b>
                    (a) (b) Uninduced SpyTag-Aga2 and SpyCatcher-Aga2 in{" "}
                    <i>S. cerevisiae</i> demonstrated little aggregation.
                  </figcaption>
                </figure>
              </>
            ),
            Learn: (
              <>
                We were very excited to observe significant aggregates in our
                experimental samples, and next to none in our negative control.
                This was a clear result indicating that our proteins were
                successfully expressed, membrane localized, and functional! We
                were ready to return to mixed species aggregation experiments.
              </>
            ),
          },
        },
        {
          name: <>Iteration 10: Aga-based Adhesion Assay</>,
          key: "clicking-cycle-10",
          dbtl: {
            Design: (
              <>
                We returned to the previously attempted <i>E. coli</i>
                {" - "}
                <i>S. cerevisiae</i> mixing experiment described in previous
                iterations, but this time with our newly validated strains of
                EBY100 containing the SpyTag/SpyCatcher-Aga2p constructs.
              </>
            ),
            Build: (
              <>
                <i>E. coli</i> cultures were grown and induced as described in
                previous iterations. <i>S. cerevisiae</i> EBY100 cultures were
                grown and protein expression was induced using
                galactose-raffinose media. Samples of bacteria and yeast were
                mixed and allowed to incubate for 1h30min.
              </>
            ),
            Test: 
              <>
                <p>Samples were imaged via confocal microscopy.</p>
                <figure className="dbtl-media">
                  {/* NOTE: Replace the src below with your actual asset path (e.g., put a file in /public and reference it as /images/..., or import a file and use that variable) */}
                  <img
                    src="https://static.igem.wiki/teams/5556/engineering/aga2-yeast-st-bacteria.webp"
                    alt="Successful aggregation of yeast and bacteria compared to negative control"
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
                    <b>
                      Figure 21: Composite red fluorescence and bright field microscopy image for SpyTag-Aga2 in <i>S. cerevisiae</i> and SpyCatcher-EhaA in <i>E. coli</i>; 100x magnification.
                    </b>{" "}
                    (a) The mixed uninduced species show no sign of assembly formation. (b) Induced SpyTag and SpyCatcher create aggregates in the experimental sample.
                  </figcaption>
                </figure>
              </>,
            Learn: (
              <>
                We finally managed to make mixed species aggregates! After many
                weeks of failed trials, our newly modified strains of yeast were
                able to form assemblies with our engineered <i>E. coli</i>,
                completing proof of concept for this goal of our project.
              </>
            ),
          },
        },
      ],
    },
    // 3rdth category
    {
      id: 5,
      title: "Coculturing",
      description: "",
      cycles: [
        {
          name: "Iteration 1: Establishing Growth Conditions",
          key: "growth-conditions-iter-1",
          dbtl: {
            Design: (
              <>
                Before attempting co-culture, we first optimized the independent
                growth of <i>E. coli</i> and <i>S. cerevisiae</i>. Our goal was
                to establish baseline growth conditions that could later serve
                as a reference point for mixed cultures.
              </>
            ),
            Build: (
              <>
                We cultured <i>E. coli</i> in LB media at 25 °C, 32 °C, and 37
                °C, while yeast was grown in YPD media at 25 °C and 30 °C. For
                each condition, we standardized inoculum preparation by diluting
                overnight cultures 1% in LB for bacterial cultures and 2% in YPD
                for yeast cultures.
              </>
            ),
            Test: (
              <>
                Growth curves were obtained using a plate reader in
                approximately 1–2 hour intervals, with breaks outside of work
                hours. Replicate wells were used to assess measurement
                variability, and OD<sub>600</sub> values were corrected against
                blanks.
                <figure className="dbtl-media">
                  <img
                    src="https://static.igem.wiki/teams/5556/engineering/individual-growth-curves.webp"
                    alt="Individual growth curves for E. coli and S. cerevisiae"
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
                    <b>
                      Figure 22. Growth curves for CEN.PK2 and DH5α in
                      individual cultures.
                    </b>
                  </figcaption>
                </figure>
              </>
            ),
            Learn: (
              <>
                Baseline growth of DH5a and CEN.PK2 were established using the
                collected growth curves, from which we established that growth
                of future cocultures should occur at 30 °C.
              </>
            ),
          },
        },
        {
          name: "Iteration 2: First Co-Culture Attempts",
          key: "coculture-iter-2",
          dbtl: {
            Design: (
              <>
                With baseline growth conditions established, we implemented the
                mixing ratios reported in literature with XY media, which
                established the carbon source of the medium as xylose instead of
                glucose to enforce mutualism between <i>E. coli</i> and{" "}
                <i>S. cerevisiae</i> — only <i>E. coli</i> can metabolize xylose
                and thereby secretes acetate as a byproduct, which is inhibitory
                to its own growth and which <i>S. cerevisiae</i> can metabolize
                into ethanol. The aim was to evaluate whether this
                straightforward approach could support balanced growth of both
                species together.
              </>
            ),
            Build: (
              <>
                Overnight cultures of yeast and bacteria were prepared
                separately, then diluted and directly combined. The co-cultures
                were incubated in the xylose-based medium at 30 °C.
              </>
            ),
            Test: (
              <>
                Growth curves were constructed for the growth of the individual
                cultures before combination and after combination in co-culture,
                measuring every approximate 1–2 hours, with a 16-hour break from
                5 PM–9 AM on most days.
                <figure className="dbtl-media">
                  <img
                    src="https://static.igem.wiki/teams/5556/engineering/first-coculture.webp"
                    alt="Individual growth curves of E. coli and S. cerevisiae"
                    style={{
                      width: "80%",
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
                    <b>
                      {" "}
                      Figure 23: Growth curves for DH5a-CEN.PK2 coculture using
                      methods from Zhou et al. (2015).{" "}
                    </b>
                  </figcaption>
                </figure>
              </>
            ),
            Learn: (
              <>
                Coculture demonstrated OD<sub>600</sub> measurements between
                that of individual DH5α and CEN.PK2 cultures up until hour 44,
                implying contamination of the cocultures between hour 24 and 44
                (Figure 23).
                <br />
              </>
            ),
          },
        },
        {
          name: "Iteration 3: Optimized Co-Culture Attempts",
          key: "coculture-iter-3",
          dbtl: {
            Design: (
              <>
                Building on the limitations of DBTL 2, we implemented the more
                refined Zhou et al. (2025) method, which involved a two-stage{" "}
                <i>E. coli</i>–<i>S. cerevisiae</i> fermentation followed by
                co-culture in a defined xylose-based medium supplemented with
                precise mineral salts and micronutrients, enabling stable growth
                of both partners and efficient cross-species metabolite
                transfer. Additionally, we worked on optimizing the
                centrifugation parameters for the obtention of distinct pellets
                (2000 rpm, spin up to speed and down yielding yeast pellet
                only).
              </>
            ),
            Build: (
              <>
                Yeast and bacteria were grown overnight, centrifuged, washed,
                and resuspended in xylose-based medium. Cells were then mixed at
                ratios recommended in Zhou (2025) and incubated at 30 °C.
              </>
            ),
            Test: (
              <>
                Growth curves were constructed for individual cultures before
                combination and after combination in co-culture, measuring every
                approximate 1–2 hours, with a 16-hour break from 5 PM–9 AM most
                days.
                <figure className="dbtl-media">
                  <img
                    src="https://static.igem.wiki/teams/5556/results/coculture-growth-curve.webp"
                    alt="Coculture growth curve"
                    style={{
                      width: "80%",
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
                    <b>
                      {" "}
                      Figure 24: Growth curves for DH5a-CEN.PK2 coculture using
                      methods from Zhou et al. (2025).{" "}
                    </b>
                  </figcaption>
                </figure>
              </>
            ),
            Learn: (
              <>
                Cocultures remained stable for longer than previous experiments
                using xylose-based medium with supplementary salts and
                micronutrients. However, the growth curve of the coculture once
                again rose beyond the individual cultures, which may have been
                caused by contamination of the cultures.
              </>
            ),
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

  // Reset phase to Design whenever cycle or category changes
  useEffect(() => {
    setCurrentPhase("Design");
  }, [cycleIdx, selectedCategory]);

  // Only show description box if the category has a non-empty description
  const hasDescription =
    selectedCategory.description &&
    (typeof selectedCategory.description !== "string" ||
      selectedCategory.description.trim() !== "");

  // Compute clean display title like: "Cycle X: Name of cycle"
  const cycleTitle = currentCycle?.name || `Cycle ${cycleIdx + 1}`;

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

        {/* Category Description Box (render only if content exists) */}
        {hasDescription && (
          <div className="category-description-box">
            {selectedCategory.description}
          </div>
        )}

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
                  {typeof currentCycle.dbtl[currentPhase] === "string" ? (
                    <p>{currentCycle.dbtl[currentPhase]}</p>
                  ) : (
                    currentCycle.dbtl[currentPhase]
                  )}
                </div>
                {/* Cycle navigation bar INSIDE the content box (original position) */}
              </div>
            </div>
          </div>
          {/*  Cycle Navbar below the DBTL content box */}
          <nav className="cycle-navbar" aria-label="All cycles">
            {selectedCategory.cycles.map((cycle, idx) => {
              const label = cycle?.name || `Cycle ${idx + 1}`;
              return (
                <button
                  key={cycle.key}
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
