import { DescriptionBox } from "../components/DescriptionBox";
import { DropdownSection } from "../components/DropdownSection";
import { PageNavigation } from "../components/PageNavigation";
import { SectionHeader } from "../components/SectionHeader";
import { ImpactScrollImages } from "../components/ImpactScrollImages";

export function LGBTQIA() {
  // Get current path to determine active button
  const currentPath = window.location.pathname;
  
  // Button configuration with active states
  const getButtonStyle = (buttonPath: string, defaultColor: string) => {
    const isActive = currentPath.includes(buttonPath);
    return {
      background: isActive ? defaultColor : '#D3D3D3',
      color: isActive ? '#374D82' : '#666666',
      fontWeight: 700,
      fontFamily: 'Onest, sans-serif',
      fontSize: 24,
      border: 'none',
      borderRadius: 20,
      padding: '24px 60px',
      cursor: 'pointer',
      boxShadow: '0 2px 8px 0 rgba(0,0,0,0.04)',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      minWidth: 250,
    };
  };

  // Define the navigation structure
  const navigationHeadings = [

    {
      id: "Empowering Diverse Voices in STEM - a STEMcast Special",
      title: "Empowering Diverse Voices in STEM - a STEMcast Special",
      subHeadings: [
        { id: 'We asked each of our guests the following questions:', title: 'We asked each of our guests the following questions:' },
      ],
    },
        {
      id: "QueerCase - Intersections of Queer Healthcare and SynBio",
      title: "QueerCase - Intersections of Queer Healthcare and SynBio",
      subHeadings: [
        { id: 'Introduction to Queer Healthcare', title: 'Introduction to Queer Healthcare' },
        { id: 'HIV: Challenges and Innovations', title: 'HIV: Challenges and Innovations' },
        { id: 'Transgender Healthcare', title: 'Transgender Healthcare' },
        { id: 'Synthetic Biology as a Tool', title: 'Synthetic Biology as a Tool' },
      ],
    },
            {
      id: "McGill iGEM x OnlineKyne Collab",
      title: "McGill iGEM x OnlineKyne Collab",
      subHeadings: [
        { id: 'OnlineKyne STEMcast Questions', title: 'OnlineKyne STEMcast Questions' },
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
       color: '#31373F',
      fontFamily: 'Onest, sans-serif',
      fontSize: '1.75rem',
      fontStyle: 'normal',
      fontWeight: 400,
      lineHeight: 'normal'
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
      {/* under header flag */}
      <div
        style={{
          marginBottom: "3rem",
          position: "relative",
          width: "100vw",
          marginLeft: "calc(-50vw + 50%)",
        }}
      >
        <div
          id="empowering-section"
          style={{
            background: "#FFD180",
            borderRadius: "0px 15px 15px 0px",
            padding: "20px 60px 20px 93px",
            display: "inline-block",
            marginBottom: "20px",
            width: "70rem",
          }}
        >
          <h2
            style={{
              ...styles.heading,
              color: "#374D82",
              fontSize: "2rem",
              marginLeft: "2rem",
            }}
          >
            Empowering queer voices in STEM
          </h2>
        </div>
      </div>

      <DescriptionBox>
        According to a recent study in Scientific Advances, 2SLGBTQIA+ professionals
        working in STEM fields are 30% more likely to experience workplace
        harassment compared to their peers. Equally, they are significantly less
        likely to access the same career opportunities as non-2SLBGTQIA+
        professionals¹. 
        <br/>
        <br/>With statistics like this, it’s evident why queer
        people are often reluctant—or unable—to pursue careers in STEM.  <br/>
        
        <br/>This
        underrepresentation of queer researchers and scientists creates a
        vicious cycle: one where the scientific community consistently fails the
        queer population. Notably, the erasure of gender and sex diversity in
        research has led to consistent scientific disparities, namely in the
        healthcare sector^2. 
        <br/>
      </DescriptionBox>

      {/* Goals Section */}
      <div id="goals-section" style={styles.headingContainer}>
        <h2
          style={{
            ...styles.heading,
            fontSize: "2rem",
            marginBottom: "4rem",
          }}
        >
          This is why at McGill iGEM, we set two critical goals:
        </h2>
      </div>

      {/* Goal 1 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "30px",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginTop: "5px",
          }}
        >
          <img
            src="https://static.igem.wiki/teams/5556/inclusivity/microscope.webp"
            alt="microscope"
            style={{ width: "8rem", height: "8rem" }}
          />
        </div>
        <div style={{ alignItems: "center", display: "flex" }}>
          <h3
            style={{
              color: "#31373F",
              fontFamily: "Open Sans",
              fontSize: "1.5rem",
              fontStyle: "normal",

              lineHeight: "normal",
            }}
          >
            To foster spaces within STEM where 2SLGBTQIA+ individuals are welcome
            and empowered.
          </h3>
        </div>
      </div>

      {/* Goal 2 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "30px",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginTop: "5px",
          }}
        >
          <img
            src="https://static.igem.wiki/teams/5556/inclusivity/globe.webp"
            alt="globe"
            style={{ width: "8rem", height: "8rem" }}
          />
        </div>
        <div>
          <h3
            style={{
              color: "#31373F",
              fontFamily: "Open Sans",
              fontSize: "1.5rem",
              fontStyle: "normal",
            }}
          >
            To encourage the scientific community to reflect on and address
            research gaps in queer healthcare and well-being
          </h3>
        </div> 
      </div>
       <p style={styles.paragraph}>
            Operating in Canada, we also recognize the privilege we have to advocate for and address queer inclusion in STEM. Worldwide, discrimination against queer people across all professions remains constant— thanks to iGEM, we have been given a platform to raise awareness for this fact and share our perspectives in advancing inclusivity.
            <br/>
            <br/> We further recognize that within the iGEM community, many students do not even have the legal right to express their queer identity. We hope that the initiatives and resources we present below can serve as a building block for queer inclusion for all. 

          </p>
      
      <DropdownSection title="Citations"> <p>
        1. E. A. Cech, T. J. Waidzunas ,Systemic inequalities for LGBTQ professionals in STEM.Sci. Adv.7,eabe0933(2021).DOI:10.1126/sciadv.abe0933
        <br/>
        2. E. Wong et al., "Advancing LGBTQ+ inclusion in STEM education and AI research," Patterns, vol. 5, no. 6, p. 101010, 2024/06/14/ 2024, doi: https://doi.org/10.1016/j.patter.2024.101010
        
        </p> </DropdownSection>
        
        <SectionHeader title="Our Initiatives" color="#121212" />
          
      
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />

        {/* Main Content */}
        <div className="col-lg-9">
              <p style={styles.paragraph}>
           When discussing how to improve queer access to STEM, our team decided to take an integrated approach. We realized that our own experiences couldn’t speak for everyone, especially given that no one queer person’s experience is the same. That’s why we started by interviewing and documenting queer voices in STEM on our podcast, STEMcast. From there, we organized a case competition exploring the intersections of synthetic biology and queer healthcare to promote interest in synthetic biology and highlight how it can be used as a tool for positive societal impact. To further expand access to STEM, we collaborated with influencer OnlineKyne to bring synthetic biology to their 400k + platform, recording a podcast episode highlighting access to education in STEM, queerness in STEM, and an introduction to synthetic biology. 

          </p>
          
        {/* Heading Section */}
          <div id="Empowering Diverse Voices in STEM - a STEMcast Special" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Empowering Diverse Voices in STEM - a STEMcast Special
            </h2>
          </div>
          <div style={styles.separator}></div>
          
          <p style={styles.paragraph}>
            Our iGEM podcast, STEMcast, has traditionally explored technical innovations in synthetic biology and beyond. With over 35 episodes and 200 + listeners, we decided to use this platform to highlight and empower diverse voices in STEM from a variety of backgrounds. We interviewed three professionals doing impressive technical and social/ advocacy work across academia and industry, and asked them about their experiences with Diversity, Equity and Inclusion (DEI) in a panel-style format. Our podcast guests included:
            <br></br>
            <br/>
            </p>
          <img src="https://static.igem.wiki/teams/5556/inclusivity/2slgbtqia/stem-cast-photo.webp" alt="queercase photo of winners"style={{ width: "60rem" }}></img>
            <p style={styles.paragraph}>
            <br/>
            <ul><li> <span style={{ color: "#374D82", fontWeight: "bold" }}>Aflah Hanafiah</span> — a graduate student researching epigenetics, and a prominent advocate working to uplift LGBTQIA+ voices in academia.  </li> </ul>
            <ul><li> <span style={{ color: "#374D82", fontWeight: "bold" }}>Mel Rees</span> — an oil and gas systems operator with expertise in the energy sector, who also shares a passion for advocacy and promoting inclusivity in STEM. </li></ul>
            <ul><li> <span style={{ color: "#374D82", fontWeight: "bold" }}>Anmol Nagpal</span> — CEO and co-founder of a start-up specializing in therapeutics for genetic neurological disorders, and a passionate advisor in the biotech start-up sphere. </li></ul>
           
            <br/>
            {/* Subheading using DropdownSection */}
          <DropdownSection title="We asked each of our guests the following questions:">
            <div id="We asked each of our guests the following questions:">
              <p>
                <ol>
              <li>What was your journey into STEM, and how did you end up in your field of study?</li>
              <li>Do you feel you are able to bring your authentic self to work? What is some advice you would offer young professionals on that front?</li>
              <li>What are some current DEI challenges you’ve encountered or observed in STEM spaces that need addressing, especially given that DEI has become such a charged word?</li>
              <li>From your perspective, what further work can and needs to be done to not only include but also empower diverse voices in STEM?</li>
            </ol>
              </p>
            </div>
          </DropdownSection>
            We further personalized these questions to our speakers and engaged in meaningful back-and-forth dialogue about their answers. Our goal was to highlight how engagement in STEM is coloured by multiple social factors and that no one person’s experience is the same. We touched on barriers across academic and scientific research, within large, established companies and, contrastingly, within the company start-up world, emphasizing the need for DEI in these spaces. We further asked our speakers how these issues can be addressed and what the future of DEI could look like in North America if we continue to advocate and uplift marginalized voices. 
            <br/>
            <br/>
            All this being said, we want to emphasize that conversations like these can be challenging to conduct, especially for individuals who have faced discrimination in their workplaces. We kept our questions broad to allow our guests to share as little or as much as they felt comfortable, and throughout the discussion, brought up our own experiences to create a fluid, open conversation. 
            <br/>
            <br/>
            After each conversation, we felt inspired seeing queer and gender-diverse professionals thriving in their workplaces, especially as many individuals on our team identify as queer. Ultimately, this podcast episode gave us hope for the future of DEI, and we hope that our listeners and other iGEM members feel empowered to engage in DEI practices and initiatives in the same way.        
          </p>
                  {/* Heading Section */}
          <div id="QueerCase - Intersections of Queer Healthcare and SynBio" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              QueerCase - Intersections of Queer Healthcare and SynBio
            </h2>
          </div>
          <div style={styles.separator}></div>

          <img src="https://static.igem.wiki/teams/5556/inclusivity/queercase/queercase-1.webp" alt="queercase photo of winners"style={{ width: "60rem" }}></img>
          
          <p style={styles.paragraph}>
            Across the medical system, 2SLGBTQIA+ individuals face consistent access barriers to queer-inclusive healthcare. From hormone therapy to gender-affirming care to sexual health resources, queer healthcare gaps are rooted in systemic neglect, lack of education and, notably, underrepresentation in the medical research field. Most often, healthcare-related research considers only the cisgender, heterosexual experience, ignoring health struggles faced by queer and gender-diverse folk. Thus, there exists a need for queer-focused research in this area. 
            <br/>
            <br/>
            Synthetic biology has recently emerged at the forefront of the medical field. With genetic engineering, new and improved solutions are consistently being developed for a wide variety of health issues. 
            <br/>
            <br/>
            So why not queer healthcare? This was a question our team asked ourselves: we wanted to explore further how synthetic biology could be used as a tool to improve accessibility and quality of queer and trans healthcare. What’s more, we wanted to invite others to reflect on these intersections as well and expand access to synthetic biology in this unique context. The rest fell into place, and the case competition became a reality. 
            <br/>
            <br/>
            Over one weekend, we invited speakers from across Montreal, including researchers, doctors, patients, and student advocates in queer and trans healthcare. More specifically, we ran four workshops: 
            <br/>
            <br/>
            <DropdownSection title="Introduction to Queer Healthcare">
            <div id="Introduction to Queer Healthcare">
              <p>
            In this workshop, researchers from the McGill CESAR Lab and the McGill Trans Patient Union (TPU) introduced the current disparities in queer healthcare, from increased risks of mental and physical health outcomes in queer and trans patients to challenges with HRT and gender-affirming surgery.              
              </p>
            </div>
          </DropdownSection>
          <DropdownSection title="HIV: Challenges and Innovations">
            <div id="HIV: Challenges and Innovations">
              <p>
            Dr. Bertrand Lebouche spoke on his research on HIV in queer communities, covering the science of HIV treatment and prevention, ongoing barriers, as well as the recent use of AI in these treatments. 
              </p>
            </div>
          </DropdownSection>
          <DropdownSection title="Transgender Healthcare">
            <div id="Transgender Healthcare">
              <p>
            Dr. Michelle Bonapace explored medical and systemic challenges in trans healthcare, including the limitations of current anti-androgens, high costs in puberty blockers and risks associated with gender affirming surgery. Patient perspectives from the TPU were woven into the Q&A for a holistic view of how under-researched healthcare areas directly impact lived experiences.  
              </p>
            </div>
          </DropdownSection>
          <DropdownSection title="Synthetic Biology as a Tool">
            <div id="Synthetic Biology as a Tool">
              <p>
            Finally, our McGill iGEM members gave a workshop to introduce participants to using synthetic biology as a tool for societal change. We touched on the basics of synthetic biology, and how it can be used to increase access to innovative and equitable diagnostics, therapeutics and healthcare solutions within the queer community. 
              </p>
            </div>
          </DropdownSection>
            Then, we invited participants to come up with their own unique solutions! Some of the highlights of the competition are outlined below: 
                    
          </p>
          
           <p></p> 
            <div>
              <ImpactScrollImages
                images={[
                  "https://static.igem.wiki/teams/5556/inclusivity/queercase/presentation-qc-1.webp",
                  "https://static.igem.wiki/teams/5556/inclusivity/queercase/presentation-qc-2.webp",
                  "https://static.igem.wiki/teams/5556/inclusivity/queercase/presentation-qc-3.webp",
                  "/mcgill/desc-impact-4.png",
                ]}
              />
            </div>          
            
          <p style={styles.paragraph}> 
          <br/>
          <br/>
          After the case competition, we reached out to participants and speakers for feedback and their thoughts on the event. Their responses were overwhelmingly positive! 100% percent of participants said the overall event was an excellent experience. 
          <br/>
          <br/>
          <span style={{ color: "#374D82", fontWeight: "bold" }}>Quotes:</span>
          <br/>
          <br/>
          <span style={{ color: "#F29807",}}>“The cases themselves were carefully designed and had clear impacts on the challenges facing queer healthcare and beyond.”</span>
          <br/>
          <br/>
          <span style={{ color: "#F29807",}}>“Loved the variety of researcher/doctor/student speakers”</span>
          <br/>
          <br/>
          <span style={{ color: "#F29807",}}>“All of the competition prompts were so interesting I wish I could have done all of them!”</span>
          <br/>
          <br/>
          We hope that other teams will be inspired to run similar events in their communities to extend the positive impact we believe synthetic biology can have on queer and trans livelihoods.
          </p>

                  {/* Heading Section */}
          <div id="McGill iGEM x OnlineKyne Collab" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              McGill iGEM x OnlineKyne Collab
            </h2>
          </div>
          <div style={styles.separator}></div>
          <img src="https://static.igem.wiki/teams/5556/inclusivity/2slgbtqia/onlinekyne-zoom.webp" alt="queercase photo of winners"style={{ width: "30rem" }}></img>
          <img src="https://static.igem.wiki/teams/5556/inclusivity/2slgbtqia/onlinekyne-igem.webp" alt="queercase photo of winners"style={{ width: "30rem" }}></img>
          <p style={styles.paragraph}>
            <br/>
          Kyne Santos, known familiarly on TikTok and Instagram as OnlineKyne, is a renowned math 
          communicator and drag queen. With short content math explanation videos, she explores 
          the mathematical world at all educational levels, all while dressed in drag! Many members 
          of our team consistently engaged with OnlineKyne’s content, so we reached out and organized a STEMcast 
          episode. Our goal was to discuss the importance of communication in STEM and how drag, as an art form, 
          can expand access to STEM engagement. We also talked about what iGEM is and introduced the basics of synthetic biology, with the hope of sparking curiosity in synbio amongst OnlineKyne’s followers. We promoted our podcast collaboration via OnlineKyne’s social media platform, with 390K+ followers, effectively reaching a broad queer population with our content. 
          <br/>
          <br/>
          <DropdownSection title="OnlineKyne STEMcast Questions">
            <div id="OnlineKyne STEMcast Questions">
              <p>
                <ol>
              <li>Introduce yourself! Where you’re from, your education, your hobbies and any fun facts you’d like to share.</li>
              <li>Can you tell us about your journey into both STEM and drag, and any pivotal moments that led you to where you are today?</li>
              <li>How can queer and professional identities intersect? Do you have any advice for young professionals on remaining authentic in their workplace and throughout their careers?</li>
              <li>Your work as a math communicator highlights the importance of STEM education and literacy for all. How can we ensure that groups that face access barriers to STEM education are reached?</li>
              <li>How does your approach of teaching math in drag help reach a broader audience? How can art and drag be used to further understanding of complex educational content?</li>
              <li>How does your drag inspire your understanding of the mathematical world? How does your background in math inspire your drag? What unites both these passions?</li>
              <li>Today, we’re facing a crisis of misinformation, a decline in scientific literacy, and general mistrust of scientific knowledge. As a social media influencer and content creator, how do you use your platform to engage the public in science and help combat that crisis?</li>
              <li>What are your goals for the future and next steps in your career?</li>
            </ol>
              </p>
            </div>
          </DropdownSection>
          <img src="https://static.igem.wiki/teams/5556/inclusivity/2slgbtqia/img-0855-min.webp" alt="queercase photo of winners"style={{ width: "30rem" }}></img>
          <img src="https://static.igem.wiki/teams/5556/inclusivity/2slgbtqia/img-0856-min.webp" alt="queercase photo of winners"style={{ width: "30rem" }}></img>
          <p style={styles.paragraph}></p>
            In the future, we hope to further collaborate with OnlineKyne in an educational video series, bringing the basics of synthetic biology to their platform. In this way, we aim to expand access to synthetic biology and promote engagement with STEM, specifically within the queer community, and to those who might face participation barriers.  
                    
          </p>

        </div>
        
      </div>
      
       <div style={{
          display: 'flex',
          gap: 36,
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}>
          <button 
            onClick={() => window.location.href = '/mcgill/inclusivity-lgbtqia'}
            style={getButtonStyle('/mcgill/inclusivity-lgbtqia', '#FFD180')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 4px 12px 0 rgba(0,0,0,0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 2px 8px 0 rgba(0,0,0,0.04)';
            }}
          >2SLGBTQIA+</button>
          <button 
            onClick={() => window.location.href = '/mcgill/inclusivity-artsci'}
            style={getButtonStyle('/mcgill/inclusivity-artsci', '#FFB6C1')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 4px 12px 0 rgba(0,0,0,0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 2px 8px 0 rgba(0,0,0,0.04)';
            }}
          >ART & SCIENCE</button>
          <button 
            onClick={() => window.location.href = '/mcgill/inclusivity-internal'}
            style={getButtonStyle('/mcgill/inclusivity-internal', '#B3D1FF')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 4px 12px 0 rgba(0,0,0,0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 2px 8px 0 rgba(0,0,0,0.04)';
            }}
          >iGEM INTERNAL</button>
        </div>
    </>
  );
}
