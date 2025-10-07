import { DescriptionBox } from "../components/DescriptionBox";
import { DropdownSection } from "../components/DropdownSection";
import { PageNavigation } from "../components/PageNavigation";

export function Experiments() {
  // Define the navigation structure
  const navigationHeadings = [
    {
      id: 'heading2-section',
      title: 'Week 1: May 5-11',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 2: May 12-18',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' }
      ]
    },
        {
      id: 'heading2-section',
      title: 'Week 3: May 19-25',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 4: May 26-June 1',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 5: June 2-8',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 6: June 9-15',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' },
        { id: 'Protein Purification', title: 'Protein Purification' },
        { id: 'Coculturing', title: 'Coculturing' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 7: June 16-22',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' },
        { id: 'Protein Purification', title: 'Protein Purification' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 8: June 23-29',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' },
        { id: 'Protein Purification', title: 'Protein Purification' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 9: June 30-July 6',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' },
        { id: 'Protein Purification', title: 'Protein Purification' }
      ]
    },
        {
      id: 'heading2-section',
      title: 'Week 10: July 7-13',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' },
        { id: 'Membrane Protein Assays', title: 'Membrane Protein Assays' },
        { id: 'Protein Purification', title: 'Protein Purification' },
        { id: 'Microscopy', title: 'Microscopy' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 11: July 14-20',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' },
        { id: 'Membrane Protein Assays', title: 'Membrane Protein Assays' },
        { id: 'Protein Purification', title: 'Protein Purification' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 12: July 21-27',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' },
        { id: 'Membrane Protein Assays', title: 'Membrane Protein Assays' },
        { id: 'Protein Purification', title: 'Protein Purification' },
        { id: 'Microscopy', title: 'Microscopy' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 13: July 28-August 3',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' },
        { id: 'Protein Purification', title: 'Protein Purification' },
        { id: 'Microscopy', title: 'Microscopy' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 14: August 4-10',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' },
        { id: 'Protein Purification', title: 'Protein Purification' },
        { id: 'Microscopy', title: 'Microscopy' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 15: August 11-17',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' },
        { id: 'Microscopy', title: 'Microscopy' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 16: August 18-24',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' },
        { id: 'Protein Purification', title: 'Protein Purification' },
        { id: 'Microscopy', title: 'Microscopy' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 17: August 25-31',
      subHeadings: [
        { id: 'Protein Purification', title: 'Protein Purification' },
        { id: 'Microscopy', title: 'Microscopy' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 18: September 1-7',
      subHeadings: [
        { id: 'Microscopy', title: 'Microscopy' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 19: September 8-14',
      subHeadings: [
        { id: 'Membrane Protein Assays', title: 'Membrane Protein Assays' },
        { id: 'Microscopy', title: 'Microscopy' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 20: September 15-21',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' },
        { id: 'Membrane Protein Assays', title: 'Membrane Protein Assays' },
        { id: 'Microscopy', title: 'Microscopy' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 21: September 22-28',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' },
        { id: 'Membrane Protein Assays', title: 'Membrane Protein Assays' },
        { id: 'Microscopy', title: 'Microscopy' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Week 22: September 29-October 5',
      subHeadings: [
        { id: 'Cloning', title: 'Cloning' },
        { id: 'Membrane Protein Assays', title: 'Membrane Protein Assays' },
        { id: 'Microscopy', title: 'Microscopy' }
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
      fontFamily: 'Onest, sans-serif',
      fontSize: '1.75rem',
      fontStyle: 'normal',
      fontWeight: 400,
      lineHeight: 'normal'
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
            <p>
              Wet lab work for Cohera started at the beginning of May 2025. The activities that took place 
              have been divided on a weekly basis and further categorized into four main sub-sections: 
              cloning, membrane protein assays, protein purification, and microscopy. At times, only one workflow 
              was being developed while at other moments, our team was investigating all four at once.
              The following weekly descriptions of the activities we completed can be used to understand our wet 
              lab timeline. 
              <br></br><br></br>
              We have also included our lab protocols below.              
            </p>
          </DescriptionBox>

        <br></br><br></br>
          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Lab Protocols">
            <div id="subheading-1-section" style={{ padding: "1em 0" }}>
              {/* Centered Sample PDF embedding */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "2em 0" }}>
                <div style={{ width: "100%", maxWidth: "600px" }}>
                  <embed
                    src="https://static.igem.wiki/teams/5556/experiments/lab-protocols-2.pdf"
                    type="application/pdf"
                    width="100%"
                    height="850px"
                    style={{ border: "1px solid #ccc", borderRadius: "8px" }}
                  />
                </div>
              
              </div>
            </div>
            </DropdownSection>
            <br></br><br></br>

          <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />
        {/* Main Content */}
        <div className="col-lg-9">

      

          {/* Heading Section */}

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 1: May 5-11
            </h2>
          </div>
          <div style={styles.separator}></div>
          
          <p style={styles.paragraph}>
           
          </p>
          

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span> 
                <div>   
                  <br></br>
                  Wet lab training for restriction-ligation cloning workflows. 
                  <br></br> <br></br>
                  Received a streaked plate of empty pET-28a vector from Lee Marie Raytek and liquid cultures of DH5ɑ cells containing pESC-HIS (pESC-H), pESC-LEU (pESC-L), pESC-URA (pESC-U), and pESC-TRP (pESC-W) from Asia Vighi (Ignea Lab). Made non-sterile glycerol stocks of pESC vector liquid cultures.
                </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 Section */}
          <div id="heading2-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 2: May 12-18
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Heading 2 - Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="heading2-subheading-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span> 
                <div>
                  <br></br>
                  Different conditions in our protocol for making competent DH5ɑ cells were tested: compared gentle vs. aggressive resuspension, 10 minute vs. overnight incubation. Tested transformation efficiency and competent cell viability by plating transformations of uncut pET-28a miniprep and competent cells directly.
                  <br></br> <br></br>
                  Instituted some changes to transformation protocol after speaking with graduate advisor Lee Marie Raytek: a “concentration” step was added at the end by pelleting the outgrown culture at 1000 x g for 6-12 minutes and removing most of the supernatant, allowing us to plate all of our cells.
                  <br></br> <br></br>
                  Made liquid cultures of pESC-W (from glycerol stocks made during the previous week) and pET-28a (from plates made/received during the previous week) and miniprepped. Sent minipreps for sequencing, which returned good results.
                  <br></br> <br></br> 
                  At the end of the week, all purified polymerase chain reaction (PCR) products were run in a diagnostic gel to comprehensively evaluate the success of each experiment and determine the best attempted thermocycler settings to date.
                  <br></br> <br></br>
                </div>
                <span style={{fontWeight: 'bold'}}>SpyTag-EhaA</span>
                <div>
                  <br></br>
                  Smooth sailing through the entirety of the cloning workflow for this construct, up to ligation. We made one attempt at transformation on Thursday, but something went wrong and all the cells died.
                  <br></br> <br></br>
                </div>
                <span style={{fontWeight: 'bold'}}>SpyCatcher-EhaA</span>
                <div>
                  <br></br>
                  PCR amplification of SpyCatcher repeatedly showed no (or faint) bands in diagnostic gels with poor NanoDrop quantifications. In the cases that PCR worked, the gels run post-digestion showed extremely faint bands, which were too faint to extract.
                  <br></br> <br></br>
                  Great progress was made when trying new thermocycler settings on Sunday. Increasing the extension time to 30 seconds (the equivalent of using 30 seconds/kb and rounding templates up to the nearest kb) yielded much brighter bands. This might be because the SpyCatcher-649 template can be considered “complex” as warned by Integrated DNA Technologies (IDT)’s ordering platform during the synthesis process. The SpyCatcher-649 template is also quite long, which might create more issues. In addition to increasing the extension time to 30 seconds, we also shortened the times for the other steps to match the New England Biolabs (NEB) suggestions for the Q5 master mix.
                  <br></br> <br></br>
                </div>
                <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                <div>
                  <br></br>
                  PCR amplification of SpyCatcher-649 repeatedly showed no (or faint) bands in diagnostic gels with poor NanoDrop quantifications. Different thermocycler settings were tested and we compared thermocycler default settings vs. NEB Q5 Master Mix protocol setting recommendations. Following a realization that the SpyCatcher-649 template DNA may be considered “complex” and is quite long (2.8 kb), a longer extension time was used (30 seconds/kb or 1:30 per cycle). Subsequent DNA quantification and gel validation improved.
                </div>
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 3: May 19-25
            </h2>
          </div>
          <div style={styles.separator}></div>
          
          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span> 
                <div>   
                  <br></br>
                  Protocols for making competent DH5ɑ cells and bacteria transformation were troubleshooted. Following the protocol used by our graduate advisor, Lee Marie Raytek, we tested competent cells incubated in CaCl2 overnight or for 10 minutes and found that the overnight-incubated cells grew better during our test transformations. We also halved the amount of CaCl2 added when making cells chemically competent. We also varied the amount of uncut plasmid DNA (miniprepped pET-28a, 46.7 ng/μL) added to our control transformation reactions to test transformation efficiency. The miniprep sample was diluted 1:10 (4.67 ng/μL) and 1:100 (0.47 ng/μL)—we concluded that the 1:100 dilution was too low and decided to uniformly transform with the 1:10 sample for our future transformation tests. Another set of test transformations was run with either 1 μL or 2 μL of the 4.67 ng/μL sample added to 50 μL of competent cells, and the 2 μL (~9.3 ng) transformations were found to produce higher numbers of colonies. These conditions were carried over to future test transformations. Additionally, we varied parameters such as heat shock duration (30 seconds vs. 45 seconds), outgrowth/recovery duration (1 hour vs. 45 minutes), volume of cells plated (50 μL vs. 100 μL). 
                  <br></br> <br></br>
                  Two batches of competent cells were flash frozen in a dry ice ethanol bath and stored in the -80 °C freezer for future use. The transformation efficiency of frozen competent cells was tested against that of fresh competent cells incubated overnight and both samples grew comparably on selection plates. Our cells were also tested against NEB 5-alpha Competent E. coli (High Efficiency).
                  <br></br> <br></br>
                  All past backbone minipreps (pET-28a and pESC-W) were run in a diagnostic gel, however the pESC-W backbones were mistakenly digested with XbaI instead of EcoRI as intended.
                  <br></br> <br></br>
                </div>
                <span style={{fontWeight: 'bold'}}>SpyTag-EhaA</span>
                <div>
                  <br></br>
                  We continued to troubleshoot ligation and transformation protocols throughout this week with the different parameters tested with our control (uncut pET-28a vector) transformations.
                  <br></br> <br></br>
                </div>
                <div>
                  <span style={{fontWeight: 'bold'}}>SpyCatcher-EhaA</span>
                  <div>
                    <br></br>
                    With improved PCR results, a restriction enzyme digest of our SpyCatcher insert was run and extracted from an agarose gel. This workflow was then put on hold for the completion of the SpyTag-EhaA construct before further validation can proceed.
                    <br></br> <br></br>
                  </div> 
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                    <div>
                      <br></br>
                      An even longer extension step (90 seconds) was attempted during PCR and was found to further improve PCR amplification. Compared PCR reactions with 1 ng or 3 ng of starting template DNA and found no significant difference in yields.
                      <br></br> <br></br> 
                      With improved PCR results, the cloning workflow was continued successfully up to the ligation step. Ligation and transformation was troubleshooted throughout this week with different parameters tested with our control (uncut pET-28a vector) transformations.
                    </div>
                  </div>
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 4: May 26-June 1
            </h2>
          </div>
          <div style={styles.separator}></div>

          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span> 
                <div>   
                  <br></br>
                  Troubleshooting of DH5ɑ transformation protocol continued and flash-frozen competent cell from the previous week were confirmed to be viable. An increased volume (5 μL) of the positive control sample miniprep (4.67 ng/μL) was transformed into our competent cells, but plates were found to consequently have less transformants.
                  <br></br> <br></br>
                  Upon the realization that non-sterile glycerol was used when making stocks previously, liquid cultures were inoculated and the pESC-containing liquid cultures were also plated on antibiotic selection plates for making sterile glycerol stocks. However, the pESC colonies overgrew and the making of sterile glycerol stocks was put on hold until the following week.
                  <br></br> <br></br>
                  pESC/pET-28 backbones were also prepared for cloning from the liquid cultures of previously-made DH5ɑ glycerol stocks. During gel extraction, additional wash steps were found to significantly improve DNA yield and purity.
                  <br></br> <br></br>
                </div>
                <span style={{fontWeight: 'bold'}}>SpyTag-EhaA</span>
                <div>
                  <br></br>
                  After struggling with poor gel extraction yields, advisor Lee Marie Raytek suggested purifying restriction digested insert products (extraneous fragments &lt; 40 bp) with a PCR purification kit as opposed to gel extraction.
                  <br></br> <br></br>
                  Ligation and transformation continued to be troubleshooted during this week. Our usual total DNA mass (vector and insert) of 100 ng during ligation reactions was compared to a total mass of 200 ng—no improvement was found and we continued with 100 ng ligations. Lee Marie also suggested ligating with a higher insert-to-vector ratio, such as 7:1 or 10:1.
                  <br></br> <br></br> 
                  Colony PCR was run on colonies grown from plated transformations following overnight incubation and an insert-specific band was seen for some colonies. Strangely, liquid cultures of lysogeny broth (LB)-kanamycin inoculated with the colonies repeatedly did not grow overnight. 
                  <br></br> <br></br> 
                   Liquid cultures were grown from several colonies from a subsequent transformation and miniprepped. Diagnostic digests were run on miniprep products and one sample was sent for sequencing despite not originally having an insert-specific band on the colony PCR gel. However, the sequenced plasmid was found to have a truncated EhaA domain upon receipt of results.
                  <br></br> <br></br>
                </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                    <div>
                      <br></br>
                      After struggling with poor gel extraction yields, advisor Lee Marie Raytek suggested purifying restriction digested insert products (extraneous fragments &lt; 40 bp) with a PCR purification kit as opposed to gel extraction.
                      <br></br> <br></br> 
                      Ligation and transformation continued to be troubleshooted during this week. Our usual total DNA mass (vector and insert) of 100 ng during ligation reactions was compared to a total mass of 200 ng—no improvement was found and we continued with 100 ng ligations. Lee Marie also suggested ligating with a higher insert-to-vector ratio, such as 7:1 or 10:1.
                      <br></br> <br></br>
                      Colony PCR was run on colonies grown from plated transformations following overnight incubation, but no insert-specific bands were seen during agarose gel validation.
                    </div>
                  </div>
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 5: June 2-8
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span> 
                <div>   
                  <br></br>
                  We received a liquid culture of CEN.PK2 from Asia Vighi in the Ignea Lab. CEN.PK2 was grown on yeast extract-peptone-dextrose (YPD)-agar plates for future use.
                  <br></br> <br></br>
                  New, sterile glycerol stocks were made of all of our backbones (pESC-H/L/U/W, pET-28).
                  <br></br> <br></br>
                </div>
                <span style={{fontWeight: 'bold'}}>SpyTag-EhaA</span>
                <div>
                  <br></br>
                  Colony PCR and diagnostic digest was run on more colonies grown from several transformations done during the previous week. Four plasmid samples miniprepped from cells transformed on May 29th were sent for sequencing—three of them (colonies 1, 5, and 6) had 100% complementarity to our desired cloning product! Glycerol stocks of DH5ɑ cells with successfully-cloned plasmids were made.
                  <br></br> <br></br>
                </div>
                <div>
                  <span style={{fontWeight: 'bold'}}>SpyCatcher-EhaA</span>
                  <div>
                    <br></br>
                    After the assembly of SpyTag-EhaA was confirmed to be successful, cloning of SpyCatcher-EhaA continued. SpyTag was excised out of the plasmid through restriction enzyme digestion and the resulting pET-28-EhaA was purified via gel extraction, but yields were very low.
                    <br></br> <br></br>
                  </div> 
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                    <div>
                      <br></br>
                      Cloning troubleshooting continued for this construct during this week.
                      <br></br> <br></br> 
                      DNA yields following purification of PCR and digestion products were repeatedly lower than anticipated. A greater amount of PCR product (25 μL) was digested and incubation time was doubled to ensure complete digestion.
                      <br></br> <br></br>
                    </div>
                    </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>TEV-EhaA</span>
                    <div>
                      <br></br>
                      TEV-EhaA gBlock and oligos from IDT were resuspended in sterile water. Working dilutions of the insert DNA (1 ng/μL) and primers (10 mM) were also made in sterile water. A pT7 (Amp) backbone modified to include a tetracycline-on (tet-on) inducible expression system (henceforth referred to as “pT7-tet”) was ordered from Twist, resuspended, and diluted to a work concentration of 1 ng/μL.
                      <br></br> <br></br>
                      PCR amplification, PCR purification, restriction digestion, and purification of the digested insert were performed during this week.
                      <br></br> <br></br>
                      Strange growth occurred following some transformations of this construct: cells indiscriminately grew in tiny colonies on the antibiotic selection plates for both the ligation reaction and the uncut backbone control. We hypothesized that this was due to destabilized ampicillin after months of storage and made new working stocks of 1000X ampicillin.
                      <br></br> <br></br>
                    </div>
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyTag003-sfGFP</span>
                    <div>
                      <br></br>
                      We received an agar stab of bacteria containing an Addgene plasmid of SpyTag003-sfGFP, a gift from Mark Howarth (Addgene <a href = "http://n2t.net/addgene:133454">plasmid # 133454</a> ; RRID:Addgene_133454), on June 3. Plasmids were miniprepped for every-day experimental use and a glycerol stock was made for long-term storage.
                      <br></br> <br></br>
                      As an initial validation of our plasmid order, a single-enzyme diagnostic digest was performed on the SpyTag003-sfGFP plasmid. Strangely, the digested and corresponding undigested miniprep appeared the same on an agarose gel: a single band running longer than 10,000 bp.
                    </div>
                  </div>
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 6: June 9-15
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyTag-EhaA</span>
                <div>
                  <br></br>
                   Successfully-cloned SpyTag-EhaA plasmids were miniprepped from DH5ɑ and transformed into BL21 for downstream protein work. Colony PCR was performed on BL21 colonies to confirm transformation success.
                  <br></br> <br></br>
                </div>
                <div>
                  <span style={{fontWeight: 'bold'}}>SpyCatcher-EhaA</span>
                  <div>
                    <br></br>
                    Yields of pure, digested pET-28-EhaA backbone were improved by troubleshooting restriction digestion and gel extraction: greater amounts of DNA was loaded into each digestion reaction.
                    <br></br> <br></br>
                    Given the SpyCatcher insert’s short length, we could afford to perform more 10:1 insert-vector ratio ligation reactions. Ligations with different backbone extract samples were performed and transformed into competent DH5ɑ cells.
                    <br></br> <br></br>
                    Colony PCR was run on selected colonies from successfully-grown colonies following a transformation. However, we realized belatedly that we did not actually possess any primers compatible with SpyCatcher-EhaA and were thus unable to obtain any revealing results.
                    <br></br> <br></br>
                  </div> 
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                    <div>
                      <br></br>
                      Starting from this week, work on the SpyCatcher-649 construct was split into two main teams. Cloning troubleshooting for this construct continued during this week.
                      <br></br> <br></br> 
                      During PCR, the amount of starting template DNA was increased to 2 ng. After consulting with advisor Lee Marie, multiple reactions were run in parallel during PCR and restriction digestion and bound into a single spin column during purification to further concentrate DNA. Annealing temperature was decreased below T<sub>m</sub> (from 72 °C to 68 °C) during PCR at Lee Marie’s suggestion to increase total primer binding—this was found to improve PCR yields.
                      <br></br> <br></br>
                      Following an improvement in purified PCR and digestion product yields, ligation and transformation reactions continued to be troubleshooted.
                      <br></br> <br></br>
                    </div>
                    </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>TEV-EhaA</span>
                    <div>
                      <br></br>
                      After successful transformation of pT7-tet backbone, colonies were screened via diagnostic digest. Sequencing of one promising colony confirmed that the plasmid was as ordered. However, a glycerol stock could not be made this week of the confirmed colony as the  ampicillin-resistant cells were inoculated in an LB-kanamycin liquid culture.
                      <br></br> <br></br>
                      A ligation of the TEV-EhaA insert from the previous week and the pT7-tet backbone was performed.
                      <br></br> <br></br>
                    </div>
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyTag003-sfGFP</span>
                    <div>
                      <br></br>
                      A double-enzyme diagnostic digest of the SpyTag003-sfGFP plasmid was performed to validate our plasmid order. This time, the digested plasmid ran at an expected length of approximately 6,000 bp. As a final confirmation, a miniprep sample was sent for sequencing, which returned correct results.
                      <br></br> <br></br>
                      The plasmid was transformed into BL21 for downstream protein work. To validate successful transformation, BL21 liquid cultures were miniprepped for a diagnostic digest. As per Lee Marie’s advice, multiple liquid cultures were grown for each of two colonies and bound to the same spin column during miniprep to increase DNA yields. However, DNA from both colonies were mistakenly combined into the same spin column and the experiment has to be repeated the following week.
                    </div>
                  </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Protein Purification">
            <div id="heading2-subheading2-section">
              <p>
                Preparations for protein work were made during this week and team members were introduced to sodium dodecyl sulfate-polyacrylamide gel electrophoresis (SDS-PAGE) and crude lysis of bacterial samples.
              </p>
            </div>
          </DropdownSection>

          {/* Heading 3 - Subheading 3 using DropdownSection */}
          <DropdownSection title="Coculturing">
            <div id="heading2-subheading2-section">
              <p>
              Growth curves of S. cerevisiae in YPD media at 30 °C, E. coli in LB broth at 30 °C, and E. coli in LB broth at 37 °C were charted and compared. E. coli noticeably grew faster at 37 °C than at 30 °C.
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 7: June 16-22
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span> 
                <div>   
                  <br></br>
                  We received B. subtilis strain CVM 179 as an agar slant from Cultivarium and grew it on an LB-agar plate grown at room temperature. A glycerol stock was made for long-term storage.
                  <br></br> <br></br>
                  Having almost depleted our stock of flash-frozen competent DH5ɑ cells, we made another batch of competent cells. However, cell survival will need to be tested as glycerol was not added to the cells before flash-freezing in an ethanol bath.
                  <br></br> <br></br>
                </div>
                <span style={{fontWeight: 'bold'}}>SpyTag-EhaA</span>
                <div>
                  <br></br>
                  Glycerol stocks of two BL21 colonies transformed with SpyTag-EhaA were made.
                  <br></br> <br></br>
                </div>
                <div>
                  <span style={{fontWeight: 'bold'}}>SpyCatcher-EhaA</span>
                  <div>
                    <br></br>
                    A diagnostic digest was run on transformants from the previous week. However, no noticeable fragment length could be detected on a 1% agarose gel. Given that the SpyCatcher fragment is only approximately 300 bp longer than the excised SpyTag fragment (with total plasmid length at 6792 and 6492 bp respectively), samples were run again in a 0.5% agarose gel to better visualize any potential fragment length changes. Despite this, no significant difference could be found.
                    <br></br> <br></br>
                    More ligation reactions with different backbone extract samples were performed and transformed into competent DH5ɑ. Another diagnostic digest was performed on select colonies from several transformations. Four plasmid samples showed increased length on a 0.5% gel, of which two were sent for sequencing with successful results.
                    <br></br> <br></br> 
                    Glycerol stocks were made of the successfully-cloned colonies.
                    <br></br> <br></br>
                  </div> 
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                    <div>
                      <br></br>
                      Ligation and transformation of this construct continued during this week.
                      <br></br> <br></br> 
                      Colony PCR and diagnostic digests were performed on many colonies from several transformations to validate successful cloning, however results were unpromising so no samples were sent for sequencing.
                      <br></br> <br></br>
                    </div>
                    </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>TEV-EhaA</span>
                    <div>
                      <br></br>
                      Glycerol stocks of pT7-tet DH5ɑ colonies were made.
                      <br></br> <br></br>
                      The ligation from the previous week was transformed into competent DH5ɑ cells. Colony PCR and diagnostic digest were performed on four of many colonies that grew on antibiotic-selection plates. Of the tested colonies, colony 3 showed promising results during both validation tests. However, miniprep concentrations were repeatedly too low to send for sequencing.
                      <br></br> <br></br>
                    </div>
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyTag003-sfGFP</span>
                    <div>
                      <br></br>
                      Glycerol stocks were made from BL21 colonies transformed with SpyTag003-sfGFP.
                    </div>
                  </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Protein Purification">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyTag003-sfGFP</span>
                <div>
                  <br></br>
                  Preliminary protein work was started with total protein extraction from BL21 transformed with SpyTag003-sfGFP. Samples were loaded in an SDS-PAGE gel and visualized via Coomassie staining. A liquid culture was inoculated from glycerol stock to continue protein work next week.
                </div>
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 8: June 23-29
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span> 
                <div>   
                  <br></br>
                  More competent DH5ɑ cells were prepared during this week. Competent cells were originally intended to be flash-frozen, but our chemical supply shop was closed and we could not buy glycerol for storage at -80 °C.
                  <br></br> <br></br>
                </div>
                <div>
                  <span style={{fontWeight: 'bold'}}>SpyCatcher-EhaA</span>
                  <div>
                    <br></br>
                    This construct was transformed into competent BL21 cells for downstream protein work.
                    <br></br> <br></br>
                  </div> 
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                    <div>
                      <br></br>
                      Ligation and transformation of this construct continued during this week.
                      <br></br> <br></br> 
                      Colony PCR and diagnostic digests were performed on many colonies from several transformations to validate successful cloning. One colony showed promising preliminary results and a miniprep was sent for sequencing. Unfortunately, although assembly was successful, the insert contained two frameshift mutations that rendered the plasmid unusable for protein expression.
                      <br></br> <br></br>
                      More insert DNA was PCR amplified and purified in anticipation of more cloning work in the near future.
                      <br></br> <br></br>
                    </div>
                    </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>TEV-EhaA</span>
                    <div>
                      <br></br>
                      pT7-TEV-EhaA samples were miniprepped and sent for sequencing with successful results.
                      <br></br> <br></br>
                    </div>
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>eGFP</span>
                    <div>
                      <br></br>
                      eGFP gBlock and oligos from IDT were resuspended in sterile water. Working dilutions of the insert DNA (1 ng/μL) and primers (10 mM) were also made in sterile water.
                      <br></br> <br></br>
                      PCR amplification, PCR purification, restriction digestion, and purification of the digested insert were performed during this week.
                      <br></br> <br></br> 
                      pESC-U backbone was prepared and digested for ligation and the ligated plasmid was transformed into competent DH5ɑ cells.
                    </div>
                  </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Protein Purification">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span>
                <div>
                  <br></br>
                  Different variations in our SDS-PAGE and Coomassie staining/destaining protocols were tested to optimize our protein gel visualization.
                  <br></br> <br></br>
                </div>
                <span style={{fontWeight: 'bold'}}>SpyTag003-sfGFP</span>
                <div>
                  <br></br>
                  BL21 liquid cultures containing this construct that were started during the previous week were grown to optical density at 600 nm (OD<sub>600</sub>) = 0.5 at 37 °C and induced with 0.42 mM isopropyl β-d-1-thiogalactopyranoside (IPTG). Induced and non-induced samples were compared via SDS-PAGE.
                </div>
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 9: June 30-July 6
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span> 
                <div>   
                  <br></br>
                  More competent DH5ɑ cells were prepared during this week. Cell viability and competency were tested with a positive control (uncut 4.67 ng/μL miniprep of pET-28-JW) transformation.
                  <br></br> <br></br>
                </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                    <div>
                      <br></br>
                      New insert and backbone samples were amplified, digested, and purified for assembly. Different primer annealing temperatures during PCR amplification were tested; a temperature gradient was set up in the thermocycler. We found that further dropping the annealing temperature below the Tm recommended by NEB’s online calculator significantly improved our PCR yields. We additionally began to pool parallel PCR reactions into the same purification to boost yields even more.
                      <br></br> <br></br> 
                    </div>
                    </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>eGFP</span>
                    <div>
                      <br></br>
                      Ligation and transformation were tested during this week.
                      <br></br> <br></br>
                      Cleaner and higher concentration pESC-U backbone samples were prepared for cloning.
                    </div>
                  </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Protein Purification">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyTag003-sfGFP</span>
                <div>
                  <br></br>
                  SDS-PAGE comparison of induced and non-induced samples were compared. A protocol for fast Coomassie staining and destaining (via microwave oven) was optimized.
                  <br></br> <br></br>
                  Protein expression trials were conducted to find the optimal growth conditions in preparation for protein purification. Different induction parameters were tested: growth at 25 °C vs. 37 °C; IPTG concentration at 0.1 mM vs. 0.5 mM vs. 1 mM. Aliquots of the culture were taken at the time of induction (zero-hour), after a few hours of growth at the end of the work day, and the next morning—all aliquots were pelleted and resuspended in laemmli buffer in preparation of loading in SDS-PAGE.
                </div>
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 10: July 7-13
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span> 
                <div>   
                  <br></br>
                  Test transformations of last week’s competent cells were performed—transformation efficiency was found to be lower than previously-made batches of competent cells. We decided to try the CCMB80 competization protocol as performed by Zimo Jin, a graduate student in the Ignea Lab at McGill University. Competent cells produced by this method and our previous method were transformed with a test pET-28a plasmid under the same conditions and efficiency was compared: more colonies seemed to have grown in the CCMB80 set, however the bacteria appeared to have grown without strong selection. We decided to run another set of test transformations the following week.
                  <br></br> <br></br>
                  We tested different volumes of liquid cultures grown in 15 mL culture tubes. Originally, all of our cultures were 10 mL in volume—we compared 2 mL, 3 mL, 5 mL, and 10 mL cultures grown overnight and found that the smaller volume cultures grew to a higher optical density and produced higher concentration miniprep samples. We decided to consistently make 3 mL liquid cultures in 15 mL culture tubes going forward, or a volume 1/5 of the container size.
                  <br></br> <br></br>
                </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                    <div>
                      <br></br>
                      More ligations of pESC-W-SpyCatcher-649 were assembled and transformed into competent DH5ɑ. With higher DNA concentrations, we were able to assemble smaller, 10 µL ligation reactions. 5 µL of the ligation reaction was transformed following a 1-hour incubation; 5 µL were allowed to incubate overnight at 4 °C and transformed the next day. Some selection plates had growth of transformants, which were screened via insert-specific colony PCR. Sadly, the agarose gel did not show any bands corresponding to the length of the insert.
                      <br></br> <br></br> 
                    </div>
                    </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>eGFP</span>
                    <div>
                      <br></br>
                      More ligations of pESC-U-SpyCatcher-649 were assembled and transformed into competent DH5ɑ. With higher DNA concentrations, we were able to assemble smaller, 10 µL ligation reactions. 5 µL of the ligation reaction was transformed following a 1-hour incubation; 5 µL were allowed to incubate overnight at 4 °C and transformed the next day. Sadly, no transformants grew on any selection plates.
                      <br></br> <br></br>
                      We continuously had issues with miniprepping high-yield pESC-U backbone samples. We decided to miniprep all the pESC vectors (aside from pESC-W, which we were already cloning SpyCatcher-649 into) and found that pESC-L samples consistently had the highest yields. Since the pESC vectors all contain the same multiple cloning site (MCS), we decided to proceed with pESC-L for all subsequent eGFP cloning.
                      <br></br> <br></br>
                      In an effort to improve cloning efficiency and decrease incomplete digestion, we extended the restriction digest period to at least 1 hour and added alkaline phosphatase to backbone samples at the start of the incubation time.
                    </div>
                  </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Membrane Protein Assays">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyTag-EhaA</span>
                <div>
                  <br></br>
                  Liquid cultures were inoculated from overnight cultures and grown to OD<sub>600</sub>: 0.5 and induced with 0.1 mM IPTG. Cells were allowed to grow for 3 hours post-induction and were pelleted; pellets were stored in the freezer for analysis the following week.
                </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 3 - Subheading 3 using DropdownSection */}
          <DropdownSection title="Protein Purification">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyTag003-sfGFP</span>
                <div>
                  <br></br>
                  Last week’s extraction samples were run in SDS-PAGE, however the gel bands were too faint to properly analyze. More expression trials were performed as SDS-PAGE and Coomassie staining protocols were refined in an effort to ascertain the optimal growth conditions for protein expression. As our sample volumes were too small for the sonicator, we pursued a new cell lysis method involving freeze-thaw cycles in a dry ice/ethanol bath.
                </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 5 - Subheading 5 using DropdownSection */}
          <DropdownSection title="Microscopy">
            <div id="heading2-subheading2-section">
              <p>
                We were first introduced to and trained on the Olympus IX83 confocal microscope by Gala Montiel Rubies, a graduate student in the Nicolau Lab at McGill University, during this week.
              </p>
            </div>
          </DropdownSection>

        <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 11: July 14-20
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span> 
                <div>   
                  <br></br>
                  Due to suspicious growth on kanamycin selection plates during tests done the previous week, we re-tested transformation efficiency and cell survival in all batches of competent cells with  kanamycin-resistance and ampicillin-resistance plasmids. We also directly plated our newest batch of CCMB80-competent DH5ɑ on kanamycin, ampicillin, and agar-only plates. We found that our DH5ɑ stock is resistant to kanamycin! A miniprep was performed on non-transformed DH5ɑ and plasmid DNA was isolated—we reasoned that our cells must have been contaminated with another bacterial sample carrying a kanamycin-resistant plasmid during the competization process. As our remaining cloning workflows only involved ampicillin-resistant vectors, we decided to temporarily continue with the CCMB80-method competent cells given their significantly higher transformation efficiency.
                  <br></br> <br></br>
                </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                    <div>
                      <br></br>
                      pESC-W backbone samples were prepared for ligation and digested for at least 3 hours. Overnight ligation reactions were compared with those incubated for 1 hour at room temperature—no noticeable difference in colony growth was observed and overnight incubation was abandoned. Our most concentrated and pure insert and backbone samples were ligated at 7:1 and 10:1 ratios and transformed—7:1 appeared to be the most optimal ratio for this construct.
                      <br></br> <br></br> 
                      Transformants were screened by colony PCR using insert-specific primers: no insert-length bands were seen on the agarose gel. We decided to order GAL10 sequencing primers as described by Agilent’s “pESC Yeast Epitope Tagging Vectors” Instruction Manual. Colony PCR was re-run using the GAL10 primers and insert-length bands were seen in 2 of the screened colonies!
                      <br></br> <br></br>
                    </div>
                    </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>tet-mRuby2-TEV-EhaA</span>
                    <div> 
                      <br></br> 
                      After having successfully cloned TEV-EhaA into our pT7-tet backbone, we belatedly realized that we would not be able to co-transform both this construct and SpyTag/SpyCatcher in E. coli as pT7 and pET-28 have the same pMB1 origin of replication (ORI). To remediate this issue, we designed a new backbone to clone the TEV-EhaA insert into. We decided to also include a red fluorescent protein in this construct for visualization under fluorescent confocal microscopy. The tet-mRuby2 system—the mRuby2 gene under a constitutive promoter, the tet-on inducer system, and a conveniently-placed MCS—was ordered in a pTwist Amp Medium Copy vector, which contains the p15A ORI.
                      <br></br> <br></br>
                      The tet-mRuby2 backbone transformed into competent DH5ɑ and prepared for assembly through restriction digest. The digested backbone was ligated with existing stocks of purified, digested TEV-EhaA insert. Colony PCR and diagnostic digest screening of transformants was run and several positive colonies were sent for sequencing.
                      <br></br> <br></br>
                  </div>
                    <span style={{fontWeight: 'bold'}}>eGFP</span>
                    <div>
                      <br></br>
                      Colony PCR using insert-specific primers and diagnostic digest screening of many transformants was performed. Although the colony PCR showed plausible amplification of the insert, the insert length is quite small (~700 bp) and it was difficult to discern a length difference compared to the negative pESC-L control in the diagnostic digest. Samples were run again in a 0.5% gel and 3 minipreps were selected for whole-plasmid sequencing. Unfortunately, all sequencing results returned as the empty pESC-L backbone.
                    </div>
                  </div>
              </p>
            </div>
          </DropdownSection>

        {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Membrane Protein Assays">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyTag-EhaA</span>
                <div>
                  <br></br>
                    DH5ɑ and BL21 transformed with pET-28a-SpyTag-EhaA were induced with IPTG, pelleted, and lysed in lysis buffer via sonication. Each lysate was split into two fractions: one with Triton-X100 detergent added, one without. Whole cell and soluble protein fractions were collected and visualized in SDS-PAGE. No noticeable difference was observed between lanes, possibly due to the low concentration of membrane proteins in the lysate.
                </div>
              </p>
            </div>
          </DropdownSection>

        {/* Heading 3 - Subheading 3 using DropdownSection */}
          <DropdownSection title="Protein Purification">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span>
                <div>
                  <br></br>
                  Bovine serum albumin (BSA) standards were made and diluted into 0.25, 0.5, 0.75, 1.0, 1.5, and 2 ng/mL samples and run in SDS-PAGE gels to compare Coomassie G-250 and R-250 staining efficacy. We found that we obtain the clearest resolution when staining with Coomassie R-250 and destaining with destaining solution (40% methanol, 10% acetic acid).
                  <br></br> <br></br>
                </div>
                <span style={{fontWeight: 'bold'}}>SpyTag003-sfGFP</span>
                <div>
                  <br></br>
                  Protein extraction was performed on last week’s expression trial samples by freeze-thaw lysis and samples were run in SDS-PAGE.
                </div>
              </p>
            </div>
          </DropdownSection>

        <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 12: July 21-27
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span> 
                <div>   
                  <br></br>
                  The miniprep isolated from the contaminated DH5ɑ was linearized and analyzed in an agarose gel. Sequencing results showed that our competent cell stock had been contaminated with cells containing our pET-28-SpyTag-EhaA construct. Competent DH5ɑ, as well as BL21, were re-made according to the CCMB80 method and test transformations were performed to assess transformation efficiency and screen for contamination. We found that our new competent BL21 also displayed signs of kanamycin resistance and remade BL21 competent cells again.
                  <br></br> <br></br>
                </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-EhaA</span>
                    <div>
                      <br></br>
                      SpyCatcher-EhaA was transformed into BL21(DE3) competent cells from NEB and additionally co-transformed with a plasmid containing mRuby2 for visualization under fluorescent confocal microscopy. Glycerol stocks of successful transformations were made and stored at -80 °C.
                      <br></br> <br></br> 
                    </div>
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                    <div>
                      <br></br>
                      A new insert sample was prepared and ligated with all existing backbone samples while validation of last week’s samples continued.
                      <br></br> <br></br> 
                      After promising colonies from the previous week were analyzed via diagnostic digest, plasmids were sent for whole-cell sequencing, which returned results of 100% complementarity to our designed construct! However, as these transformations had been performed with competent cells containing another plasmid (see General subsection), we decided to re-transform the successful minipreps into new competent cells and grow them on ampicillin-only selection plates. We hoped that not selecting for the other resistance marker would allow the cells to naturally lose the contaminant plasmid over time. In case the new transformants still carried the other plasmid, re-transformed colonies were picked and grown in LB-kanamycin liquid cultures. Colonies that did not grow in kanamycin cultures were then used to inoculate ampicillin cultures for downstream work. As an additional precaution, the new transformants were again miniprepped and analyzed in a diagnostic digest with a restriction enzyme known to cut both plasmids. Select colonies that displayed only one band corresponding to the SpyCatcher-649 construct on the agarose gel were sent for re-sequencing.
                      <br></br> <br></br>
                    </div>
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>tet-mRuby2-TEV-EhaA</span>
                    <div> 
                      <br></br> 
                      Plasmids that were sent for sequencing during the previous week returned successful results! However, as these transformations had been performed with competent cells containing another plasmid (see General subsection), we decided to re-transform the successful minipreps into new competent cells and grow them on ampicillin-only selection plates. We hoped that not selecting for the other resistance marker would allow the cells to naturally lose the contaminant plasmid over time.
                      <br></br> <br></br>
                  </div>
                  </div>
                    <span style={{fontWeight: 'bold'}}>eGFP</span>
                    <div>
                      <br></br>
                      Ligation and transformation of the construct continued this week but no colonies grew on appropriate selection plates. This was quite concerning as some growth is usually seen regardless of construct identity. Colony PCR was run to screen colonies from transformations previously plated with no positive results.
                      <br></br> <br></br>
                    </div>
                    <span style={{fontWeight: 'bold'}}>mNeonGreen-mRuby3</span>
                    <div>
                      <br></br>
                      DNA ordered as a clonal gene from Twist Biosciences was resuspended in sterile water and transformed into NEB BL21(DE3) competent cells. Although very few colonies grew despite transforming with pure DNA, colony PCR was performed on transformants to validate success. A confusing result arose: a faint band at the correct length could be seen but a much brighter band at a shorter length was also present in all lanes of the agarose gel. We assumed that this was an issue with the diagnostic digest and not of the construct and decided to proceed as is. A glycerol stock of the plasmid in BL21 was made.
                    </div>
              </p>
            </div>
          </DropdownSection>

        {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Membrane Protein Assays">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyTag-EhaA</span>
                <div>
                  <br></br>
                  BL21 transformed with SpyTag-EhaA were induced with 1 mM IPTG at OD600: 0.5. After several hours of growth, the culture was split into two tubes and extracted via sonication. Triton-X100 detergent was added to one fraction. Whole cell and soluble lysate of induced and non-induced samples, with or without detergent, were analyzed in a SDS-PAGE gel. However, no induction-specific band could be found in any fraction, suggesting that either the induction or extraction method was ineffective.
                </div>
              </p>
            </div>
          </DropdownSection>

        {/* Heading 3 - Subheading 3 using DropdownSection */}
          <DropdownSection title="Protein Purification">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span>
                <div>
                  <br></br>
                  BSA standards were made and run in SDS-PAGE to test different Coomassie staining and destaining conditions. Container size, number of wash steps, volume of staining/destaining solution were varied—we found that these did not have a significant effect on signal strength. Staining with Coomassie G250 and R250 stains were compared. We found that Coomassie R250 provided a much clearer signal and decided to proceed with that in future Coomassie staining work.
                  <br></br> <br></br>
                </div>
                <span style={{fontWeight: 'bold'}}>SpyTag003-sfGFP</span>
                <div>
                  <br></br>
                  Expression trials were performed again after resolving issues with poor SDS-PAGE gel quality and having optimized our testing protocol. We reasoned that an intermediate aliquot was unnecessary and omitted it in the interest of time: samples incubated overnight were compared only to samples taken at the time of induction. The optimal expression conditions for  SpyTag003-sfGFP were finally found to be incubation at 37 °C, while induction at an IPTG concentration of between 0.1-1 mM IPTG produced similar amounts of protein.
                </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 5 - Subheading 5 using DropdownSection */}
          <DropdownSection title="Microscopy">
            <div id="heading2-subheading2-section">
              <p>
                Cultures of E. coli BL21 transformed with SpyTag-EhaA and SpyCatcher-EhaA respectively were induced with 1 mM IPTG at OD<sub>600</sub>: 0.5 and mixed to visualize whether cells would form aggregates. It works!
              </p>
            </div>
          </DropdownSection>

        <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 13: July 28-August 3
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>General</span> 
                <div>   
                  <br></br>
                  Transformation of competent BL21 cells made during the previous week were tested with 2 ng of empty pT7 backbone. The cells were also plated on LB-amp and LB-kan agar plates and were found not to possess any unwanted antibiotic resistance.
                  <br></br> <br></br>
                  Preparation for yeast transformations were made and reagents were purchased or received from the Ignea Lab at McGill University. Our synthetic complete (SC) agar plates were found to be too soft to properly spread liquid on—we resolved this by adding agar to a higher final percentage and later learned that this may have been caused by improper pH-ing of the media.
                  <br></br> <br></br>
                </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyTag-EhaA</span>
                    <div>
                      <br></br>
                      SpyTag-EhaA was co-transformed with a plasmid containing mRuby2 into BL21 competent cells for visualization under fluorescent confocal microscopy. Co-transformed colonies were miniprepped, which was then analyzed via diagnostic digest: two distinct bands at the correct length were visualized by agarose gel electrophoresis.
                      <br></br> <br></br>
                    </div>
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-EhaA</span>
                    <div>
                      <br></br>
                        SpyCatcher-EhaA was co-transformed with a plasmid containing mRuby2 into BL21 competent cells for visualization under fluorescent confocal microscopy. Co-transformed colonies were miniprepped, which was then analyzed via diagnostic digest: two distinct bands at the correct length were visualized by agarose gel electrophoresis.
                      <br></br> <br></br> 
                    </div>
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                    <div>
                      <br></br>
                      Re-sequenced colonies were stored as glycerol stocks.
                      <br></br> <br></br> 
                      The successful assembly of this construct allowed us to begin transformations into S. cerevisiae. We first attempted Lee Marie Raytek’s yeast transformation protocol during this week.
                      <br></br> <br></br>
                    </div>
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>tet-mRuby2-TEV-EhaA</span>
                    <div> 
                      <br></br> 
                      In case the new transformants still carried the other plasmid, re-transformed colonies were picked and grown in LB-kanamycin liquid cultures. Colonies that did not grow in kanamycin cultures were then used to inoculate ampicillin cultures for downstream work. As an additional precaution, the new transformants were again miniprepped and analyzed in a diagnostic digest with a restriction enzyme known to cut both plasmids. Select colonies that displayed only one band corresponding to the SpyCatcher-649 construct on the agarose gel were sent for re-sequencing. A glycerol stock of DH5ɑ transformed with the construct was made.
                      <br></br> <br></br>
                      Correct constructs were transformed into E. coli BL21 for protein expression.
                      <br></br> <br></br> 
                  </div>
                  </div>
                    <span style={{fontWeight: 'bold'}}>eGFP</span>
                    <div>
                      <br></br>
                      Different primer annealing temperatures (55-65 °C) during PCR were tested by setting up a gradient in the thermocycler. Different ligation ratios between insert and backbone samples were varied—we found that a 5:1 ratio seemed to produce the most colonies. Colony PCR and diagnostic digest were performed to screen transformants and minipreps were sent for whole-plasmid sequencing. The receipt of successful sequencing results officially marked the end of our DH5ɑ cloning workflows! Glycerol stocks were made for long-term storage.
                    </div>
              </p>
            </div>
          </DropdownSection>

        {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Protein Purification">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyTag003-sfGFP</span>
                <div>
                  <br></br>
                  SpyTag003-sfGFP was expressed at large-scale in a 1 L culture and induced with 0.1 mM IPTG in accordance with expression trial results. The culture was incubated shaking at 37 °C overnight and harvested by centrifugation at 5000 xg for 15 minutes at 4 °C. Pellets were flash-frozen and preserved for purification planned for the following week.
                  <br></br> <br></br>
                </div>
                <span style={{fontWeight: 'bold'}}>mNeonGreen-mRuby3</span>
                <div>
                  <br></br>
                  Trials comparing protein expression across different temperatures (16, 25, and 37 °C) and IPTG concentrations (0, 0.1, 0.5, 1.0 mM) were performed and BL21 were lysed through repeated freeze-thaw cycles in liquid nitrogen. However, when samples were compared following SDS-PAGE and Coomassie staining, no protein-specific band could be seen at the appropriate molecular weight.
                </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 3 - Subheading 3 using DropdownSection */}
          <DropdownSection title="Microscopy">
            <div id="heading2-subheading2-section">
              <p>
                Unmodified CEN.PK2 and DH5ɑ alone or mixed were imaged to form a baseline for normal microbe phenotypes and allow us to gain more microscopy experience under the supervision of Narvada Bhurosah (Nicolau Lab).
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 14: August 4-10
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyTag-EhaA + mRuby2-TEV-EhaA</span> 
                <div>   
                  <br></br>
                  pET-28a-SpyTag-EhaA and tet-mRuby2-TEV-EhaA were co-transformed into BL21 under ampicillin and kanamycin selection. To validate co-transformation success, select colonies were miniprepped and analyzed via diagnostic digest—two bands corresponding to the length of each plasmid could be seen on the agarose gel.
                  <br></br> <br></br>
                </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-EhaA + mRuby2-TEV-EhaA</span>
                    <div>
                      <br></br>
                      pET-28a-SpyCatcher-EhaA and tet-mRuby2-TEV-EhaA were co-transformed into BL21 under ampicillin and kanamycin selection. To validate co-transformation success, select colonies were miniprepped and analyzed via diagnostic digest—two bands corresponding to the length of each plasmid could be seen on the agarose gel.
                      <br></br> <br></br>
                    </div>
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                    <div>
                      <br></br>
                      We continued to practice yeast transformations this week with both Lee Marie Raytek’s protocol as well as the one passed on to us by Laura Hebert (McGill iGEM 2024).
                      <br></br> <br></br> 
                    </div>
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>tet-mRuby2-TEV-EhaA</span>
                    <div>
                      <br></br>
                      Transformed BL21 were miniprepped and validated with diagnostic digest. Glycerol stocks of the successfully transformed BL21 were made.
                      <br></br> <br></br> 
                    </div>
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>eGFP</span>
                    <div> 
                      <br></br> 
                      We continued to practice yeast transformations this week with both Lee Marie Raytek’s protocol as well as the one passed on to us by Laura Hebert (McGill iGEM 2024).
                  </div>
                  </div>
              </p>
            </div>
          </DropdownSection>

        {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Protein Purification">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyTag003-sfGFP</span>
                <div>
                  <br></br>
                  Flash-frozen cell pellets grown during the previous week were combined and resuspended in lysis buffer before protein purification. SpyTag003-sfGFP was purified by immobilized metal affinity chromatography (IMAC) under the supervision of graduate advisor Dustin Myskiw! Purification fractions were analyzed by SDS-PAGE, but samples were not properly loaded and the gel had to be rerun.
                  <br></br> <br></br>
                </div>
                <span style={{fontWeight: 'bold'}}>mNeonGreen-mRuby3</span>
                <div>
                  <br></br>
                  Expression trials were re-run with the same conditions as the previous week and samples were extracted via freeze-thaw lysis. Upon SDS-PAGE analysis, we noticed that there was noticeable protein induction—just not at the right molecular weight. We decided to re-transform the mNeonGreen-mRuby3 plasmid into DH5ɑ under kanamycin selection.
                </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 3 - Subheading 3 using DropdownSection */}
          <DropdownSection title="Microscopy">
            <div id="heading2-subheading2-section">
              <p>
                Expression of SpyTag-EhaA and SpyCatcher-EhaA was induced in BL21 with 0, 0.1, or 1 mM IPTG. Cells were allowed to grow before mixing and both unmixed and mixed samples were pelleted and stored in the fridge. Samples were later resuspended—the unmixed samples were then mixed—and the “old” and “new” mixes were compared. We also noticed that the mixed sample formed a noticeably larger pellet, which was harder to resuspend, and avoided pelleting mixed samples in the future.
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 15: August 11-17
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span> 
                <div>   
                  <br></br>
                  pESC-W-SpyCatcher-649 was transformed into CEN.PK2 with little success. Different variables in both transformation protocols (Lee Marie’s and Laura’s) were modified: amount of cells used in the starting culture, solution composition, incubation time, addition of reducing agent to transformation mixture (β-mercaptoethanol/β-ME), and volume of DNA.
                  <br></br> <br></br>
                </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>eGFP</span>
                    <div>
                      <br></br>
                      pESC-L-GFP was transformed into CEN.PK2 with little success. Different variables in both transformation protocols (Lee Marie’s and Laura’s) were modified: amount of cells used in the starting culture, solution composition, incubation time, addition of reducing agent to transformation mixture (β-mercaptoethanol/β-ME), and volume of DNA.
                      <br></br> <br></br>
                    </div>
                  </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>mNeonGreen-mRuby3</span>
                    <div>
                      <br></br>
                      A miniprep of our mNeonGreen-mRuby3 stock was sent for sequencing and was found to actually be SpyTag003-sfGFP, explaining the protein gel band found at a lower molecular weight. We realized that this mix-up was made possible as we had plated our transformations on a kanamycin selection plate, while the pET-23 backbone that contained mNeonGreen-mRuby3 actually featured an ampicillin resistance.
                      <br></br> <br></br>
                      The original template DNA ordered from Twist Biosciences was transformed again into BL21, but this time under the proper ampicillin selection.
                      <br></br> <br></br> 
                  </div>
                  </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Microscopy">
            <div id="heading2-subheading2-section">
              <p>
                E. coli expressing SpyTag-EhaA and SpyCatcher-EhaA were induced at different IPTG concentrations (0, 0.1, 1 mM) to test if titrating the inducer would result in aggregates of different sizes. Samples were allowed to mix for several hours and aggregate formation was observed under a confocal microscope. See our <a href = "http://localhost:5173/mcgill/results"> Results page </a> for more details.
              </p>
            </div>
          </DropdownSection>

        <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 16: August 18-24
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>GFP</span> 
                <div>   
                  <br></br>
                  A single CEN.PK2 colony from a sequential transformation of pESC-L-GFP following pESC-W-SpyCatcher-649 grew on synthetic complete (SC)/glucose (-TRP/-LEU) media following several days of incubation at 30 °C. A liquid culture was inoculated from this colony and induced with galactose following overnight incubation.
                  <br></br> <br></br>
                  pESC-L-GFP was cloned into CEN.PK2 already possessing pESC-W-SpyCatcher-649 using Laura Hebert’s method. However, this transformation was not additionally validated due to the visualization of fluorescent green yeast via confocal microscopy.
                </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Protein Purification">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>mNeonGreen-mRuby3</span>
                <div>
                  <br></br>
                  Protein expression of sequence-confirmed mNeonGreen-mRuby3 in BL21 was tested at different conditions: 0 mM, 0.1 mM, 0.5 mM, and 1 mM IPTG concentration at both 30 °C and 37 °C. SDS-PAGE analysis showed that the protein expressed equally well at 0.1 mM, 0.5 mM, and 1 mM IPTG at 37 °C and was found to be present in similar concentrations in both the whole cell lysate and the soluble fraction. A 1 L culture was induced with 0.5 mM and allowed to incubate overnight at 37 °C; cells were lysed via sonication. The mNeonGreen-mRuby3 protein was then successfully purified through Ni-NTA IMAC purification.
                </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 3 - Subheading 3 using DropdownSection */}
          <DropdownSection title="Microscopy">
            <div id="heading2-subheading2-section">
              <p>
                Samples of SpyCatcher-649 alone or co-transformed with GFP in CEN.PK2 were induced in galactose-containing media for 4 days or 1 day. SpyTag-EhaA co-transformed with mRuby2 in BL21 was induced at OD<sub>600</sub> 0.5 with 0.1 mM or 1 mM IPTG and allowed to grow for 1 hour before mixing with S. cerevisiae samples. Some small aggregate formation was observed but these results were not definitive: the yeast seemed to only form small clumps and did not seem to interact too much with the bacteria.
                <br></br><br></br>
                Reversibility of adhesion in E. coli was tested using soluble TEV protease purchased from NEB. BL21 containing SpyTag-EhaA or SpyCatcher-EhaA, both co-transformed with mRuby2, were induced with 0.1 mM IPTG and allowed to grow for 45 minutes before cultures were harvested. Pellets were resuspended in TEV buffer (50 mM Tris-HCl pH 7.5, 150 mM NaCl, 1 mM DTT) and different amounts of TEV protease were added: 0 uL, 1.5 uL, or 3 uL. Negative controls of induced SpyTag-EhaA only or induced SpyCatcher-EhaA only were also visualized under confocal microscopy. Unfortunately, no aggregate formation was observed in any samples, including our TEV-free positive control, and our cells’ phenotype suggested that they were under stress.
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 17: August 25-31
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Protein Purification">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyTag003-sfGFP</span>
                <div>
                  <br></br>
                  Fractions from protein purification were re-run in SDS-PAGE.
                  <br></br> <br></br>
                </div>
                <span style={{fontWeight: 'bold'}}>mNeonGreen-mRuby3</span>
                <div> 
                  <br></br>
                  Fractions from protein purification were re-run in SDS-PAGE.
                </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 3 - Subheading 3 using DropdownSection */}
          <DropdownSection title="Microscopy">
            <div id="heading2-subheading2-section">
              <p>
                The E. coli-E. coli reversibility assay with soluble TEV protease was repeated this week to test whether last week’s suspicious results were due to issues in sample preparation or with the actual design of our Parts. This time, the E. coli had morphology similar to what we had seen in previous, healthy samples and the protease appeared to be able to separate our SpyTag-SpyCatcher-mediated aggregates!
                <br></br><br></br>
                The assay was repeated later in the week with longer incubation times: the protease was added either at the start of the SpyTag-SpyCatcher mixing period or after a given amount of time after mixing began (0, 15, 30 minutes); the sample was allowed to incubate for 1 hour at 30 °C before microscopy. See our <a href = "http://localhost:5173/mcgill/results"> Results page</a> for more details.
                <br></br><br></br>
                S. cerevisiae transformed with SpyCatcher-649 and GFP under the GAL1/GAL10 bidirectional promoter were induced by resuspension in SC/galactose (-TRP/-LEU) media to an OD<sub>600</sub> of 0.35 and allowed to grow overnight. Different ratios of bacteria expressing SpyTag-EhaA and yeast expressing SpyCatcher-649 were mixed with the hypothesis that perhaps our samples were too concentrated with yeast, causing them to clump together among themselves. Natural yeast aggregation was also assessed in samples containing unmodified CEN.PK2 only: we found that yeast cells alone formed the small groups previously seen after mixing with E. coli, suggesting that our inter-species adhesion was not successful.
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 18: September 1-7
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Heading 2 - Subheading 3 using DropdownSection */}
          <DropdownSection title="Microscopy">
            <div id="heading2-subheading2-section">
              <p>
                To assess the proper function of our membrane-displayed SpyCatcher, we had worked on purifying the SpyTag003-sfGFP protein during the past few weeks. Since we already know that our E. coli-expressed SpyCatcher-EhaA functions properly and is able to form bonds with SpyTag-EhaA, we decided to first mix the protein with E. coli. This sets a baseline for the SpyTag003-sfGFP assay under microscopy before moving on to yeast troubleshooting. E. coli expressing SpyCatcher-EhaA was mixed with 1 or 10 mM of SpyTag003-sfGFP and mixed for 2 hours. Results were inconclusive—the E. coli used in the experiment also constitutively expresses mRuby2, which may have confounded the fluorescence signal of the sfGFP.
                <br></br><br></br>
                To confirm that the TEV protease is able to dissolve large aggregate formation and that the protease recognition site would not be hidden by dense networks, mixtures of E. coli expressing SpyTag and SpyCatcher were allowed to incubate for a longer period (1 hour, 45 minutes) before adding soluble TEV protease. The sample was then allowed to incubate for 45 more minutes before imaging. See our <a href = "http://localhost:5173/mcgill/results"> Results page</a> for more details.
                <br></br><br></br>
                Having realized that a high concentration of S. cerevisiae in the sample causes the yeast cells to excessively clump together, we visualized different dilutions of an overnight yeast culture to determine an optimal working concentration for microscopy.
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 19: September 8-14
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Membrane Protein Assays">
            <div id="heading2-subheading2-section">
              <p>
                <div>
                  To validate the activity of our inducible membrane-displayed protease, TEV-EhaA, we had worked on purifying the mNeonGreen-mRuby3 protein over the past few weeks. To validate the viability of this assay, we first incubated the protein (35 µg) with soluble TEV protease (0, 0.01, 0.1, 1 µL) in TEV buffer. After 3 hours at 30 °C, samples were denatured with laemmli buffer, boiled, and run in SDS-PAGE. See our <a href = "http://localhost:5173/mcgill/results"> Results page</a> for more details.
                </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 3 using DropdownSection */}
          <DropdownSection title="Microscopy">
            <div id="heading2-subheading2-section">
              <p>
                After consulting with Asia Vighi, we tried a new expression induction method for yeast. SC/glucose overnight cultures are used to inoculate a new SC/glucose culture the next day. After a few hours, cells are pelleted and resuspended in SC dropout media containing 1% galactose and 4% raffinose.
                <br></br><br></br>
                E. coli transformed with SpyCatcher-EhaA only (without mRuby2 expression) were mixed with 1 or 10 mM SpyTag003-sfGFP (see Week 18 → Microscopy for more details). This time, we were able to confirm the adhesion of SpyTag003-sfGFP to surface-displayed SpyCatcher, showing that this assay works under fluorescence microscopy.
                <br></br><br></br>
                Co-transformed E. coli containing tet-mRuby2-TEV-EhaA alongside SpyTag-EhaA or SpyCatcher-EhaA were induced, mixed, and visualized under confocal microscopy to confirm that adhesion is intact in these stocks of cells.
                <br></br><br></br>
                Adhesion between E. coli and S. cerevisiae was attempted again. S. cerevisiae was diluted according to the optimal ratio found previously and samples were allowed to mix for a longer period. Sadly, no aggregate formation could be seen. A new yeast culture was induced and allowed to grow for a longer time as it is possible that membrane- or cell wall-displayed proteins would take longer to express, fold, and localize to the cell surface.
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 20: September 15-21 
            </h2>
          </div>
          <div style={styles.separator}></div>

         {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span> 
                <div>   
                  <br></br>
                  After several unsuccessful microscopy sessions, we suspected that perhaps our pESC-W-SpyCatcher-649 transformation into CEN.PK2 was counterfeit. We investigated methods to validate yeast plasmids, such as yeast colony PCR, and also resumed yeast transformation work.
                  <br></br> <br></br>
                  An SC/glucose (-TRP) agar plate was streaked with yeast carrying pESC-W-SpyCatcher-649 from a glycerol stock. Colonies were picked and resuspended in sterile water, then boiled. Some supernatant was removed and used as the template DNA in a colony PCR reaction and amplified using GAL10 sequencing primers. No bands, aside from those also present in a “no cells” negative control, could be seen on the agarose gel. Another yeast DNA extraction method, as suggested by Morten Raadam (Ignea Lab) was also attempted: cells were picked and resuspended in lithium acetate (200 mM) and SDS (1%), then boiled before supernatant was removed and used in colony PCR. Again, no bands unique to the experimental samples could be found.
                  <br></br> <br></br> 
                </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>Aga2p-SpyTag / Aga2p-SpyCatcher</span>
                    <div>
                      <br></br>
                      In preparation of cloning new constructs using a different surface display system, glycerol stocks and streaked plates of S. cerevisiae EBY100, as well as EBY100 transformed with the pYD1 plasmid was obtained from Cestari Lab at McGill University Macdonald Campus.
                  </div>
                  </div>
              </p>
            </div>
          </DropdownSection>

        {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Membrane Protein Assays">
            <div id="heading2-subheading2-section">
              <p>
                <div>
                  Expression of TEV-EhaA was induced in E. coli with 100 ng/mL anhydrotetracycline (aTc) once cells had grown to an OD<sub>600</sub> of 0.5 and allowed to incubate for 1 hour. Cells were spun down and resuspended in TEV buffer to a new volume corresponding to a culture with an OD<sub>600</sub> of 0, 0.1, 0.5, or 1.0, TEV-EhaA was incubated with 35 µg of the mNeonGreen-mRuby3 protein overnight; the supernatant was collected and analyzed via SDS-PAGE. See our <a href = "http://localhost:5173/mcgill/results"> Results page</a> for more details.
                  <br></br><br></br>
                  To detect if SpyCatcher-649 is being expressed by our yeast at all, we extracted protein samples from induced samples in preparation for a Western blot. Following Morten’s suggestions and a mechanical lysis protocol, cells were washed in 1X tris-buffered saline (TBS), resuspended in lysis buffer (10 mM Tris-HCl pH 7.5, 1 mM PMSF), and sonicated in on-off cycles after the addition of soda lime glass beads. Too many glass beads were accidentally added and additional lysis buffer had to be added to the lysate. Lysed cells were taken as the “whole cell” lysate and spun down at high-speed; the supernatant was taken as the soluble fraction and the pellet was dissolved in 8M urea as the insoluble fraction.
                </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 3 using DropdownSection */}
          <DropdownSection title="Microscopy">
            <div id="heading2-subheading2-section">
              <p>
                After assessing TEV-EhaA activity with the mNeonGreen-mRuby3 cleavage assay, we tested its ability to cleave linker regions between cells bound together by SpyTag-EhaA and SpyCatcher-EhaA. Cells were induced with 0.1 mM IPTG and 100 ng/mL aTc at the same time and allowed to grow for 1 hour before mixing. No aggregation was observed under confocal microscopy, as compared to those formed by positive controls induced with IPTG only. See our <a href = "http://localhost:5173/mcgill/results"> Results page</a> for more details.
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 21: September 22-28
            </h2>
          </div>
          <div style={styles.separator}></div>

        {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span> 
                <div>   
                  <br></br>
                  We decided to attempt yeast miniprep protocols following inconclusive colony PCR results. After consultation with several people, we decided to first incubate the yeast cells in a zymolyase mixture to digest the cell wall and then to proceed with a standard miniprep protocol and buffers used for E. coli. Unfortunately, the final DNA yield was too low for further analysis.
                  <br></br> <br></br>
                  After consecutive failed yeast transformations with no colony growth at all, we reached out to Morten Raadam, an iGEM alumnus and graduate student in the Ignea Lab at McGill University, for help. He kindly agreed to perform the yeast transformation protocol alongside us and offered many key insights. He particularly emphasized the importance of the culture’s growth phase before starting the protocol and the purity of our DNA samples. These transformations grew very well!
                  <br></br> <br></br> 
                  Kate Willis-Ureña, a former iGEM Ambassador and graduate student in the Ignea Lab, also shared her experience with us on inoculating yeast liquid cultures from glycerol stock rather than from colonies grown on a plate.
                  <br></br> <br></br> 
                </div>
                  <div>
                    <span style={{fontWeight: 'bold'}}>Aga2p-SpyTag / Aga2p-SpyCatcher</span>
                    <div>
                      <br></br>
                      DH5ɑ transformed with pYD1 as well as a pYD1 miniprep were kindly given to us by Mira Loock, a graduate student in the Cestari Lab. gBlock insert DNA and primers ordered from IDT also arrived. With these materials, a full cloning cycle was completed this week. Different primer annealing temperatures were tested during the PCR amplification of Aga2p-SpyTag and Aga2p-SpyCatcher inserts—62 °C was found to yield higher DNA concentrations than the recommended 72 °C. EcoRI and BamHI enzymes were used to digest both the insert and the backbone, which were ligated in 3:1, 5:1, and 10:1 ratios. Ligation reactions and negative controls were transformed into competent DH5ɑ. Only transformants from the 72 °C annealing temperature samples were screened via colony PCR as the 62 °C condition plates grew at a similar level to the control plates. Select colonies that showed an upshifted insert-length band were then miniprepped and analyzed via diagnostic digest. In the end, four Aga2p-SpyCatcher and two Aga2p-SpyTag constructs were sent for whole-plasmid sequencing and were used in the transformation of EBY100 yeast.
                  </div>
                  </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Membrane Protein Assays">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                <div>
                  <br></br>Lysates from the previous week were run in an SDS-PAGE and used in a Western blot. The mouse anti-FLAG primary antibody from Sigma and anti-mouse IgG secondary antibody from Promega were used to detect if our fusion protein was expressed somewhere in the sample. See our <a href = "http://localhost:5173/mcgill/results"> Results page</a> for more details.
                  <br></br><br></br>
                  Protein extraction, using the same method as the last week, was performed again on an induced culture to re-run the Western blot with better controls next week.
                </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 3 using DropdownSection */}
          <DropdownSection title="Microscopy">
            <div id="heading2-subheading2-section">
              <p>
                TEV-EhaA was induced with 100 ng/mL of aTc 1 hour after IPTG-induced SpyTag and SpyCatcher samples were allowed to mix; samples were scrutinized for aggregate formation under a confocal microscope. See our <a href = "http://localhost:5173/mcgill/results"> Results page</a> for more details.
                <br></br><br></br>
                The ability to re-induce SpyTag-EhaA and SpyCatcher-EhaA and re-form aggregates was also tested: cells were first induced and incubated with 0.1 mM IPTG for 1 hour, mixed for 1 hour, induced and incubated with 100 ng/mL aTc for 1 hour, then finally washed, resuspended, and incubated in media containing 0.1 mM IPTG for 1 hour. See our <a href = "http://localhost:5173/mcgill/results"> Results page</a> for more details.
                <br></br><br></br>
                CEN.PK2 transformed with SpyCatcher-649 only (no eGFP) and induced in gal-raff media was incubated with the SpyTag003-sfGFP protein. Samples were washed and resuspended in gal-raff media before microscopy. Sadly, no fluorescence signal could be observed on the microscope.
                <br></br><br></br>
                Inter-species clicking between E. coli and S. cerevisiae was re-attempted with yeast induced in gal-raff media. Sadly, no aggregation could be observed.
              </p>
            </div>
          </DropdownSection>

          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Week 22: September 29-October 5
            </h2>
          </div>
          <div style={styles.separator}></div>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Cloning">
            <div id="subheading-1-section">
              <p>
                    <span style={{fontWeight: 'bold'}}>Aga2p-SpyTag / Aga2p-SpyCatcher</span>
                    <div>
                      <br></br>
                      Constructs from DH5ɑ were sent for sequencing and results returned a sequence complementarity of 100%! Successful plasmids were used in EBY100 transformations—transformants appeared on our plates after 2-3 days! Liquid cultures were grown and glycerol stocks were made of select colonies.
                  </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="Membrane Protein Assays">
            <div id="heading2-subheading2-section">
              <p>
                <span style={{fontWeight: 'bold'}}>SpyCatcher-649</span>
                <div>
                  <br></br>
                  Western blot was performed on samples prepared during the previous week. See our <a href = "http://localhost:5173/mcgill/results"> Results page</a> for more details.
                  <br></br><br></br>
                  To elucidate whether or not SpyCatcher-649 was actually expressed on the cell surface (and perhaps just unfunctional), samples of SpyCatcher-649 induced in yeast were incubated with soluble TEV protease for several hours. The supernatant was collected and the yeast were lysed mechanically; the supernatant, whole cell lysate, soluble fraction, and insoluble fraction were all analyzed via SDS-PAGE. See our <a href = "http://localhost:5173/mcgill/results"> Results page</a> for more details.
                  <br></br><br></br>
                </div>
                <span style={{fontWeight: 'bold'}}>TEV-EhaA</span> 
                <div>
                  <br></br>
                  To better characterize whether TEV-EhaA function or expression fades over time following the removal of aTc from the media, we incubated our inducible TEV protease with mNeonGreen-mRuby3 protein, which contains the TEV cleavage site. We induced TEV-EhaA with 100 ng/mL of aTc and let the culture grow for 2 hours before washing the cells in SC/raffinose (-W) media. mNeonGreen-mRuby3 was added to the samples in 1-hour increments; all samples were visualized via SDS-PAGE the next day. See our <a href = "http://localhost:5173/mcgill/results"> Results page</a> for more details.
                </div>
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 3 using DropdownSection */}
          <DropdownSection title="Microscopy">
            <div id="heading2-subheading2-section">
              <p>
                Upon more literature review on membrane protein expression in S. cerevisiae, we speculated that perhaps a “strong” induction with a higher percentage of galactose and a long incubation time may actually cause the cells to begin intaking the surface-displayed proteins into the endoplasmic reticulum. We tested a lighter induction method: cells were grown overnight in a 4% raffinose pre-culture and 1-3% galactose was added to culture aliquots at different time points during the following day before mixing with E. coli and/or SpyTag003-sfGFP. Sadly, no adhesion was observed.
                <br></br><br></br>  
                EBY100 expressing Aga2p-SpyTag and Aga2p-SpyCatcher were grown in a raffinose pre-culture overnight and induced with 3% galactose at different time points throughout the day. Samples were allowed to mix for 1 hour 30 minutes—SpyTag003-sfGFP mixes were additionally washed to remove unbound protein—before imaging under a confocal microscope. Formation of yeast-yeast aggregates was observed with reasonable confidence compared to negative controls containing uninduced yeast or yeast expressing only one protein of the binding pair. See our <a href = "http://localhost:5173/mcgill/results"> Results page</a> for more details.
                <br></br><br></br>    
                Following successful yeast-yeast adhesion, we attempted E. coli-S. cerevisiae clicking with the Aga2p constructs. Unfortunately, results were inconclusive as samples were mixed at cell densities too low to confidently assess aggregate formation. This experiment was repeated and E. coli and S. cerevisiae were mixed at higher concentrations and diluted at the time of microscopy to maximise cell collision probability. Various mixing conditions were tested: shaking at 250 rpm, pelleting at 3000 xg before resuspension and shaking at 250 rpm, and no agitation. The formation of bacteria-yeast aggregates was observed under confocal microscopy! See our <a href = "http://localhost:5173/mcgill/results"> Results page</a> for more details.
              </p>
            </div>
          </DropdownSection>

        </div>
        </div>
 
    </>
  );
}


/*
import { Inspirations, InspirationLink } from "../components/Inspirations";

export function Experiments() {
  const links: InspirationLink[] = [
    { year: 2024, teamName: "Heidelberg", pageName: "experiments" },
    { year: 2024, teamName: "Marburg", pageName: "experiments" },
    { year: 2024, teamName: "EPFL", pageName: "experiments" },
    { year: 2023, teamName: "Estonia-TUIT", pageName: "experiments" },
  ];

  return (
    <>
      <div className="row mt-4">
        <div className="col-lg-8">
          <h2>What Should this Page Contain?</h2>
          <hr />
          <p>
            Provide comprehensive, step-by-step protocols for all experiments
            conducted. Include a list of materials, reagents, and equipment
            used. Specify concentrations, volumes, incubation times,
            temperatures, and other critical parameters. Document any
            modifications or optimizations made to standard protocols.
          </p>
          <p>
            Explain the purpose of each experiment and its relevance to your
            project goals. Describe the experimental design, including controls
            and replicates. Provide a clear rationale for the chosen methods and
            approaches.
          </p>
          <p>
            Document any troubleshooting steps taken and optimizations made
            during the experimental process. Share any lessons learned that
            could benefit future teams.
          </p>
        </div>
        <Inspirations inspirationLinkList={links} />
      </div>
    </>
  );
}
*/