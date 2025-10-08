import { PageNavigation } from "../components/PageNavigation";

export function Design() {
  // Define the navigation structure
  const navigationHeadings = [
    {
      id: "introduction-section",
      title: "Introduction",
    },
    {
      id: "strong-section",
      title: "Creating Strong Bonds",
    },
    {
      id: "reversible-section",
      title: "Creating Reversible Bonds",
      subHeadings: [
        {
          id: "reversible-subheading-section",
          title: "Conceptual Exploration",
        },
        {
          id: "reversible-subheading2-section",
          title: "Fusion Protein Design",
        },
      ],
    },
    {
      id: "construct-design-section",
      title: "Construct Design",
      subHeadings: [
        { id: "construct-subheading-section", title: "Construct Overview" },
        {
          id: "construct-subheading2-section",
          title: "Backbone and Strain Selection",
        },
        { id: "construct-subheading3-section", title: "Inducible Promoters" },
        { id: "construct-subheading4-section", title: "Primer Design" },
      ],
    },
    {
      id: "validation-section",
      title: "Validation",
    },
    {
      id: "references-section",
      title: "References",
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
      ontFamily: "Onest, sans-serif",
      fontSize: "1.75rem",
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "normal",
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
    <>
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />

        {/* Main Content */}
        <div className="col-lg-9">
          {/* Heading Section */}
          <div id="introduction-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Introduction</h2>
          </div>
          <div style={styles.separator}></div>

          <p style={styles.paragraph}>
            <b>Cell-cell adhesion is a crucial component in multicellular systems</b>,
            mediating cooperation and communication. Cohera’s design aims to
            unlock the full potential of controllable synthetic cell-cell
            adhesion by achieving three goals:
            <ol>
              <li>Creating strong bonds that are <b>resilient to disturbances</b>;</li>
              <li>
                Creating reversible bonds that allow for <b>fine-tuned control</b>;
              </li>
              <li>
                Developing a system to achieve both previous goals in two{" "}
                <b>different microbial species</b>.
              </li>
            </ol>
          </p>

          {/* Heading 2 Section */}
          <div id="strong-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Creating Strong Bonds</h2>
          </div>
          <div style={styles.separator}></div>
          <p style={styles.paragraph}>
            Tools for non-covalent cell-cell adhesion are relatively
            well-developed: notably, nanobody-antigen systems have been
            designed to be highly modular, specific, and able to create complex
            self-assembling structures{" "}
            <a
              href="https://www.cell.com/cell/fulltext/S0092-8674(18)30844-4"
              className="custom-link"
            >
              [1]
            </a>
            . While such methods have undoubtedly pushed forward the field of
            multicellular engineering, the lack of structural integrity
            experienced by this adhesion technique following mechanical
            disturbance is detrimental for many applications.
            <br></br>
            <br></br>
            In contrast, synthetic forms of covalent cell-cell adhesion are far
            less explored, but hold great potential to expand our ability to
            engineer robust multicellular systems. For instance, non-canonical
            amino acids with “click handle” functional groups capable of
            undergoing click chemistry reactions have been used to covalently
            adhere microbes together{" "}
            <a
              href="https://pubs.acs.org/doi/10.1021/acscentsci.2c00533"
              className="custom-link"
            >
              [2]
            </a>
            . However, the microbes involved must be laboriously engineered via
            genetic code expansion in order to be able to incorporate non-canonical
            amino acids into proteins during translation. This adhesion method is
            thus difficult to engineer and not very flexible across species.
            <br></br>
            <br></br>
            For our proof of concept, we chose to work with the {" "}
            <b>SpyTag-SpyCatcher system</b>, a pair of proteins engineered from the{" "}
            <i>Streptococcus pyogenes</i> fibronectin-binding protein FbaB by
            the Howarth Lab at Cambridge University. SpyTag and SpyCatcher are
            able to spontaneously form an isopeptide bond with each other. This
            resilient covalent bond can withstand forces of up to 1 nN, which is{" "}
            <b>orders of magnitude stronger</b> than the upper threshold for non-covalent
            adhesion methods{" "}
            <a
              href="https://www.pnas.org/doi/abs/10.1073/pnas.1115485109"
              className="custom-link"
            >
              [3]
            </a>
            . In our system, SpyTag and SpyCatcher act as standard parts that
            can be assembled with other basic components and enable strong
            bonding between microbes.
            <br></br>
            <br></br>
            In order for our microbes to be adhered to one another, SpyTag and
            SpyCatcher must be displayed on the cell surface. We investigated
            different bacterial outer membrane display systems and their
            capacities for displaying passenger proteins. Following our initial
            literature review, we initially thought that the AIDA-I domain
            showed promise—however, we were concerned that larger proteins
            displayed by AIDA-I would not be able to properly localize to the
            cell surface{" "}
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7853708/"
              className="custom-link"
            >
              [4]
            </a>
            . We then found that the intimin reverse autotransporter and a
            truncated version of the EhaA autotransporter had both previously
            been used to display SpyTag and/or SpyCatcher on the surface of{" "}
            <i>E. coli</i>{" "}
            <a
              href="https://pubs.acs.org/doi/10.1021/acssynbio.0c00616"
              className="custom-link"
            >
              [5,
            </a>{" "}
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5814910/"
              className="custom-link"
            >
              {" "}
              6]
            </a>
            . Ultimately, we chose to use the EhaA domain due to its efficacy at
            the surface display of a wide range of passenger proteins{" "}
            <a
              href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0075126"
              className="custom-link"
            >
              [7]
            </a>
            .<br></br>
            <br></br>
            We also investigated different yeast surface display (YSD) systems.
            The Aga1p-Aga2p system came up as a reliable and commonly-used YSD
            platform{" "}
            <a
              href="https://link.springer.com/article/10.1007/s00253-018-8827-6"
              className="custom-link"
            >
              [8]
            </a>
            . Aga1p and Aga2p are protein subunits derived from the a-agglutinin
            mating glycoprotein found in haploid yeast. Aga1p is attached to the
            cell wall via a glycosylphosphatidylinositol (GPI) anchor at its
            C-terminus. The passenger protein is then fused to the Aga2p domain,
            which is secreted from the cell and bound to Aga1p by disulfide
            bonds. However, this system is limited to use in yeast specifically
            engineered to express Aga1p, such as the <i>S. cerevisiae</i> EBY100
            strain. To endow our system with greater flexibility across diverse
            environments, we also explored the 649-stalk YSD system, a synthetic
            tether designed to mimic the yeast cell wall which is also
            covalently linked to it by a GPI anchor{" "}
            <a
              href="https://www.nature.com/articles/s41594-018-0028-6"
              className="custom-link"
            >
              [9]
            </a>
            .<br></br>
            <br></br>
            To attach SpyTag and SpyCatcher to their membrane anchor domains, we
            needed a linker region that would allow for enough movement of the
            adhesion proteins for them to find their respective partners while
            also not interfering with their function. We elected to go with “GS”
            linkers, composed of glycine and serine residues, as they are a
            popular choice for connecting fusion protein domains in a flexible
            manner due to their small size{" "}
            <a
              href="https://www.sciencedirect.com/science/article/pii/S0169409X12003006"
              className="custom-link"
            >
              [10]
            </a>
            .<br></br>
            <br></br>
            Finally, to target our fusion proteins to the cell surface, we
            utilized signals that target our proteins to native secretion
            pathways. The pectate lyase B (pelB) leader sequence, which directs
            proteins to the periplasmic space of Gram-negative bacteria via the
            Sec dependent pathway, was appended to our <i>E. coli</i> fusion
            constructs{" "}
            <a
              href="https://www.sciencedirect.com/science/article/pii/S1871678408000022"
              className="custom-link"
            >
              [11]
            </a>
            . In CEN.PK2, attaching the ɑ mating factor to a recombinant protein
            coding sequence takes advantage of <i>S. cerevisiae</i>’s natural
            mating pheromone trafficking mechanism{" "}
            <a
              href="https://www.nature.com/articles/s41594-018-0028-6"
              className="custom-link"
            >
              [9]
            </a>
            . Our EBY100 inserts were cloned into a pYD1 plasmid featuring an
            Aga2p coding sequence adjacent to the multiple cloning site,
            allowing our proteins of interest to be secreted from the cell{" "}
            <a
              href="https://academic.oup.com/peds/article/10/11/1303/1506289?login=true"
              className="custom-link"
            >
              [12,
            </a>{" "}
            <a href="https://www.addgene.org/73447/" className="custom-link">
              {" "}
              13]
            </a>
            .
          </p>

          {/* Reversible Section */}
          <div id="reversible-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Creating Reversible Bonds</h2>
          </div>
          <div style={styles.separator}></div>
          <p
            id="reversible-subheading-section"
            style={{
              fontSize: "2.2rem",
              color: "#374D82",
            }}
          >
            <b>Conceptual Exploration</b>
          </p>
          <p style={styles.paragraph}>
            Once we had identified the need for a <b>standard, controllable, and
            genetically-encoded</b> way to sever covalent bonds between cells, we
            turned our attention to determining how we could actually build a
            system with such properties.
            <br></br>
            <br></br>
            We began by studying how membrane protein degradation occurs
            naturally in microbes, specifically <i>E. coli</i> and{" "}
            <i>S. cerevisiae</i>, to see if there were any natural mechanisms we
            could hijack for our purposes. After some literature review, we
            realized that most native proteolytic pathways would be ineffective
            for our purposes, for the simple reason that they involve
            cytoplasmic unfolding and degradation of the target protein. For
            instance, the Clp family of proteins in <i>E. coli</i> and the 26S
            proteasome in <i>S. cerevisiae</i> both contain unfoldases to pull
            apart the higher order structure of proteins and proteases to
            degrade them{" "}
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6013389/#R2"
              className="custom-link"
            >
              [14]
            </a>
            . Given that our bonding proteins would be covalently linked to
            similar proteins displayed on the surface of other microbes, we were
            skeptical that the native degradation machinery would be able to
            properly internalize and degrade our fusion proteins. Furthermore,
            we realized that the double membrane of <i>E. coli</i> would pose an
            additional complication, as our transmembrane proteins displayed on
            the outer membrane would be inaccessible to cytosolic proteases. A
            similar complication arose in <i>S. cerevisiae</i>, as our chosen
            display systems, Aga1-Aga2p and 649-stalk, are anchored to the cell
            wall and not the plasma membrane{" "}
            <a
              href="https://www.nature.com/articles/s41594-018-0028-6"
              className="custom-link"
            >
              [9]
            </a>
            .<br></br>
            <br></br>A more creative solution was needed—to be most
            generalizable and applicable, <b>reversibility had to be achievable in
            a standard way</b>, independent from the chassis of choice. Just as
            proteases are commonly used to specifically remove tags from
            recombinant proteins, we realized that a protease could similarly be
            used to cleave the bond between our cells{" "}
            <a
              href="https://www.sciencedirect.com/science/article/pii/S1046592805004262"
              className="custom-link"
            >
              [15]
            </a>
            .<br></br>
            <br></br>
            Our initial designs featured an inducible protease that would be
            secreted by the host. However, upon reflection, we predicted that a
            secreted protease might prove ineffective in certain applications.
            For example, if Cohera is deployed in an expansive environment (such
            as a wastewater treatment tank) or in agitated media (such as a
            stirred-tank bioreactor), the secreted protease may be rapidly
            flushed away or diluted before achieving the desired cleavage. To
            avoid this concern, we decided to have the protease be
            membrane-anchored. That way, the protease would be locally
            concentrated in the area directly surrounding our cells, allowing
            for faster and more consistent bond severing.
            <br></br>
            <br></br>
            This design also allows Cohera to be <b>easily standardizable across
            species</b>: if an organism can surface display SpyTag/SpyCatcher
            fusions, it should be able to present the protease via the same
            mechanisms without the need to reengineer native degradation
            pathways.
            <br></br>
            <br></br>
          </p>
          <p
            id="reversible-subheading2-section"
            style={{
              fontSize: "2.2rem",
              color: "#374D82",
            }}
          >
            <b>Fusion Protein Design</b>
          </p>
          <p style={styles.paragraph}>
            We selected the tobacco etch virus (TEV) protease due to its <b>high
            specificity</b> to its recognition sequence. This sequence does not
            occur in most natural proteins, avoiding deleterious off-target
            effects{" "}
            <a
              href="https://www.sciencedirect.com/science/article/pii/S0168165616313542"
              className="custom-link"
            >
              [16]
            </a>
            .<br></br>
            <br></br>
            The same membrane display systems chosen for our adhesion proteins
            were applied to anchor the TEV protease. In contrast to SpyTag and
            SpyCatcher, TEV protease had never before been displayed on the
            surface of our microbial chassis, so we wanted to select anchors
            that guaranteed the greatest probability of success. Literature
            review revealed that EhaA had been used to display proteins with a
            much greater molecular weight than TEV protease, further cementing
            it as a promising choice{" "}
            <a
              href="https://www.sciencedirect.com/science/article/pii/S0005273616303558"
              className="custom-link"
            >
              [17]
            </a>
            .<br></br>
            <br></br>
            Similar to our adhesion proteins, we chose to join our protease to
            the anchor domain via a flexible GS linker. Based on consultations
            with Professor Nagar in the Biochemistry Department at McGill, we
            selected a linker length of 12 amino acids as a starting point.
            <br></br>
            <br></br>
            All fusion proteins designs we produced had their structure
            simulated using AlphaFold3. The most promising designs were selected
            based on the lack of undesirable interactions and large scale
            structural changes in the AlphaFold output, as well as based on the
            observed accessibility of the catalytic residues for both our
            adhesion proteins and our protease.
          </p>

          {/* Construct Design Section */}
          <div id="construct-design-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Construct Design</h2>
          </div>
          <div style={styles.separator}></div>
          <p
            id="construct-subheading-section"
            style={{
              fontSize: "2.2rem",
              color: "#374D82",
            }}
          >
            <b>Construct Overview</b>
          </p>
          <p style={styles.paragraph}>
            We designed all of the constructs required for Cohera to function in
            Benchling before ordering synthesized DNA. In addition to the
            proteins described above, we also generated constructs containing
            coding sequences for fluorescent proteins to be able to use
            fluorescent confocal microscopy to study our microbes.
            <br></br>
            <br></br>
          </p>
          <p
            id="construct-subheading2-section"
            style={{
              fontSize: "2.2rem",
              color: "#374D82",
            }}
          >
            <b>Backbone and Strain Selection</b>
          </p>
          <p style={styles.paragraph}>
            We chose to use pET-28a (+) as the recipient backbone for our SpyTag
            and SpyCatcher fusion proteins in <i>E. coli</i>. Restriction sites
            for insert introduction were selected such that several N-terminus
            elements would be omitted to ensure the proper display of our
            membrane proteins: a ribosome binding site, a start codon, a 6xHis
            tag, a thrombin recognition sequence, and a T7 tag{" "}
            <a
              href="https://www.snapgene.com/plasmids/pet_and_duet_vectors_(novagen)/pET-28a(%2B)"
              className="custom-link"
            >
              [18]
            </a>
            . The membrane TEV protease construct, as well as mRuby2, were
            cloned into pTwist Amp Medium Copy—this vector contains a p15A
            origin of replication and was chosen to avoid origin incompatibility
            issues with pET-28a (+){" "}
            <a
              href="https://blog.addgene.org/plasmids-101-plasmid-incompatibility"
              className="custom-link"
            >
              [19]
            </a>
            .<br></br>
            <br></br>
            We made use of the pESC series of vectors graciously supplied to us
            by the Ignea lab of McGill University for the set of{" "}
            <i>S. cerevisiae</i> CEN.PK2 constructs that make use of the
            649-stalk display system. Our SpyCatcher fusion protein was cloned
            into pESC-TRP while eGFP was cloned into pESC-LEU. For the Aga-based
            surface display constructs, we cloned our inserts into a pYD1 vector
            graciously donated to us by the Cestari lab of McGill University,
            and we transformed the resulting constructs into the EBY100 strain
            of <i>S. cerevisiae</i> as it already contains the
            Galactose-inducible Aga1p necessary for surface display.
            <br></br>
            <br></br>
            Cloning of all of our constructs was completed in <i>
              E. coli
            </i>{" "}
            DH5α. Our recombinant proteins were expressed in <i>E. coli</i>{" "}
            BL21(DE3), <i>S. cerevisiae</i> CEN.PK2, and <i>S. cerevisiae</i>{" "}
            EBY100.
            <br></br>
            <br></br>
          </p>
          <p
            id="construct-subheading3-section"
            style={{
              fontSize: "2.2rem",
              color: "#374D82",
            }}
          >
            <b>Inducible Promoters</b>
          </p>
          <p style={styles.paragraph}>
            In order to control the expression of our adhesion protein and
            protease fusions separately in <i>E. coli</i>, we placed the former
            under the control of a T7 promoter joined to a <i>lac</i> operator
            and the latter under the control of a pTet promoter. The T7-
            <i>lac</i> promoter is inducible by IPTG in the BL21(DE3) strain of{" "}
            <i>E. coli</i>, used for protein expression, while the pTet promoter
            is inducible by tetracycline and tetracycline analogs. A
            transcriptional unit consisting of the constitutive pLaqIQ promoter,
            a ribosome binding site, the coding sequence for the TetR protein,
            and a terminator were also added to the plasmid housing the protease
            fusion as required for the repression of the pTet promoter in the
            absence of tetracycline.
            <br></br>
            <br></br>
          </p>
          <p
            id="construct-subheading4-section"
            style={{
              fontSize: "2.2rem",
              color: "#374D82",
            }}
          >
            <b>Primer Design</b>
          </p>
          <p style={styles.paragraph}>
            Primers were designed using Benchling’s online tool and assessed
            using IDT’s Oligo Analyzer service. Restriction enzyme recognition
            sites, included in the primer leader sequences, were appended to the
            inserts during PCR amplification.
          </p>

          {/* Validation Section */}
          <div id="validation-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>Validation</h2>
          </div>
          <div style={styles.separator}></div>
          <p style={styles.paragraph}>
            To assess if our system could meet the goals we set out to achieve,
            we performed intermediate assays to test our fusion proteins’
            adhesion and proteolysis abilities.
            <br></br>
            <br></br>A construct of a green fluorescent protein (GFP) conjugated
            to the SpyTag peptide was ordered from Addgene (Plasmid #133454){" "}
            <a href="https://www.addgene.org/133454/" className="custom-link">
              [20]
            </a>
            . We devised experiments using this fusion protein to validate the
            function of membrane-displayed SpyCatcher through visualization
            under fluorescent confocal microscopy.
            <br></br>
            <br></br>
            To validate the activity of our membrane-bound TEV protease, we
            adapted a cleavage assay from past literature where a TEV protease
            recognition site was inserted between two protein domains{" "}
            <a
              href="https://dergipark.org.tr/en/pub/saufenbilder/issue/65589/961026"
              className="custom-link"
            >
              [21]
            </a>
            . Substrate protein molecular weight was analyzed by Coomassie
            staining following incubation with cells inducibly expressing the
            TEV protease on the membrane.
            <br></br>
            <br></br>
            Our final validation is achieved through the visualization of
            assembly formation and breakage under a fluorescent confocal
            microscope.
          </p>

          {/* References Section */}
          <div id="references-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>References</h2>
          </div>
          <div style={styles.separator}></div>
          <p style={styles.paragraph}>
            [1] D. S. Glass and I. H. Riedel-Kruse, “A Synthetic Bacterial
            Cell-Cell Adhesion Toolbox for Programming Multicellular
            Morphologies and Patterns,” Cell, vol. 174, no. 3, pp. 649-658.e16,
            Jul. 2018, doi: https://doi.org/10.1016/j.cell.2018.06.041.{" "}
            <br></br><br></br>
            [2] W.-F. Song, W.-Q. Yao, Q.-W. Chen, D. Zheng, Z.-Y. Han, and
            X.-Z. Zhang, “In Situ Bioorthogonal Conjugation of Delivered
            Bacteria with Gut Inhabitants for Enhancing Probiotics
            Colonization,” ACS Central Science, vol. 8, no. 9, pp. 1306–1317,
            Aug. 2022, doi: https://doi.org/10.1021/acscentsci.2c00533.{" "}
            <br></br><br></br>
            [3] B. Zakeri et al., “Peptide tag forming a rapid covalent bond to
            a protein, through engineering a bacterial adhesin,” Proceedings of
            the National Academy of Sciences, vol. 109, no. 12, pp. E690–E697,
            Feb. 2012, doi: https://doi.org/10.1073/pnas.1115485109. <br></br><br></br>
            [4] S. Nicchi et al., “Decorating the surface of Escherichia coli
            with bacterial lipoproteins: a comparative analysis of different
            display systems,” Microbial Cell Factories, vol. 20, no. 1, Feb.
            2021, doi: https://doi.org/10.1186/s12934-021-01528-z. <br></br><br></br>
            [5] M. T. Kozlowski, B. R. Silverman, C. P. Johnstone, and D. A.
            Tirrell, “Genetically Programmable Microbial Assembly,” ACS
            Synthetic Biology, vol. 10, no. 6, pp. 1351–1359, May 2021, doi:
            https://doi.org/10.1021/acssynbio.0c00616. <br></br><br></br>
            [6] A. H. Keeble, A. Banerjee, M. P. Ferla, S. C. Reddington, I. N.
            A. K. Anuar, and M. Howarth, “Evolving Accelerated Amidation by
            SpyTag/SpyCatcher to Analyze Membrane Dynamics,” Angewandte Chemie
            International Edition, vol. 56, no. 52, pp. 16521–16525, Dec. 2017,
            doi: https://doi.org/10.1002/anie.201707623. <br></br><br></br>
            [7] V. Salema et al., “Selection of Single Domain Antibodies from
            Immune Libraries Displayed on the Surface of E. coli Cells with Two
            β-Domains of Opposite Topologies,” PLOS ONE, vol. 8, no. 9, pp.
            e75126–e75126, Sep. 2013, doi:
            https://doi.org/10.1371/journal.pone.0075126. <br></br><br></br>
            [8] C. Andreu and M. lí del Olmo, “Yeast arming systems: pros and
            cons of different protein anchors and other elements required for
            display,” Applied Microbiology and Biotechnology, vol. 102, no. 6,
            pp. 2543–2561, Feb. 2018, doi:
            https://doi.org/10.1007/s00253-018-8827-6. <br></br><br></br>
            [9] C. McMahon et al., “Yeast surface display platform for rapid
            discovery of conformationally selective nanobodies,” Nature
            Structural & Molecular Biology, vol. 25, no. 3, pp. 289–296, Mar.
            2018, doi: https://doi.org/10.1038/s41594-018-0028-6. <br></br><br></br>
            [10] X. Chen, J. L. Zaro, and W.-C. Shen, “Fusion protein linkers:
            Property, design and functionality,” Advanced Drug Delivery Reviews,
            vol. 65, no. 10, pp. 1357–1369, Oct. 2013, doi:
            https://doi.org/10.1016/j.addr.2012.09.039. <br></br><br></br>
            [11] H. Thie, T. Schirrmann, M. Paschke, S. Dübel, and M. Hust, “SRP
            and Sec pathway leader peptides for antibody phage display and
            antibody fragment production in E. coli,” New Biotechnology, vol.
            25, no. 1, pp. 49–54, Jun. 2008, doi:
            https://doi.org/10.1016/j.nbt.2008.01.001. <br></br><br></br>
            [12] M. C. Kieke, B. K. Cho, E. T. Boder, D. M. Kranz, and K. D.
            Wittrup, “Isolation of anti-T cell receptor scFv mutants by yeast
            surface display,” Protein Engineering Design and Selection, vol. 10,
            no. 11, pp. 1303–1310, Nov. 1997, doi:
            https://doi.org/10.1093/protein/10.11.1303. <br></br><br></br>
            [13] “Addgene: pYD1,” Addgene.org, 2025.
            https://www.addgene.org/73447/ (accessed Oct. 05, 2025). <br></br><br></br>
            [14] S. A. Mahmoud and P. Chien, “Regulated Proteolysis in
            Bacteria,” Annual Review of Biochemistry, vol. 87, no. 1, pp.
            677–696, Jun. 2018, doi:
            https://doi.org/10.1146/annurev-biochem-062917-012848. <br></br><br></br>
            [15] J. Arnau, C. Lauritzen, G. E. Petersen, and J. Pedersen,
            “Current strategies for the use of affinity tags and tag removal for
            the purification of recombinant proteins,” Protein Expression and
            Purification, vol. 48, no. 1, pp. 1–13, Jul. 2006, doi:
            https://doi.org/10.1016/j.pep.2005.12.002. <br></br><br></br>
            [16] F. Cesaratto, O. R. Burrone, and G. Petris, “Tobacco Etch Virus
            protease: A shortcut across biotechnologies,” Journal of
            Biotechnology, vol. 231, pp. 239–249, Aug. 2016, doi:
            https://doi.org/10.1016/j.jbiotec.2016.06.012. <br></br><br></br>
            [17] P. Quehl, J. Schüürmann, J. Hollender, and J. Jose, “Improving
            the activity of surface displayed cytochrome P450 enzymes by
            optimizing the outer membrane linker,” Biochimica et Biophysica Acta
            (BBA) - Biomembranes, vol. 1859, no. 1, pp. 104–116, Jan. 2017, doi:
            https://doi.org/10.1016/j.bbamem.2016.10.022. <br></br><br></br>
            [18] GSL Biotech LLC, “pET-28a(+) Sequence and Map,” SnapGene, 2023.
            https://www.snapgene.com/plasmids/pet_and_duet_vectors_(novagen)/pET-28a(%2B){" "}
            <br></br><br></br>
            [19] L. Schwiesow, “Plasmids 101: Plasmid Incompatibility,”
            blog.addgene.org, Mar. 31, 2020.
            https://blog.addgene.org/plasmids-101-plasmid-incompatibility{" "}
            <br></br><br></br>
            [20] A. H. Keeble et al., “Approaching infinite affinity through
            engineering of peptide–protein interaction,” Proceedings of the
            National Academy of Sciences, vol. 116, no. 52, pp. 26523–26533,
            Dec. 2019, doi: https://doi.org/10.1073/pnas.1909653116. <br></br><br></br>
            [21] İ. İNCİR, Ö. KAPLAN, S. BİLGİN, and İ. GÖKÇE, “Development of a
            Fluorescent Protein Based FRET Biosensor for Determination of
            Protease Activity,” Sakarya University Journal of Science, Sep.
            2021, doi: https://doi.org/10.16984/saufenbilder.961026.
          </p>
        </div>
      </div>
    </>
  );
}
