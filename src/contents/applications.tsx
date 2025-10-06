import { DescriptionBox } from "../components/DescriptionBox";
import { PageNavigation } from "../components/PageNavigation";
import { DropdownSection } from "../components/DropdownSection";

export function Applications() {
  // Define the navigation structure
  const navigationHeadings = [
    {
      id: 'crc-section',
      title: 'Colorectal Cancer',
      subHeadings: [
        { id: 'crc-background', title: 'Background' },
        { id: 'crc-status-quo', title: 'Gaps in Current Solutions' },
        { id: 'crc-cohera', title: 'Solution with Cohera'}
      ]
    },
    {
      id: 'biomanufacturing-section',
      title: 'Biomanufacturing',
      subHeadings: [
        { id: 'manuf-background', title: 'Background' },
        { id: 'manuf-status-quo', title: 'Gaps in Current Solution' },
        { id: 'manuf-cohera', title: 'Solution with Cohera' }
      ]
    },
    {
      id: 'wastewater-section',
      title: 'Biomanufacturing',
      subHeadings: [
        { id: 'wastewater-background', title: 'Background' },
        { id: 'wastewater-status-quo', title: 'Gaps in Current Solution' },
        { id: 'wasterwater-cohera', title: 'Solution with Cohera' }
      ]
    },
    {
      id: 'references',
      title: 'References',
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
      fontWeight: 'bold' as const,
      display: 'flex',
      alignItems: 'center',
      gap: '15px'
    },
    separator: {
      backgroundColor: '#374D82',
      height: '4px',
      width: '100%',
      marginBottom: '30px'
    },
    paragraph: {
      color: "#31373F",
      fontFamily: "Onest",
      fontSize: "1.75rem",
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "normal",
      marginBottom: "20px"
    },
    highlight: {
      backgroundColor: '#8BB6E8',
      padding: '2px 4px'
    },
    highlightOrange: {
      backgroundColor: '#F4A261',
      padding: '2px 4px'
    },
    highlightGreen: {
      backgroundColor: 'rgba(144, 186, 67, 0.68)',
      padding: '2px 4px'
    },
    icon: {
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '2rem'
    },
    buttonContainer: {
      display: 'flex',
      justifyContent: 'center',
      gap: '5rem',
      marginTop: '2rem',
      flexWrap: 'wrap' as const
    },
    applicationButton: {
      borderRadius: '1.25rem',
      padding: '3rem 3rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      textDecoration: 'none',
      border: 'none',
      width: '20rem',
      height: '80px'
    },
    buttonText: {
      fontSize: '1.5rem',
      fontWeight: 'bold' as const,
      fontFamily: 'Onest',
      color: '#374D82',
      textAlign: 'center' as const
    },
    textBlue: {
      color:'#8BB6E8'
    },
    textOrange: {
      color:'#F4A261'
    },
    textGreen: {
      color:'rgba(149, 193, 60, 0.68)'
    }
  };

  return (
    <>
      {/* Description Box - Full Width */}
      <div className="row">
        <div className="col-12">
          <DescriptionBox>
            <p>
              We created Cohera to streamline the process of engineering cell-cell adhesion, providing synthetic biologists with the tools they need to become cellular architects. Multicellular engineering has incredible potential in diverse fields, and with a standardized and modular system, applying multicellular solutions becomes much simpler.
              <br></br><br></br>
              In the spirit of our tool, we developed three case studies of our system, one in each iGEM Plaza, covering pressing world issues. These case studies don’t have one-size-fits-all solutions, but we developed strong implementation plans for the application of Cohera to solve problems in these three respective fields. In parallel, we conducted consultations with multiple specialists for each application, creating a detailed and centralized Human Practices evaluation for all of our potential applications. We are confident Cohera’s role in these fields can fill a directly identified gap in existing solutions, and are excited to begin implementing Cohera to solve these problems in line with our implementation report.
              <br></br><br></br>
              This page details the basis of these applications, developed with strong consideration of the literature and specialists in the field. We hope Cohera’s flexible application across all plazas will bring the potential of engineered multicellularity in synthetic biology to light, inspiring a new scale of ingenuity in cellular connections.
              <br></br><br></br>
              Please use the buttons below to navigate between our three case studies and explore the human-centred research used to develop each application.
            </p>
          </DescriptionBox>
        </div>
      </div>

      {/* Application Navigation Buttons */}
      <div className="row">
        <div className="col-12">
          <div style={styles.buttonContainer}>
            
            {/* Colorectal Cancer Button */}
            <div 
              style={{
                ...styles.applicationButton,
                borderRadius: '1.25rem',
                border: '0 solid #CD4F1D',
                background: 'rgba(255, 185, 105, 0.64)'
              }}
              onClick={() => window.location.href = '/mcgill/hp-gastrointestinal-therapeutic'}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <span style={styles.buttonText}>
                Colorectal Cancer
              </span>
            </div>

            {/* Natural Rubber Button */}
            <div 
              style={{
                ...styles.applicationButton,
                borderRadius: '1.25rem',
                border: '0 solid #4A6FC7',
                background: 'rgba(189, 222, 126, 0.68)'
              }}
              onClick={() => window.location.href = '/mcgill/hp-natural-rubber-manufacturing'}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <span style={styles.buttonText}>
                Natural Rubber
              </span>
            </div>

            {/* Wastewater Treatment Button */}
            <div 
              style={{
                ...styles.applicationButton,
                borderRadius: '1.25rem',
                background: 'rgba(164, 183, 232, 0.64)'
              }}
              onClick={() => window.location.href = '/mcgill/hp-wastewater-treatment'}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <span style={styles.buttonText}>
                Wastewater Treatment
              </span>
            </div>

          </div>
        </div>
      </div>

      {/* Sidebar Navigation and Main Content */}
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />

        {/* Main Content */}
        <div className="col-lg-9">
          
          {/* CRC Section */}
          <div id="crc-section" style={styles.headingContainer}>
            <h2 style={{...styles.heading, fontSize: '2.5rem', fontWeight: 'bold'}}>
              Improving the Retention of Live Microbial Therapies in the Intestinal Tract
            </h2>
          </div>
          <div style={styles.separator}></div>
          
            <h2 id="crc-background"><span style={styles.textOrange}><b><u>Background</u></b></span></h2>
            <p style={styles.paragraph}>
              Colorectal cancer stands as one of the leading causes of cancer-related deaths worldwide, with a staggering 916,000 global mortalities recorded in 2020 [1]. Colorectal cancer is also an incredibly expensive disease to diagnose and treat, with care costing the United States 24.3 billion dollars in 2020 [2]. Current treatment options, including surgery, chemotherapy, and radiation therapy, are often invasive and associated with severe side effects. Surgery is among the most common pathways of treatment across all stages of disease and may result in a colostomy or partial removal of the colon, sometimes requiring the use of an ostomy bag. Chemotherapy, meanwhile, is typically nonspecific and can compromise the immune system, leaving patients vulnerable to secondary illnesses.
              <br></br><br></br>
              Beyond colorectal cancers, gastrointestinal diseases and disorders negatively affect millions globally, with significant impacts on patient quality of life. In 2023, there were as an estimated 322,600 Canadians living with irritable bowel disease, including those with Crohn’s disease and ulcerative colitis [3]. As such, the need for safer, less invasive, and more effective therapies for gastrointestinal disorders have driven a growing interest in live microbial therapeutics (LMTs) as an alternative treatment modality. 
            </p>

            <h2 id="crc-status-quo"><span style={styles.textOrange}><b><u>Gaps in Current Solutions</u></b></span></h2>
            <p style={styles.paragraph}>
              Recent advancements in genetic engineering have furthered interest in using bacterial therapies to combat gastrointestinal disease. In the case of cancer, some of these microbes have been found to proliferate within tumors, where they can inhibit oncogenic activity in a variety of manners. Some of these include stealing nutrients, secreting cytotoxic compounds, sponsoring an immune response, and localizing chemotherapy with prodrugs [4]. 
              <br></br><br></br>
              With live microbial therapies having been historically dominated by bacterial probiotics, there are efforts underway to expand the arsenal of available microbial chassis. This includes expanding chassis to eukaryotes, which are able to produce larger and more complicated proteins such as antibodies. 
              <br></br><br></br>
              This was demonstrated by researchers at Washington University in St. Louis, elucidating the potential for an engineered strain of Saccharomyces cerevisiae var. boulardii to operate as an oncolytic agent. Their strain of S. boulardii was designed to secrete immune checkpoint inhibitors in murine models, which reduce the cancer’s ability to prevent the immune system from detecting and destroying cancerous cells. However, as this strain is non-native to the gut microbiome, it exhibits a short gastrointestinal transit time which this research group predicted to be directly correlated to the efficiency of the strain to shrink the tumour sizes in the mice models [5]. More broadly, the therapeutic impact of probiotics is often constrained by colonization resistance, as resident commensal bacteria limit the ability of introduced strains to establish and persist in the gut [6].
            </p>

            <h2 id="crc-cohera"><span style={styles.textOrange}><b><u>Solution with Cohera</u></b></span></h2>
            <p style={styles.paragraph}>
              Cohera addresses the critical challenge of poor retention of live microbial therapies by creating a scaffold to retain therapeutic probiotics by adhering them to patient-specific gut colonizing bacteria. Treatment would begin with the extraction of a commensal strain from a patient’s stool sample using flow cytometry, which would then be engineered to express one component of the adhesion protein system (SpyTag or SpyCatcher). In parallel, the therapeutic strain of choice—whether prokaryotic or eukaryotic—would be engineered to express the complementary adhesion component along with an inducible reversibility module (TEV protease). Both strains would then be co-encapsulated in a single oral formulation for administration.
              <br></br><br></br>
              Once in the intestinal tract, the engineered commensal strain would create a network that could prolong the residence and efficacy of the therapeutic strain. As a built-in safety feature, the adhesion bonds could be selectively reversed. A secondary pill containing a small-molecule inducer could activate the membrane-bound TEV protease, cleaving the adhesion proteins and releasing the therapeutic strain. This would ensure that the non-native microbe can be cleared within a timeframe comparable to typical probiotics, while also leaving behind part of the Cohera system that could be used as a flexible platform for modulatory treatments involving different probiotic strains. 
            </p>

          {/* Biomanufacturing Section */}
          <div id="biomanufacturing-section" style={styles.headingContainer}>
            <h2 style={{...styles.heading, fontSize: '2.5rem', fontWeight: 'bold'}}>
              Optimizing Metabolite Diffusion for Biosynthesis Through Engineered Proximity
            </h2>
          </div>
          <div style={styles.separator}></div>
          
            <h2 id="manuf-background"><span style={styles.textGreen}><b><u>Background</u></b></span></h2>
            <p style={styles.paragraph}>
              Natural rubber is used in a wide range of important products today. From airplane tires to medical gloves, natural rubber underlies the basis for day-to-day products essential to societal function. Over 70% of the world’s natural rubber comes from 3 countries, creating a heavily imbalanced supply chain that is prone to disruption [7]. Rubber blight, which has previously decimated rubber production in Brazil and greater South America, is a consistent worry that could destroy rubber plantations if any exposure should occur [8]. Rubber’s importance and precarious position have led scientists to evaluate methods of biosynthesis of rubber, specifically in microbes, which can often be more efficient and scalable than plant production.
              <br></br><br></br>
              Biosynthesis of rubber, a long chain of monoterpene molecules, is a semi-complex process including various important enzymes and cofactors naturally assembling the rubber synthesis pathway in <i>Hevea brasilensis</i>, the natural rubber tree.
              <br></br><br></br>
              The synthesis process has three unique requirements beyond simple enzyme functionality that make it harder to reconstitute outside of plant environments:
              <br></br><br></br>
              <ol>
                <ol>
                  <li>Proper formation of the rubber transferase complex</li>
                  <li>A mini-environment suitable for the construction of rubber molecules</li>
                  <li>A very high concentration of 5-carbon monomers, to assemble the 10,000-carbon rubber molecules</li>
                </ol>
              </ol>
              In short, the rubber transferase complex native to <i>H. brasilensis</i> includes Hevea Rubber Transferase 1 (HRT1), Hevea Rubber Transferase Binding Protein (HRBP), and Rubber Elongation Factor (REF) [7]. These three proteins have been shown to colocalize, and together, they create a complex that inserts itself into the membrane of rubber particles, small microenvironments present in <i>H. brasilensis</i> that help with the formation of rubber. HRBP is shown to bind to these particles, cementing the complex, as well as acting as the binding factor between HRT1 and REF [8]. This complex needs to be expressed together for proper activity of HRT1, the enzyme that performs the elongation of the natural rubber molecule inside a rubber particle. 
              <br></br><br></br>
              The microenvironment of a rubber particle is very characteristically similar to that of a lipid droplet present in many other organisms. REF and Small Rubber Particle Protein (SRPP) are shown to interact with lipid droplets in a very similar way to rubber particles, where REF embeds itself in the lipid membrane and SRPP coats and stabilizes the outside of the lipid droplet [9]. This and HRBP’s tendency to localize here with REF make lipid droplets a strong candidate for the reconstruction of the microenvironment of rubber particles, even recommended over other structures like nanodiscs [10, 11].
              <br></br><br></br>
              Natural rubber is a high molecular weight compound, composed of thousands of carbons in a very long chain polymer. The supply of IPP in <i>H. brasilensis</i> comes from plastid production, and any biosynthesis solution needs to take into account the large-scale isoprenol requirement of a large polyisoprenoid molecule like natural rubber [7]. Some reconstructions of rubber transferase activity have managed production of natural-rubber-like compounds, with the central failure being the length and molecular weight of the compounds being highly insufficient, ranging from 80-100 carbons instead of the expected 10,000 [12].
            </p>
            
            <h2 id="manuf-status-quo"><span style={styles.textGreen}><b><u>Gaps in Current Solutions</u></b></span></h2>
            <p style={styles.paragraph}>
              Rubber biosynthesis is currently quite limited. Many attempts at the synthesis of natural rubber with microbes or in cell-free environments have succeeded at mimicking rubber transferase activity, but have limited rubber product successfully produced, or impaired quality of product [10, 12]. Recent review papers have suggested future directions for the production of natural rubber lie in characterizing the full HRT1 complex with associated enzymes on lipid droplets, rather than nanodiscs or cell-free systems, but no one has completed this rubber construction so far.
              <br></br><br></br>
              Even when working in lipid droplets, yield lengths are still too low for the scalable production of natural rubber to be considered feasible [12]. The current production of rubber still lacks an efficient replacement for the rapid production of IPP in plastids of <i>H. brasilensis</i>.
            </p>

            <h2 id="manuf-cohera"><span style={styles.textGreen}><b><u>Solution with Cohera</u></b></span></h2>
            <p style={styles.paragraph}>
              Our solution with Cohera elegantly faces the challenges of rubber biosynthesis through optimized co-culture. Normally, it’s quite hard to balance the need for the membrane-associated machinery of the HRT1 complex with a large source of IPP monomers. Reconstituting HRT1 in desirable environments like lipid droplets in yeast is limited by the inherent limits of IPP production in a controlled metabolic environment like yeast. IPP production in yeast can be upregulated, but this can damage the production of lipid droplets and rubber enzymes.
              <br></br><br></br>
              We saw a simple solution: instead of trying to jam every feature into a single organism, we can use a system of organisms, utilizing each one for its characteristic strengths. We can produce rubber in yeast <b><i>AND bacteria</i></b>. Bacteria replicate quickly, and by upregulating and transporting the IPP produced in many bacterial cells, we can mimic the IPP sourced from plastids in plant cells. In tune with this bacterium, we have a yeast cell with the lipid droplets and all the important enzymes for rubber production, being fed an IV-drip of IPP for its polymer production. Finally, to optimize the transfer of IPP between the microbes, we introduce <span style={styles.highlightOrange}><b>Cohera</b></span>. Cohera creates engineered proximity between bacteria and yeast cells, minimizing the mean squared distance IPP needs to diffuse from one cell to another. This optimized diffusion scaffold completely changes the way metabolites can be transferred between organisms, and produces rubber with never-before-seen efficiency.
              <br></br><br></br>
              The proposed full co-culture synthesis pathway is shown below in Figure 1.

              <img src="https://static.igem.wiki/teams/5556/description/rubber-pathway-1.webp" alt="rubber-pathway" style={{width: "60rem", height: "40rem", objectFit: "contain"}}></img>
              <b>Figure 1. Coculture synthesis pathway using Cohera.</b>

              <br></br><br></br>
              The basis of this application case comes from recent experiments in co-culture of other plant-based compounds, including strigolactone production [13]. We spoke to Dr. Yanran Li, the professor leading this bioproduction effort, and she reaffirmed our theory that engineered proximity could improve production in co-culture. Natural rubber was the clearest use case of a compound that could significantly benefit from production in co-culture with engineered proximity, giving us a clear choice for this application case study.
              <br></br><br></br>

              Beyond the iGEM competition, we would love to continue this idea for revolutionizing rubber production. We were able to begin some experimentation (See <a href="https://2025.igem.wiki/mcgill/experiments" className="custom-link">Experiments, Co-Culture</a>) with managing efficient co-culture through media control, a method recommended to us by Dr. Yanran Li. We also consulted with Dr. Yuzuru Tozawa out of Saitama University in Japan, a researcher involved with reconstituting HRT1 activity on nanodiscs [10]. He graciously sent us his plasmids for cell-free rubber production, which we will use to validate our rubber production success if we can implement Cohera further into rubber biosynthesis beyond iGEM. Though this is simply a case study, we see great potential in Cohera and engineered proximity to turn the biomanufacturing industry on its head and make sustainable, efficient co-culture production a new standard.
            </p>

          {/* Wastewater Treatment Section */}
          <div id="wastewater-section" style={styles.headingContainer}>
            <h2 style={{...styles.heading, fontSize: '2.5rem', fontWeight: 'bold'}}>
              Improving Microbial Wastewater Treatment Through Enhanced Symbiotic Relationships
            </h2>
          </div>
          <div style={styles.separator}></div>

            <h2 id="wastewater-background"><span style={styles.textBlue}><b><u>Background</u></b></span></h2>
            <p style={styles.paragraph}>
              Today, around 50% of the world’s wastewater is released into the environment <i>untreated</i>, with significant environmental and health consequences [14]. Excess nutrients in wastewater, such as nitrogen and phosphorus, lead to eutrophication, oxygen depletion in aquatic ecosystems, and contamination of drinking water sources [15]. In Canada, ineffective wastewater treatment disproportionately affects rural and Indigenous communities; contamination of local rivers and water sources exacerbates water insecurity, contributing to ongoing boil water advisories of 30 years in some cases [16]. Thus, there is a need for more efficient, low-footprint and low-cost wastewater treatment methods that are compatible with a variety of existing infrastructures and regions. 
              <br></br><br></br>
              Currently, Canadian biological wastewater treatment is dominated by conventional activated sludge (CAS), which are free-floating bacterial flocs that perform nutrient removal. CAS technology is compatible with most wastewater treatment plants in Canada; however, it faces poor settling performance, high energy consumption, requires large surface areas and produces large amounts of excess sludge, which contribute to up to 50% of plant operational costs. To address these challenges, aerobic granular sludge (AGS) has been developed in the past few decades and is currently being employed in more than 80 wastewater treatment plants worldwide. This technology takes free-floating CAS flocs and condenses them into compact, fast settling and easily recoverable granules [17]. However, AGS still introduces a high carbon footprint and high operational costs [18]. 
              <br></br><br></br>
              Microalgal-bacterial granular sludge (MBGS) has recently emerged as a carbon-neutral, energy-efficient and highly effective treatment strategy. These spherical biofilms consist of symbiotic bacteria and algae that work together to degrade organic pollutants, such as nitrogen, phosphorus and carbon in wastewater. In these granules, an exterior layer of algae supplies oxygen to the inner heterotrophic bacteria, which provide key nutrients in return to promote algal growth in a self-sustaining cycle. Both microorganisms undergo metabolic processes in tandem, degrading and fixing natural pollutants via nitrification, denitrification, phosphorus accumulation and more [18, 19]. 
              <br></br><br></br>
              Importantly, MBGS builds off of aerobic granular sludge (AGS) technology by introducing an algal layer on top of these traditional aerobic bacterial granules and providing significant treatment advantages. Namely, MBGS reduces the need for external aeration, a costly, GHG-heavy process, by using microalgae and bacteria as primary oxygen and CO2 sources [18]. In fact, MBGS has been shown to reduce aeration costs by 30-50% compared to CAS systems [20], and has equally proven to reduce CO2 emissions by 30-40% compared to AGS technology [21]. Hence, MBGS provides a competitive alternative to current CAS and AGS systems and shows promise for revolutionizing the field of sustainable, low-cost wastewater treatment. 
            </p>

            <h2 id="waterwater-status-quo"><span style={styles.textBlue}><b><u>Gaps in Current Solutions</u></b></span></h2>
            <p style={styles.paragraph}>
              While highly efficient, current MBGS technology faces several limitations that affect its scalability and use in real-world systems. For our purposes, these challenges can be summarized into two key areas.
              <br></br><br></br> 
              <b><i>Granulation time and long-term stability issues </i></b>
              <br></br><br></br>
              MBGS formation is typically achieved by first developing mature AGS and then allowing microalgae to form compact outer layers around the bacterial granules, under proper illumination. However, this process can take anywhere from a week to several months, even under optimized SBR conditions [18]. In fact, the adhesion and stabilizing mechanisms in bacteria and algae are complex, relying on several physical, chemical and biological parameters that can be easily disrupted in practical applications of MBGS [20]. Adhesion is promoted by the production of EPS, which essentially acts as a glue between microorganisms, but this production occurs only under specific conditions. Parameters such as light, mechanical force, pH, temperature and the organic load of wastewater being treated must be heavily optimized in SBRs for this purpose [19, 20]. This reduces the feasibility of MBGS being scaled up for industrial use. 
              <br></br><br></br>
              <b><i>Need for optimization of granule size </i></b>
              <br></br><br></br>
              The size of MBGS granules is critical when considering the synergistic behaviour of microalgae and bacteria, and the overall efficiency of the treatment system. Notably, algal overgrowth can lead to steep oxygen gradients within the aerobic layers of the granule, affecting the metabolism and performance of deeper heterotrophic bacteria. This equally affects EPS production, leading to decreased stability and granule dissociation [20]. Further, while light plays a large role in MBGS performance, research shows that smaller granules may be more flexible to the light fluctuations found in real-world applications [22]. Hence, there exists a need to efficiently control granule growth to optimize system performance.  
            </p>

            <h2 id="wastewater-cohera"><span style={styles.textBlue}><b><u>Solution with Cohera </u></b></span></h2>
            <p style={styles.paragraph}>
              Cohera presents a solution to the performance challenges in current MBGS technology. By functionalizing key bacterial and algal species with the Cohera system in the aerobic layers of the granule, we can introduce strong and reversible bonds between organisms. Essentially, this additional adhesion mechanism will reduce the system’s reliance on EPS, helping promote granulation even at low EPS production and enhancing overall long-term stability. Further, the inducible reversibility of the bonds allows for controlled granule deformation with several key advantages. Namely, by using a hypoxia-induced promoter for TEV protease expression, the system can self-regulate algal layers when granules become too large, as dictated by the internal oxygen gradient. Additionally, inducible reversibility can provide a clean resource recovery method to separate specific layers and extract any associated nutrients or compounds of interest. 
              <br></br><br></br>
              Further, MBGS functionalized with Cohera shows greater promise in being integrated with continuous flow systems, which are most commonly used in Canadian wastewater treatment plants. These bioreactors are not able to provide the same internal conditions as SBRs, such as selective pressure and other parameters that promote EPS production, which are integral to granule integrity [17]. However, with stronger granules that are less reliant on EPS production, MBGS may be able to overcome this current incompatibility with existing Canadian wastewater treatment infrastructure. With Cohera, we could help bring MBGS to the Canadian market. 
            </p>

            {/* References */}
          <div id="references" style={styles.headingContainer}>
            <h2 style={{...styles.heading, fontSize: '2.5rem', fontWeight: 'bold'}}>
              References
            </h2>
          </div>
          <div style={styles.separator}></div>
        
            <p style={styles.paragraph}>
              [1] “Cancer,” World Health Organization, https://www.who.int/news-room/fact-sheets/detail/cancer (accessed Sep. 29, 2025).
              <br></br><br></br>
              [2] “Health and economic benefits of colorectal cancer interventions,” Centers for Disease Control and Prevention, https://www.cdc.gov/nccdphp/priorities/colorectal-cancer.html (accessed Sep. 29, 2025).
              <br></br><br></br>
              [3] 2023 Impact of Inflammatory Bowel Disease in Canada, https://crohnsandcolitis.ca/Crohns_and_Colitis/documents/reports/2023-IBD-InfoBrochure-ENG-v1.pdf (accessed Sep. 29, 2025).
              <br></br><br></br>
              [4] R. Kunjalwar, A. Keerti, A. Chaudhari, K. Sahoo, and S. Meshram, “Microbial Therapeutics in oncology: A comprehensive review of bacterial role in cancer treatment,” U.S. National Library of Medicine, https://pmc.ncbi.nlm.nih.gov/articles/PMC11535891/ (accessed Sep. 29, 2025).
              <br></br><br></br>
              [5] O. N. Rebeck et al., “A Yeast-Based Oral Therapeutic Delivers Immune Checkpoint Inhibitors to Reduce Intestinal Tumor Burden,” Cell Chemical Biology, https://pubmed.ncbi.nlm.nih.gov/39571582/ (accessed Sep. 29, 2025).
              <br></br><br></br>
              [6] S. Han et al., “Probiotic gastrointestinal transit and colonization after oral administration: A long journey,” Frontiers in cellular and infection microbiology, https://pmc.ncbi.nlm.nih.gov/articles/PMC8006270/?utm_source=chatgpt.com (accessed Sep. 29, 2025). 
              <br></br><br></br>
              [7]	S. Yamashita and S. Takahashi, "Molecular Mechanisms of Natural Rubber Biosynthesis," (in eng), Annu Rev Biochem, vol. 89, pp. 821-851, Jun 20 2020, doi: 10.1146/annurev-biochem-013118-111107.
              <br></br><br></br>
              [8]	S. Yamashita et al., "Identification and reconstitution of the rubber biosynthetic machinery on rubber particles from Hevea brasiliensis," (in eng), Elife, vol. 5, Oct 28 2016, doi: 10.7554/eLife.19022.
              <br></br><br></br>
              [9]	K. Berthelot et al., "Rubber particle proteins, HbREF and HbSRPP, show different interactions with model membranes," Biochimica et Biophysica Acta (BBA) - Biomembranes, vol. 1838, no. 1, Part B, pp. 287-299, 2014/01/01/ 2014, doi: https://doi.org/10.1016/j.bbamem.2013.08.025.
              <br></br><br></br>
              [10]	F. Kuroiwa et al., "Reconstitution of prenyltransferase activity on nanodiscs by components of the rubber synthesis machinery of the Para rubber tree and guayule," Scientific Reports, vol. 12, no. 1, 2022, doi: 10.1038/s41598-022-07564-y.
              <br></br><br></br>
              [11]	S. Yokota and T. Gotoh, "Effects of rubber elongation factor and small rubber particle protein from rubber-producing plants on lipid metabolism in Saccharomyces cerevisiae," (in eng), J Biosci Bioeng, vol. 128, no. 5, pp. 585-592, Nov 2019, doi: 10.1016/j.jbiosc.2019.04.018.
              <br></br><br></br>
              [12]	S. Takahashi, H.-J. Lee, S. Yamashita, and T. Koyama, "Characterization of cis-prenyltransferases from the rubber producing plant Hevea brasiliensis heterologously expressed in yeast and plant cells," Plant Biotechnology, vol. 29, no. 4, pp. 411-417, 2012, doi: 10.5511/plantbiotechnology.12.0625a.
              <br></br><br></br>
              [13]	A. Zhou et al., "Evolution of interorganismal strigolactone biosynthesis in seed plants," Science, vol. 387, no. 6731, p. eadp0779, 2025, doi: doi:10.1126/science.adp0779.
              <br></br><br></br>
              [14] “Down the drain lies a promising climate and Nature solution,” UN Environment Program, https://www.unep.org/news-and-stories/press-release/down-drain-lies-promising-climate-and-nature-solution-un-report (accessed Oct. 5, 2025).
              <br></br><br></br>
              [15] U. Haripriyan, K. P. Gopinath, J. Arun, and M. Govarthanan, "Bioremediation of organic pollutants: a mini review on current and critical strategies for wastewater treatment," Archives of Microbiology, vol. 204, no. 5, p. 286, 2022/04/28 2022, doi: 10.1007/s00203-022-02907-9.
              <br></br><br></br>
              [16] J. I. Zambrano-Alvarado and M. I. Uyaguari-Diaz, "Insights into water insecurity in Indigenous communities in Canada: assessing microbial risks and innovative solutions, a multifaceted review," no. 2167-8359 (Electronic).
              <br></br><br></br>
              [17] R. Hamza, A. Rabii, F.-z. Ezzahraoui, G. Morgan, and O. T. Iorhemen, "A review of the state of development of aerobic granular sludge technology over the last 20 years: Full-scale applications and resource recovery," Case Studies in Chemical and Environmental Engineering, vol. 5, p. 100173, 2022/05/01/ 2022, doi: https://doi.org/10.1016/j.cscee.2021.100173.
              <br></br><br></br>
              [18] Y. Sun, H. Chang, C. Zhang, Y. Xie, and S.-H. Ho, "Emerging biological wastewater treatment using microalgal-bacterial granules: A review," Bioresource Technology, vol. 351, p. 127089, 2022/05/01/ 2022, doi: https://doi.org/10.1016/j.biortech.2022.127089.
              <br></br><br></br>
              [19] Q. Jiang et al., "Current Progress, Challenges and Perspectives in the Microalgal-Bacterial Aerobic Granular Sludge Process: A Review. LID - 10.3390/ijerph192113950 [doi] LID - 13950," no. 1660-4601 (Electronic).
              <br></br><br></br>
              [20] S. Chen, J. Wang, X. Feng, and F. Zhao, "Algal–Bacterial Symbiotic Granular Sludge Technology in Wastewater Treatment: A Review on Advances and Future Prospects," Water, vol. 17, no. 11, doi: 10.3390/w17111647.
              <br></br><br></br>
              [21] D. Guo et al., "Microalgal-bacterial granular sludge process outperformed aerobic granular sludge process in municipal wastewater treatment with less carbon dioxide emissions," Environmental Science and Pollution Research, vol. 28, no. 11, pp. 13616-13623, 2021/03/01 2021, doi: 10.1007/s11356-020-11565-7.
              <br></br><br></br>
              [22] J.-T. Zhang et al., "Microalgal-bacterial biofilms for wastewater treatment: Operations, performances, mechanisms, and uncertainties," Science of The Total Environment, vol. 907, p. 167974, 2024/01/10/ 2024, doi: https://doi.org/10.1016/j.scitotenv.2023.167974.
            </p>
        </div>
      </div>
    </>
  );
}