// import { DescriptionBox } from "../components/DescriptionBox";
//import { DropdownSection } from "../components/DropdownSection";
import { ImpactScrollImages } from "../components/ImpactScrollImages";
import { PageNavigation } from "../components/PageNavigation";

export function Description() {
  // Define the navigation structure
  const navigationHeadings = [
    {
      id: "heading-section",
      title: "Introduction",
      subHeadings: [],
    },
    {
      id: "heading2-section",
      title: "Our System",
      subHeadings: [],
    },
    {
      id: "heading3-section",
      title: "Impact",
      subHeadings: [],
    },
    {
      id: "heading4-section",
      title: "References",
      subHeadings: [],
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
      fontSize: "5rem",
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
      //backgroundColor: "#31373F",
      color: "#1B5A9D",
    },
    highlightOrange: {
      //backgroundColor: "#F4A261",
      color: "#F4A261",
    },
  };

  return (
    <>
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />

        {/* Main Content */}
        <div className="col-lg-9">
          {/* Heading Section */}
          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Introduction</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
          Evolution is biology’s best engineer. Selective pressures in nature drive adaptation in living organisms, giving rise to unique features that allow life to prosper in new habitats. One of nature’s greatest feats is multicellularity—joining together single cells into a whole that is greater than the sum of its parts. The existence of multicellular systems enables complex phenomena, such as pattern formation and division of labour, and culminates in the emergence of higher-order life. <br></br><br></br>
          The basis of multicellularity is cell-cell adhesion, dictating the organization of larger structures: tissues, organs, and multicellular organisms. A few in the field of synthetic biology (SynBio) have recognized the power of natural adhesion, and have developed synthetic adhesion systems to mimic its properties. Engineering adhesion creates possibilities for SynBio to flourish in novel niches—anything as simple as bringing two cells together and as complex as controlling the architecture of entire organisms.<br></br><br></br>
          Existing adhesion systems employ various inter-cell bond formation strategies, each with its own set of strengths and weaknesses. A popular method of synthetic adhesion utilizes nanobody-antigen binding <a href="https://doi.org/10.1016/j.cell.2018.06.041"className="custom-link">[1]</a>. <br></br><br></br>
          While highly specific and interchangeable, this method suffers from relatively low bond strength and vulnerability to environmental disruption, which limits its use in diverse applications where resilient adhesion is required.

          </p>
          <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            justifyContent: "center",
          }}
          >
          <img src="https://static.igem.wiki/teams/5556/description/bullseye-riedel-kruse.webp" alt="microbial-bullseye" style={{ objectFit: "contain", margin: "2rem 0 "}}></img>
          </div>
          <p style ={styles.paragraph}>
              <b>Figure 1: An Engineered Microbial "Bullseye," made with Nanobody-Antigen Binding <a href="https://doi.org/10.1016/j.cell.2018.06.041" className="custom-link">[1]</a> </b>
              <br></br><i> An “aggregate,” or assembly of many microorganisms through synthetic adhesion that creates large blobs.</i>
          </p>
          <p style={styles.paragraph}>
            Alternatively, covalent adhesion through click chemistry-based bonding can be implemented with non-canonical amino acids (ncAAs) using genetic code expansion (GCE) <a href="https://doi.org/10.1021/acscentsci.2c00533."className="custom-link">[2]</a>.
            While these bonds are significantly stronger than nanobody-antigen interactions, GCE cannot be implemented in a wide roster of organisms. This inflexibility limits modular implementation across organisms.
            Additionally, while the adhesion strength conferred by ncAA systems is desirable, this binding is irreversible, leaving little control over systems requiring flexibility.

          </p>
          <img
            src="https://static.igem.wiki/teams/5556/project/description/desc-intro.webp"
            alt="Nanobody-Antigen Binding"
            style={{ width: "100%", height: "auto", marginBottom: 8 }}
          />
          <p style ={styles.paragraph}>
              <b>Figure 2: Nanobody-Antigen Binding </b>
              <br></br><i> A simplified diagram of a notable systems for synthetic cell-cell adhesion.</i>
          </p>
          <p style={styles.paragraph}>
            These tools for cell-cell adhesion have enabled new possibilities in multicellular engineering in limited environments. They have begun to approach the prowess of natural adhesion, but a critical gap remains. <br></br><br></br>
            What if you wanted to create a complex, layered system to clean up the environment with hardy microbes? You might need multiple species collaborating to uptake pollutants or provide nutrition, with resilient bonds to keep the system together in turbulent water. <br></br><br></br>
            Or what if you dreamed up a live therapeutic that combines the strengths of different microbes to treat a disease, while being adjustable on command? You’d need a tailor-made administrative method to account for every patient.<br></br><br></br>
            <p style= {{
              fontSize: "3rem"
            }}>
            <b>There is a need for a synthetic adhesion system that balances fortitude and control.</b><br></br> <br></br>
            That’s why <span style={styles.highlight}> <b> McGill iGEM </b> </span>endeavored to deliver a solution: <span style={styles.highlightOrange}> <b>Cohera</b>. </span>
            </p>
            
          </p>
          {/* Heading 2 Section */}
          <div id="heading2-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Our System</h2>
          </div>
          <div style={styles.separator}></div>
            <p style={styles.paragraph}>
              Cohera fills the gap in existing synthetic cell-cell adhesion methods as a modular, standard toolkit usable in a diverse roster of organisms, eliminating the trade-off between bond strength and tunable control.<br></br>
              
              <p style={styles.paragraph}>
                <br></br>
                Specifically, Cohera aims to:
                <ul>  
                <li> <span style={styles.highlightOrange}><b>Create</b> </span> inter-cell bonds that are mechanically resilient; </li> 
                <li> <span style={styles.highlightOrange}><b>Control</b> </span>  the formation and dissociation of bonds between organisms; </li> 
                <li> <span style={styles.highlightOrange}><b>Expand</b> </span>  the range of inter-organismal interactions.</li> 
                </ul>
                <br></br>
              </p> 
              To achieve our goals, we engineered <b>a set of complementary fusion proteins</b> for expression in each of our proof-of-concept organisms.

            </p>
            
        <div style={{ margin: "0 17em" }}>
          <video 
            width="582" 
            height="400" 
            autoPlay
            loop
            muted
            playsInline
            style={{border: "0px"}}
          >
            <source src="https://static.igem.org/peertube/streaming-playlists/hls/2be61d71-92bf-4bb5-a075-1c3ca9c7d0f3/76b73c61-7c08-4a46-8b7b-8c2a654856de-1080-fragmented.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <p style ={styles.paragraph}>
              <b>Figure 3: SpyTag SpyCatcher Bond Formation </b>
              <br></br><i> A simplified animation of our chosen foundation for adhesion.</i>
          </p>
          <p style={styles.paragraph}>
            SpyTag and SpyCatcher are a pair of highly specific adhesion partners engineered from the <i>S. pyogenes</i> fibronectin-binding protein FbaB by the Howarth Lab at Cambridge University. This peptide-protein pair is capable of rapidly forming an isopeptide bond with each other and, when combined with other protein domains, can form the basis of complex protein assemblies <a href="https://doi.org/10.1073/pnas.1115485109"className="custom-link">[3]</a>. <br></br><br></br>
            The Tobacco Etch Virus (TEV) protease is a sequence-specific cysteine protease. Its efficiency and high specificity to its cleavage site (ENLYFQ/S) makes it a popular choice for researchers to cleave fusion proteins in a highly controlled manner <a href="https://doi.org/10.1016/j.jbiotec.2016.06.012"className="custom-link">[4]</a>.
          </p>
          <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "stretch",
        justifyContent: "center",
        margin: "5em 7em 2em 7em",
        }}
        >
        <img src="https://static.igem.wiki/teams/5556/description/st-sc-tev-revised.webp" alt="E. Coli Fusion Proteins" style={{maxWidth: "34rem", maxHeight: "20rem"}}></img>
        <img src="https://static.igem.wiki/teams/5556/description/s-cerevisiae-membrane-1.webp" alt="E. Coli Fusion Proteins" style={{maxWidth: "34rem", maxHeight: "20rem"}}></img>
        </div>
        <p style ={styles.paragraph}>
              <b>Figure 4: Membrane Bound Parts </b>
              <br></br><i> The arrows depict SpyTag, the complimentary holder is SpyCatcher, and the pacman-esque symbol is TEV Protease</i>
          </p>
          <p style={styles.paragraph}>
            In our system, <b>SpyTag, SpyCatcher,</b> and the <b> TEV protease </b> are presented on the membrane of selected microbes through surface display methods. <br></br><br></br>
            In <i>E. coli,</i> these proteins are fused to a truncated EhaA autotransporter, which is derived from the enterohemorrhagic <i>E. coli,</i> strain O157:H7 <a href="https://doi.org/10.1111/j.1462-2920.2007.01479.x"className="custom-link">[6]</a>. <br></br><br></br>
            In <i>S. cerevisiae</i>, they are displayed via the synthetic 649-stalk and attached to the yeast cell wall by the GPI anchor.
          </p>
           <div style={{ margin: "2em 17rem" }}>
          <video 
            width="582" 
            height="3%" 
            autoPlay
            loop
            muted
            playsInline
            style={{border: "0px"}}
          >
            <source src="https://static.igem.org/peertube/streaming-playlists/hls/f4a5ac93-16b6-4600-a516-95dacffb4ebb/e2fe6f6a-90db-4dff-9ea3-69795224be5a-1080-fragmented.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <p style ={styles.paragraph}>
              <b>Figure 5: Bond Cleavage with TEV Protease </b>
              <br></br><i> A simplified version of the cleavage of the bond between our organisms of interest.</i>
          </p>
          
          <p style={styles.paragraph}>
            A TEV protease cleavage site is then engineered into the linker sequences of the membrane-bound adhesion proteins, allowing for the controllable separation of cells following the inducible expression of the protease.
          </p>
          
          <p style={styles.paragraph}>
            See our <a href="http://2025.igem.wiki/mcgill/design"className="custom-link">Design Page</a> for more details regarding engineering choices.
            </p>

          <p style={styles.paragraph}>
            We confirmed the proper functioning of our system through microscopy-based validation experiments. Confocal microscopy following the induction of <b>SpyTag, SpyCatcher,</b> and/or the <b>TEV protease</b> in <i>E. coli </i> and <i>S. cerevisiae</i> was used to visualize aggregation formation and dissociation respectively between the two species. <br></br><br></br>
            See our <a href="http://2025.igem.wiki/mcgill/proof-of-concepts"className="custom-link">Proof of Concept</a> and <a href="http://2025.igem.wiki/mcgill/results"className="custom-link">Results</a> pages for more details regarding experimental validation.
          </p>
      
          {/* Heading Section */}
          <div id="heading3-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Impact</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            iGEM’s Foundational Advance Village fosters iGEMers who, rather than
            narrowing in on how SynBio can solve a specific real-world problem,
            seek to further long-term progress. Foundational Advance teams
            develop a core upgrade to the essential toolkit of synthetic
            biologists that drives change across many different areas of human
            endeavor. <br></br><br></br>
            With <span style={styles.highlightOrange}><b>Cohera</b></span>, we have turned one of the basic tricks used
            by nature—cell-cell adhesion—into a tunable parameter to be
            engineered with precision and ease, both in vitro and in silico. Our work opens doors for new,
            creative solutions to emerge, addressing problems across all iGEM
            Villages. <br></br><br></br>
            We see endless potential in <span style={styles.highlightOrange}><b>Cohera</b></span>. To showcase its
            versatility, our team crafted roadmaps detailing how our project
            could solve three distinct and pressing challenges. By selecting
            case studies that span issues in human health, environment, and
            manufacturing, we hope to inspire synthetic biologists tackling
            problems of many different natures to think about how our system
            could create unexpected connections in their own work.<br></br><br></br>
            <div style={styles.separator}></div>
            In <span style={styles.highlight}><b>healthcare</b></span>, our tool could make yeast-based <b>Live Microbial Therapies </b>
            (LMTs) for the treatment of Colorectal Cancer (CRC) a reality. CRC
            claims nearly <b>one million lives every year</b>, and current therapeutic
            modalities are only mildly effective while being highly invasive and
            prohibitively costly <a href="https://pubmed.ncbi.nlm.nih.gov/39571582/"className="custom-link">[4]</a>. LMTs are alternatives to current
            treatment options based on the use of microbes with natural or
            engineered therapeutic properties to treat the disease.
            Current versions of these therapies have shown promising results in
            mice models, but suffer from short gastrointestinal transit times
            that greatly limit their efficacy <a href="https://pubmed.ncbi.nlm.nih.gov/39571582/"className="custom-link">[7]</a>.
            <br></br><br></br> 
            More broadly, we can use Cohera to tether any therapeutic live microbial to a gut microbe with a strong gut-colonizing capacity, 
            allowing us to mitigate the retention challenge currently faced by LMTs and improve our capacity to treat gastrointestinal disorders.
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
        <p style ={styles.paragraph}>
          <b>Figure 6: An Example of Improved Retention Treatment for Colorectal Cancer.</b>
          <br></br><i> Stages 1-4 describe initial dosage, treatment start, treatment end and cleavage, and final treatment release.</i>
        </p>
            </div>
            <div style={styles.separator}></div>
              <p style={styles.paragraph}>
                In <span style={styles.highlight}><b>manufacturing</b></span>, we propose a revolution in the way we currently produce <b>natural rubber</b>. This material is an indispensable element for almost all human activities—for instance, it is used to make airplane tires, medical gloves, and machinery. It is currently made by processing latex harvested from the rubber tree, <i>Hevea brasiliensis</i> <a href="https://doi.org/10.1146/annurev-biochem-013118-111107"className="custom-link">[8]</a>. The industry surrounding this process is deeply exploitative of workers in local communities in Southeast Asia, where over 80% of all natural rubber is produced. In addition, the drastic deforestation and establishment of large rubber tree monocultures involved in rubber cultivation are profoundly disruptive to the local landscape and have dire environmental consequences <a href="https://www.hqts.com/south-east-asia-rubber-markets-in-2020/"className="custom-link">[9]</a>. <br></br><br></br>
                With <span style={styles.highlightOrange}><b>Cohera</b></span>, we envision the creation of <b>multicellular biofactories</b>, where cells with distinct specializations are linked together in a joint effort to synthesize a product of interest. In this case, we plan to engineer <i>E. coli </i>to drive the generation of a large amount of Isopentenyl Pyrophosphate (IPP), the key monomer comprising natural rubber. The <i>E. coli </i>will be physically linked to a strain of <i>S. cerevisiae</i> capable of rapidly stringing together IPP molecules into the desired final product of natural rubber, thereby overcoming current biosynthesis challenges.
              </p>

        <div style={{
        height: "3%",
        display: "flex",
        flexDirection: "row",
        alignItems: "stretch",
        justifyContent: "center",
        margin: "5em 10rem 2em 10rem",
        }}
        >
        <img src="https://static.igem.wiki/teams/5556/description/rubber-pathway-1.webp" alt="Natural Rubber Biosynthesis Pathway" style={{ objectFit: "contain"}}></img>
        </div>
        <p style ={styles.paragraph}>
          <b>Figure 7: A Projection of The Pathway for Natural Rubber Production in Co-Culture </b>
          <br></br><i> Enzymes of interest identified in recent natural rubber biosynthesis review papers.</i>
        </p>
      
            <div style={styles.separator}></div>
              <p style={styles.paragraph}>
                Finally, in the <span style={styles.highlight}><b> environment</b></span>, Cohera has the potential to amplify symbiotic relationships used in wastewater treatment to never-before-seen efficiencies. Micro-algal Bacterial Granular Sludge (MBGS) is a technology that uses multicellular structures composed of microalgae and bacteria to purify water. In these structures, a layer of microalgae surrounds a core of bacteria, forming spherical biofilms. The different species trade oxygen and carbon dioxide while metabolizing organic pollutants in wastewater, thereby acting as a self-sustaining treatment system <a href="https://doi.org/10.3390/ijerph192113950"className="custom-link">[10]</a>. The catch: existing technology is limited by lengthy assembly times, ranging from weeks to several months, as well as a high risk of structural disruption from environmental stressors <a href="https://doi.org/10.1016/j.biortech.2022.127089"className="custom-link">[11]</a>.<br></br><br></br>
                With <span style={styles.highlightOrange}><b>Cohera</b></span>, these symbiotic granules can be assembled in a fraction of the time and sustain significant environmental stress without dissociation. Granule size can also be modulated via selective bond cleavage, thus enabling the consistent maintenance of optimal geometry for efficient purification. By optimizing MBGS wastewater treatment, Cohera paves the way for greater bio-based environmental remediation.<br></br><br></br>
              </p>
              <div style={{
        width: "50%",
        height: "2%",
        display: "flex",
        flexDirection: "row",
        alignItems: "stretch",
        justifyContent: "center",
        margin: "1em 18rem",
        }}
        >
        <img src="https://static.igem.wiki/teams/5556/description/algae-ball.webp" alt="Microalgal-Bacterial Granular Sludge" style={{ objectFit: "contain"}}></img>
        </div>
        <div style={styles.separator}></div>
        <p style ={styles.paragraph}>
          <b>Figure 8: An Illustrated Diagram of the Assembly of Microalgal-Bacterial Granular Sludge </b>
          <br></br><i> Microbial zones approximated for understanding.</i>
        </p>
        <p style={styles.paragraph}>
          To learn more about the challenges we have selected as case studies and how exactly Cohera can solve them, please consult our <a href="http://2025.igem.wiki/mcgill/applications"className="custom-link">Applications</a> page.<br></br><br></br>
        </p>
          {/* Heading Section */}
          <div id="heading4-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              References
            </h2>
          </div>
          <div style={styles.separator}></div>
          <p style={styles.paragraph}>
            [1]&emsp;&emsp; D. S. Glass and I. H. Riedel-Kruse, "A Synthetic Bacterial Cell-Cell Adhesion Toolbox for Programming Multicellular Morphologies and Patterns," Cell, vol. 174, no. 3, pp. 649-658.e16, 2018, doi: <a href="https://doi.org/10.1016/j.cell.2018.06.041"className="custom-link">https://doi.org/10.1016/j.cell.2018.06.041</a><br></br>
            [2]&emsp;&emsp; W. F. Song, W. Q. Yao, Q. W. Chen, D. Zheng, Z. Y. Han, and X. Z. Zhang, "In Situ Bioorthogonal Conjugation of Delivered Bacteria with Gut Inhabitants for Enhancing Probiotics Colonization," (in eng), ACS Cent Sci, vol. 8, no. 9, pp. 1306-1317, Sep 28 2022, doi: <a href="https://doi.org/10.1021/acscentsci.2c00533."className="custom-link">https://doi.org/10.1021/acscentsci.2c00533.</a><br></br>
            [3]&emsp;&emsp; B. Zakeri et al., “Peptide tag forming a rapid covalent bond to a protein, through engineering a bacterial adhesin,” Proceedings of the National Academy of Sciences, vol. 109, no. 12, pp. E690–E697, Feb. 2012, doi: <a href="https://doi.org/10.1073/pnas.1115485109"className="custom-link">https://doi.org/10.1073/pnas.1115485109</a>.<br></br>
            [4]&emsp;&emsp; F. Cesaratto, O. R. Burrone, and G. Petris, “Tobacco Etch Virus protease: A shortcut across biotechnologies,” Journal of Biotechnology, vol. 231, pp. 239–249, Aug. 2016, doi: <a href="https://doi.org/10.1016/j.jbiotec.2016.06.012"className="custom-link">https://doi.org/10.1016/j.jbiotec.2016.06.012</a>.<br></br>
            [5]&emsp;&emsp; Timothy et al., “EhaA is a novel autotransporter protein of enterohemorrhagic Escherichia coli O157:H7 that contributes to adhesion and biofilm formation,” vol. 10, no. 3, pp. 589–604, Mar. 2008, doi: <a href="https://doi.org/10.1111/j.1462-2920.2007.01479.x"className="custom-link">https://doi.org/10.1111/j.1462-2920.2007.01479.x</a>.<br></br>
            [6]&emsp;&emsp; “Cancer,” World Health Organization, <a href="https://www.who.int/news-room/fact-sheets/detail/cancer"className="custom-link">https://www.who.int/news-room/fact-sheets/detail/cancer</a> (accessed Sep. 29, 2025).<br></br>
            [7]&emsp;&emsp; O. N. Rebeck et al., “A Yeast-Based Oral Therapeutic Delivers Immune Checkpoint Inhibitors to Reduce Intestinal Tumor Burden,” Cell Chemical Biology, <a href="https://pubmed.ncbi.nlm.nih.gov/39571582/"className="custom-link">https://pubmed.ncbi.nlm.nih.gov/39571582/</a> (accessed Sep. 29, 2025).<br></br>
            [8]&emsp;&emsp; S. Yamashita and S. Takahashi, "Molecular Mechanisms of Natural Rubber Biosynthesis," (in eng), Annu Rev Biochem, vol. 89, pp. 821-851, Jun 20 2020, doi: <a href="https://doi.org/10.1146/annurev-biochem-013118-111107"className="custom-link">https://doi.org/10.1146/annurev-biochem-013118-111107</a>.<br></br>
            [9]&emsp;&emsp; “South East Asia Rubber Markets in 2020,” HQTS, May 14, 2020. <a href="https://www.hqts.com/south-east-asia-rubber-markets-in-2020/"className="custom-link">https://www.hqts.com/south-east-asia-rubber-markets-in-2020/</a><br></br>
            [10]&emsp;&emsp; Q. Jiang et al., "Current Progress, Challenges and Perspectives in the Microalgal-Bacterial Aerobic Granular Sludge Process: A Review. LID - <a href="https://doi.org/10.3390/ijerph192113950"className="custom-link">https://doi.org/10.3390/ijerph192113950</a> LID - 13950," no. 1660-4601 (Electronic).<br></br>
            [11]&emsp;&emsp; Y. Sun, H. Chang, C. Zhang, Y. Xie, and S.-H. Ho, "Emerging biological wastewater treatment using microalgal-bacterial granules: A review," Bioresource Technology, vol. 351, p. 127089, 2022/05/01/ 2022, doi: <a href="https://doi.org/10.1016/j.biortech.2022.127089"className="custom-link">https://doi.org/10.1016/j.biortech.2022.127089</a>.<br></br>
          </p>
          </div>
        </div>
    </>
  );
}
