import { DescriptionBox } from "../components/DescriptionBox";
import { DropdownSection } from "../components/DropdownSection";
import { PageNavigation } from "../components/PageNavigation";

export function Contribution() {
  // Define the navigation structure
  const navigationHeadings = [
    {
      id: 'heading-section',
      title: 'SynBio Collective Workshops',
    },
    {
      id: 'heading2-section',
      title: 'OnTheVerge Conference',
    },
    {
      id: 'heading3-section',
      title: 'Synbiosis Art Gallery',
    },
    {
      id: 'heading4-section',
      title: 'miniGEM Canadian High School Competition',
    },
    {
      id: 'heading5-section',
      title: 'Inclusivity Survey',
    },
    {
      id: 'heading6-section',
      title: 'Two-Eyed Microbial Painting Workshops',
    },
    {
      id: 'heading7-section',
      title: 'Cohera: Part Collection',
    },
    {
      id: 'heading8-section',
      title: 'Cohera: CoheraTune',
    },
    {
      id: 'heading9-section',
      title: 'Cohera: DBTL Engineering Cycles',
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
      marginBottom: '20px'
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
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />

        {/* Main Content */}
        <div className="col-lg-9">
          {/* Initial Description Box */}
          <DescriptionBox>
            <p>
              One of iGEM’s greatest strengths as a global community lies in cultivating an ecosystem where groups and individuals passionate about synthetic biology build upon one another’s work. From expanding the parts registry with new BioBricks to developing practical resources and DBTLs, one team’s achievements - and its shortcomings - become stepping stones for the next project. Indeed, our own project, Cohera, could not have taken shape within the past year without the resources, insights, and accumulated experience passed down from previous years’ iGEM teams.
              <br></br><br></br>
              To give back to the community, we have made several contributions to the synthetic biology community on local, national, and global scales that will have a lasting impact beyond the competition. We hope that the insights we outline below will support future iGEM teams and inspire others to use our work as a foundation for their own innovations.
            </p>
          </DescriptionBox>

          {/* Heading Section */}
          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              SynBio Collective Workshops
            </h2>
          </div>
          <div style={styles.separator}></div>
          
          <p style={styles.paragraph}>
            With over 200 applicants for our 2025 team, it became clear that many undergraduate students were eager for hands-on research experience, but lacked opportunities to develop practical laboratory skills outside the classroom. To address this need, we launched the SynBio Collective workshop series: a five-week program held in our lab space that guided participants through the complete cloning workflow, thereby lowering the barrier to entry into bioengineering research. 
            <br></br><br></br>
            To ensure lasting impact,  we have made our comprehensive workshop protocols publicly available. These resources can be adopted by other iGEM teams and educational organizations to host similar training workshops or to onboard new members into their own projects. <b>Add more details about what each day of the workshop entails once given access.</b>
          </p>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Subheading">
            <div id="subheading-1-section">
              <p>
                Content for the first subheading goes here. This demonstrates
                the dropdown structure that matches the layout shown
                in the image.
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 Section */}
          <div id="heading2-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              OnTheVerge Conference
            </h2>
          </div>
          <div style={styles.separator}></div>

          <p>
              In August 30-31st, 2025, we hosted the fourth edition of OnTheVerge, McGill iGEM’s annual biotechnology conference. The event brought together experts from academia, professionals from industry, and passionate students to exchange knowledge and explore the expanding role of synthetic biology in society. This year’s theme, <i>Building a Sustainable Future with Synthetic Biology</i>, framed deeply enriching discussions around how the field can drive transformative solutions for global challenges. 
              <br></br><br></br>
              Over the course of two days, 107 participants passionate about emerging biotechnology congregated at District 3 Innovation Hub to spark meaningful conversations and forge new connections. Each day, the program featured dynamic panels spanning both technical themes - such as biomanufacturing and therapeutics - and broader societal issues, including bioethics and entrepreneurship. Keynote speeches highlighted the future of synthetic biology, while workshops, networking events, and an industry showcase created space for more interactive engagement with the biotech community.
              <br></br><br></br>
              Some of our notable speakers include Andrew Hessel, one of the first iGEM ambassadors, Nathan Hillson, Head of Synthetic Biology research and Biodesign at the Lawrence Berkeley National Laboratory, and Kevin Esvelt of the MIT Media Laboratory!
              <br></br><br></br>
              We also connected with local iGEM teams from uToronto, uGuelph, uOttawa and Concordia University in attendance. Reigniting community between Canadian iGEM representation and giving them a platform to speak with industry supporters such as venture capitalists from Front Row Ventures, Boxone Ventures, and Seido Capital.  The CEO of Hyasynth Bio, from Queens iGEM 2012, Kevin Chen, was also on one of our panels and the founder of Ourobio from the 2019 University of Virginia iGEM.
              <br></br><br></br>
              When speaking with a member of another team the night after another event, there was expressed interest in creating their own conference in their respective city. To help them and other iGEM teams that may want to hold a similar event, we are sharing key resources we used to start our own, in hopes that others can hold similar events in the coming years to strengthen synthetic biology’s presence in Canada.
          </p>

          {/* Heading 3 Section */}
          <div id="heading3-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Synbiosis Art Gallery
            </h2>
          </div>
          <div style={styles.separator}></div>

          <p>
            During discussions with young students through our educational initiatives and with various stakeholders through our project development, we often noticed the treatment of synthetic biology, and scientific knowledge as a whole, as esoteric field that laypeople could not contribute to nor inquire deeper into. Thus, we hosted Synbiosis, a synthetic biology-themed art exhibition, to break down barriers placed between the disciplines of art and science and to stimulate curiosity about biology research. Our art exhibition displayed microscopy images from researchers studying all sorts of biological systems, from nematodes to neural ion channels to corneal macrophages, showing the beauty in microbiology and sharing information about active areas of study. However, we also made the effort to encourage artists without scientific backgrounds to explore synthetic biology through their art, resulting in abstract interpretations of red blood cells infected with Lyme disease or bioluminescence. At the end of the exhibition, we prompted attendees to reflect upon the intersection of arts and sciences and share their thoughts on the wall next to the exhibition exit. We hope Synbiosis served to inspire greater participation and curiosity about synthetic biology and scientific discussion for non-specialists through amazing microscopy images, paintings, pottery, origami, and film. 
            <br></br><br></br>
            For other iGEM teams who may want to host similar art exhibition events, we have included descriptions and materials that we have used to organize and host this event. 
            <br></br><br></br>
            Our initial call for artists occurred on our social media platforms (Instagram, LinkedIn, X) in May 2025, where we encouraged participation by announcing that certain pieces could be printed as custom stickers. We also reached out privately to researchers, individual artists, and art societies in Montreal, such as XXXXXX, to amplify our call for artists and include a wider variety of backgrounds. Throughout May and June, we searched for an affordable venue that was spacious enough for the scale we envisioned for our exhibition, and confirmed our venue mid-June. Once the venue and exhibition dates in late July 2025 were confirmed, we extended personal invitations to the Exhibition Opening Night to our team’s collaborators, art societies, and academics, and put up posters in Montreal university centers and public spaces. 
            <br></br><br></br>
            The final selection of pieces occurred in early July, two weeks before the Opening Night. In the following week, we coordinated with artists to collect the pieces to be displayed and created the exhibition catalogue. The catalogue was created with the intention of allowing attendees to navigate through the exhibition, learn more about the artist’s inspiration, and view the wide variety of art mediums and topics of discussion across the selection of pieces.
            <br></br><br></br>
            For more information about the conversations about the intersection between art and science, please visit our Inclusivity page.
          </p>

          {/* Heading 4 Section */}
          <div id="heading4-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              miniGEM Canadian High School Competition
            </h2>
          </div>
          <div style={styles.separator}></div>

          <p>
            In past years, we have observed how students coming from schools in lower-income or more rural districts face steeper learning curves when participating in McGill iGEM. We were inspired to organize the first ever Canadian synthetic biology competition for secondary school students, miniGEM, in order to provide an accessible introduction to synthetic biology for young students across Canada. Though this was only the first iteration of miniGEM in Canada, over 150 students from nine Canadian provinces and one Canadian territory participated in workshops, project design, and guided work-sessions throughout the week-long competition. 
            <br></br><br></br>
            We prepared a wide variety of resources aimed at students, teachers, and judges that future iGEM teams may find useful for organizing similar secondary school competitions. 
            <br></br><br></br>
            For students, we prepared an introductory Day 1 Workshop video to communicate synthetic biology principles, DBTL cycles, and the iGEM competition aimed at students who have only completed 10th grade biology classes. We also prepared several documents to guide the development of student projects, including a SynBio Dictionary and Toolkit, a Paper Reading Guide, a Science Communication Guide, and Sample Projects drafted from our own ideation process. To complement the written resources we created, we also hosted two live panels: an Intro to Entrepreneurship panel featuring Andrei Bogza from Front Row Ventures, and an Intro to Judges panel featuring iGEM judges Dr. Asia Vighi and Dr. Jeff Bouffard. 
            <br></br><br></br>
            For teachers, we prepared a Teacher’s Guide outlining how each day of class should be facilitated and connections of synthetic biology to each provincial curriculum. The SynBio Dictionary and Toolkit were also used by teachers to assist students, but teachers also received an extra Symposium Guide, which details the steps needed to run a Symposium within their school to share their research projects. 
            <br></br><br></br>
            For judges, we prepared a detailed rubric for standardized judging of general performance, Entrepreneurship, and Sustainability.
            <br></br><br></br>
            For more details on how miniGEM was run and our impact on Canada’s young synthetic biology community, please visit our Education page.
          </p>

          {/* Heading 5 Section */}
          <div id="heading5-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Inclusivity Survey
            </h2>
          </div>
          <div style={styles.separator}></div>

          <p>
            From talking with other iGEM teams from around the world from China to Mexico, we aimed to investigate the factors that contributed to the success of iGEM teams. Through our survey diving into the structure of the competition itself, we identified several gaps in understanding why some teams are less likely to achieve awards, nominations, and other recognitions. 
            <br></br><br></br>
            To narrow the scope of our investigation, we chose to tackle the question: <i>How do Financial and Language barriers impact the performance of iGEM teams?</i> We devised an anonymous survey asking members and alumni of iGEM teams from around the globe about their experiences with iGEM.
            <br></br><br></br>
            With consent forms and survey versions written in English, French, Spanish, and Mandarin, we were able to reach 12 countries and hear insights from over 40+ teams. around the globe.
            <br></br><br></br>
            To promote inclusivity within iGEM and as a scientific community on a larger scale, we have created a handbook for future teams to run their own surveys in an ethical, socially responsible, and inclusive manner.
            <br></br><br></br>
            For more information, please visit our Inclusivity page.
            <br></br><br></br>
          </p>

          {/* Heading 6 Section */}
          <div id="heading6-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Two-Eyed Microbial Painting Workshops
            </h2>
          </div>
          <div style={styles.separator}></div>

          <p>
            Bringing together indigenous history and two-eyed seeing principles with synthetic biology: Two-Eyed Microbial Painting Workshops.
            <br></br><br></br>
            Two-Eyed Microbial Painting workshops will consist of two distinct learning components: In partnership or collaboration with local artists, students will first learn about Indigenous art in their communities, then, with the aid of members of McGill iGEM, learn about synthetic biology techniques, focusing on bacteria, DNA, plasmids, fluorescent proteins, and cloning/transformation workflows. Students will have the opportunity to apply what they’ve learned by creating their own microbial artwork.
            <br></br><br></br>
            In collaboration with McGill’s Office of Indigenous Initiatives and iGEM’s SynBio 101 initiative, we are bringing microbial workshops to schools in First Nations communities within Canada.
            <br></br><br></br>
            We have attached key resources that allowed us to get started on this initiative below in hopes that future iGEM teams or other groups can perform similar workshops in their own communities, bridging the gap between indigenous cultures and scientific education in an accessible, fun manner for students everywhere.
            <br></br><br></br>
            For more information, please visit our Education page.
          </p>

          {/* Heading 7 Section */}
          <div id="heading6-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Cohera: Part Collection
            </h2>
          </div>
          <div style={styles.separator}></div>

          <p>
            At the core of Cohera are the parts we have designed for facilitating inter-organismal adhesion, cleaving inter-organismal bonds, and validating and characterizing the activity of each part. For the formation of inter-organismal bonds, we designed the sequences and characterized via microscopy assays the composite parts of SpyTag-EhaA (XXX), SpyCatcher-EhaA (XXX), SpyCatcher-649, Aga2-SpyCatcher, and Aga2-SpyTag. We also designed the sequence for the composite part of SpyTag-649. For the cleavage of inter-organismal bonds, we designed the sequences for TEV-EhaA and TEV-649, and performed experiments on the activity of TEV-EhaA under different induction and growth conditions using Coomassie and micrscopy assays. Finally, for the parts used in intermediate validation assay, we designed the sequence of GFP-RFP containing a TEV recognition site in the linker sequence and of SpyTag-GFP. We determined the optimal temperature of growth and concentration of induction with IPTG for both GFP-RFP and SpyTag-GFP and produced experimental results supporting the ability for TEV protease to cleave GFP-RFP and for SpyTag-GFP to bond with SpyCatcher
            <br></br><br></br>
            For more about our part collection, visit our Part Collection page.
          </p>

          {/* Heading 7 Section */}
          <div id="heading6-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Cohera: CoheraTune 
            </h2>
          </div>
          <div style={styles.separator}></div>

          <p>
            The CoheraTune model was developed by our dry lab for modifying the amino acid sequence of SpyCatcher and SpyTag and simulating the modified protein structure and function. The resources we created for CoheraTune are accessible for future iGEM teams and researchers to adapt for their own projects. 
            <br></br><br></br>
            Most unique to CoheraTune, we customized force field files and PDB files to model aspartic acid and lysine participating in an isopeptide bond between their residues in molecular dynamics simulations. These modified force field files and scripts for modifying PDB files are available for other iGEM teams to adapt for their own force field-based simulations.
            <br></br><br></br>
            We also curated unique datasets for the purposes of fine-tuning our ESM-2 model that are available for other iGEM teams to optimize their own models. We curated three different datasets of protein sequences—the dataset we used for fine-tuning our model contained 100k sequences most similar to SpyCatcher and SpyTag, but we also created a dataset of approximately 4k sequences of proteins in the class of fibronectin-binding protein B, which is a class of adhesins crucial for microbial adhesion to extracellular matrix proteins and plasma proteins. 
            <br></br><br></br>
            For further information on our model design, please visit our Model page.
          </p>

          <div id="heading7-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Cohera: DBTL Engineering Cycles
            </h2>
          </div>
          <div style={styles.separator}></div>

          <p>
            Throughout our design process for Cohera and CoheraTune, we’ve provided extensive documentation of our troubleshooting processes through our DBTL engineering cycles, which is suitable for other iGEM teams to reference for addressing similar issues in their own projects. We have provided details about working with fundamental protocols such as cloning and protein purification which are generally applicable to many iGEM projects, but we have also written our process working with coculturing and using confocal microscopy to image inter-species aggregation and bond cleavage. Our dry lab has also documented the design evolution of each component of the CoheraTune pipeline, including the fine-tuning of ESM-2, curation of custom datasets, optimization of mutated sequences using Bayesian optimization, and modeling of proteins in GROMACS, which may be useful for other protein redesign projects or molecular dynamics modeling. 
            <br></br><br></br>
            For further detail into our DTBL cycles, please visit our Engineering page and Model page for wet lab and dry lab, respectively.
          </p>
        </div>
      </div>
    </>
  );
}
