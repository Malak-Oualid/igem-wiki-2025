
import { DescriptionBox } from "../components/DescriptionBox";
import { DropdownSection } from "../components/DropdownSection";
import { PageNavigation } from "../components/PageNavigation";
import { SectionHeader } from "../components/SectionHeader";
import { ImpactScrollImages } from "../components/ImpactScrollImages";

export function Artsci() {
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
      id: "Synbiosis– An Art Gallery",
      title: "Synbiosis– An Art Gallery",
      subHeadings: [
      ],
    },
    {
      id: "Barriers to participating in both art and science",
      title: "Barriers to participating in both art and science",
      subHeadings: [
         { id: 'What drew you away from pursuing an art career?', title: 'What drew you away from pursuing an art career?' },
        { id: 'Do you feel you have experienced barriers in pursuing your passion for both art and science?', title: 'Do you feel you have experienced barriers in pursuing your passion for both art and science?' }
      ],
    },
    {
      id: "Microbial Art Workshops",
      title: "Microbial Art Workshops",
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
            background: "#FAA4B5",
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
            Bridging the art-science gap
          </h2>
        </div>
      </div>

      <DescriptionBox>
      Left brain vs right brain, art vs science—society perpetuates the idea that art and science are mutually exclusive. But as far back as history goes, art and science have been one and the same. Think of Charles Darwin’s journals, illustrating the principle of natural selection through drawings of the Galapagos finches, or Leonardo da Vinci, renowned for the Mona Lisa, but also his elaborate engineering designs in transport, architecture, and more.
      <br/>
      <br/>
      Only recently has a line been drawn between the two, often exacerbated by the need for job security and financial sustainability. But science benefits from art—and art from science. A study done in the Journal of Psychology of Science and Technology reports that Nobel Prize winners in scientific fields were far more likely to engage in the arts than members of other scientific associations or even the general U.S. public [1]. Thus, innovation stems from creative thinking and engagement. 
      <br/>
      <br/>
      Synthetic biology illustrates this idea perfectly. Nature presents us with systems and parts, and we find unique ways to combine them— our scientific progress is limited only by creativity. 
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
          At McGill iGEM, we wanted to challenge the art–science divide:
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
            src="https://static.igem.wiki/teams/5556/inclusivity/artscience/art-palet-better.webp"
            alt="Art-palet"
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
          We’re celebrating both art and science by showing how the two are complementary, not exclusive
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
            We’re expanding access to synthetic biology by welcoming artists into STEM spaces where they might otherwise feel excluded.
          </h3>
        </div>
      </div>
      <DropdownSection title="Citations"> <p>[1] Root-Bernstein, R., Allen, L., Beach, L., Bhadula, R., Fast, J., Hosey, C., Kremkow, B., Lapp, J., Lonc, K., Pawelec, K., Podufaly, A., Russ, C., Tennant, L., Vrtis, E., & Weinlander, S. (2008). Arts foster scientific success: Avocations of Nobel, National Academy, Royal Society, and Sigma Xi members. Journal of Psychology of Science and Technology, 1(2), 51–63. https://doi.org/10.1891/1939-7054.1.2.51 </p></DropdownSection>
        <SectionHeader title="Our Initiatives" color="#121212" />
             
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />
        {/* Main Content */}
        <div className="col-lg-9">
              <p style={styles.paragraph}>
            
          </p>
           {/* Heading Section */}
          <div id="Synbiosis– An Art Gallery" style={styles.headingContainer}>
            <h2 style={styles.heading}>
            Synbiosis– An Art Gallery            </h2>
          </div>
          <div style={styles.separator}></div>
          
          <p style={styles.paragraph}>
            With Synbiosis, we wanted to create a space where both artists and scientists could engage with each other, and importantly, invite artists into the seemingly exclusive world of synthetic biology. Our art gallery displayed the intersection between art and synthetic biology, showcasing paintings, microscopy prints, pottery and more. We reached out to artists and scientists across Montreal, bringing in local talent across both the art and science fields. On opening night, we recruited local musicians and the gallery was flooded with visitors— the perfect mix of both worlds. The photos below highlight the event!             <br></br>
            <br/>
            <br/>
             </p>
          <div>
            <ImpactScrollImages
              images={[
               "https://static.igem.wiki/teams/5556/inclusivity/artscience/artgallery1-3.webp",
                "https://static.igem.wiki/teams/5556/inclusivity/artscience/img-9792.webp",
                "https://static.igem.wiki/teams/5556/inclusivity/artscience/art-gal-music.webp",
                "https://static.igem.wiki/teams/5556/inclusivity/artscience/img-9762.webp",
                 ]}
               />
             </div> 
          <p style={styles.paragraph}>
            <br/>
            There were many beautiful pieces on display at the gallery, read about them in the catalogue below:
            <br/>
             </p>
            <embed src="https://static.igem.wiki/teams/5556/inclusivity/synbiosis-2025-catalogue-small-1-1.pdf" type="application/pdf" width="100%" height="600px" title="Embedded PDF Document" />
          
         <p style={styles.paragraph}>
          <br/>
          <br/>
          To add an interactive element, we created a post-it note wall where gallery visitors and artists could answer one simple question: “How are art and science connected?” The answers we received were beyond insightful, bringing fresh perspectives we hadn’t even considered! Some of our favourite responses are shown below            <br/>
            <br/>
             </p>
              <img src="https://static.igem.wiki/teams/5556/inclusivity/artscience/art-wall.webp" 
            alt="art gallery photo" style={{ width: "50rem" }}>
            </img>
            <p style={styles.paragraph}>

            <br/>
            <br/>
            Here are some of our favorites!
             </p>
               <img src="https://static.igem.wiki/teams/5556/inclusivity/artscience/postitgraphic.webp" 
            alt="art gallery photo" style={{ width: "55rem" }}>
            </img>
            <p style={styles.paragraph}>

            <br/>
            <br/>
            We further sent out a follow-up survey to gauge how our artists found the gallery
            <br/>
            <br/>
             <span style={{ color: "#374D82", fontWeight: "bold" }}>Survey Question </span> 
            <br/>What aspects of the gallery shifted or reinforced your perspective on the connection or division between art and science?
            <br/>
            <br/>
            <ul>
            <li>"The gallery really reinforced my belief that art and science are deeply connected. Seeing how scientific ideas were expressed visually made me realize how powerful art can be in communicating complex concepts. It didn’t feel like two separate worlds at all, more like two different languages telling the same story."</li>
            <br/>
            <li>"Part of appreciating art is habitually appreciating beautiful and interesting things. For example, nematodes are very common model organisms, and fluorescence is a really common technique. The C. elegans piece could probably be a figure in a paper demonstrating some discovery, but in the gallery the purpose was to appreciate how beautiful it was. I liked that idea a lot, that science is so beautiful, and art helps wire our brain to enjoy science in that manner."</li>

            </ul>
             </p>
             <div>
            <ImpactScrollImages
              images={[
               "https://static.igem.wiki/teams/5556/inclusivity/artscience/image-6.webp",
                "https://static.igem.wiki/teams/5556/inclusivity/artscience/image-5.webp",
                "https://static.igem.wiki/teams/5556/inclusivity/artscience/image-4.webp",
                 ]}
               />
             </div> 

          
           {/* Heading Section */}
          <div id="Barriers to participating in both art and science" style={styles.headingContainer}>
            <h2 style={styles.heading}>
            Barriers to participating in both art and science           </h2>
          </div>
          <div style={styles.separator}></div>
            <p style={styles.paragraph}>
            As a follow-up to Synbiosis, we interviewed the artists and scientists who submitted their work to gauge how society limits or promotes engagement in both fields. Notably, many artistic individuals currently pursuing scientific careers felt drawn away from a career in the arts. The scientific community often propagates the idea that art is a less intelligent or meaningful pursuit, and this stigma is what we aim to dismantle. We asked our participants several questions, and here are some of their responses, which elucidate the barriers at hand:             <br></br>
            <br/>
            <DropdownSection title="What drew you away from pursuing an art career?">
            <div id="What drew you away from pursuing an art career?">
              <p>
                <ul>
              <li>“I had to think of my future financially.”</li>
              <li>“Influence from my family, who generally studied STEM and emphasized the importance of STEM.”</li>
              <li>“The fact that STEM jobs tend to be better compensated and recognized.”</li>
              <li>“I always want to stay involved in art, though sadly I don’t have much time for it.”</li>
              <li>“A lack of understanding of how to be ‘successful' in art / how to make a career out of it, a lack of job security and steady pay.”</li>
            </ul>
              </p>
            </div>
          </DropdownSection>
          <DropdownSection title="Do you feel you have experienced barriers in pursuing your passion for both art and science?">
            <div id="Do you feel you have experienced barriers in pursuing your passion for both art and science?">
              <p>
                <ul>
            <li>"Yes, I was discouraged from pursuing a career in art due to a lack of respect in society for artists - I was told I would be 'wasting my intelligence'"</li>
            <li>"Time/energy commitment--sometimes it feels like a zero-sum game to balance my career aspirations in science, my hobbies in arts, living, and resting. I would say I'm a career-oriented person due to influence from the environment I grew up in, so sometimes I give my career/education a bigger slice of my attention than I would if I valued my health or short-term contentment more."</li>
            </ul> 
              </p>
            </div>
          </DropdownSection>
            
           
            <br/>
            Overall, we recognized that many individuals share passions in both fields, but society pulls them in one way or another. With our art gallery, we were able to provide a space for scientists and artists to combine their passions, and we hope to continue and expand this initiative in the coming years.
            </p>
          {/* Heading Section */}
          <div id="Microbial Art Workshops" style={styles.headingContainer}>
            <h2 style={styles.heading}>
            Microbial Art Workshops           </h2>
          </div>
          <div style={styles.separator}></div>
          
          <p style={styles.paragraph}>
          Though this initiative will not be realized by the end of Wiki Freeze, we are planning to launch a series of Microbial Painting workshops, inspired by the Mi’kmaq principles of Etuaptmumk or Two-Eyed Seeing. Two-Eyed Seeing encourages learning through both Indigenous and Western perspectives, integrating their respective strengths. Much like the overlap between art and science, this initiative highlights how different ways of knowing can inform and enrich each other.            <br></br>
            <br/>
            The workshop will bring together Indigenous art and synthetic biology as a way to spark curiosity, creativity, and dialogue. In collaboration with local Indigenous artists, students will first learn about artistic traditions within their communities. They will then be introduced to basic concepts in synthetic biology, including bacteria, DNA, plasmids, and fluorescent proteins. Finally, these two ideas will be woven together in a hands-on activity, where students create microbial paintings— using fluorescence-expressing bacteria— inspired by the art forms they have explored.
            <br/>
            <br/>
            <embed src="https://static.igem.wiki/teams/5556/inclusivity/artscience/two-eyed-microbial-painting-infosheet-merged.pdf" type="application/pdf" width="100%" height="600px" title="Embedded PDF Document" />
            <br/>
            <br/>
            Currently, we are going through the approval process to work with students at elementary schools and high schools in some of the Indigenous communities in the Montreal area. We are working with the Kahnawake and Kanehsatake communities to deliver the workshops in two different schools after the Jamboree. Additionally, we’ve been able to speak and connect with local artists from each of these communities to develop the artistic and cultural background of the workshops, including templates for students to use in their microbial paintings.
            <br/>
            <br/>
            We have also put in orders for E. coli strains containing GFP, mCHERRY and YFP, and are currently developing kits for our upcoming workshops.
            </p>
            <img src="https://static.igem.wiki/teams/5556/inclusivity/artscience/microbial-art-kits-min.webp" 
            alt="microbe kit" style={{ width: "55rem" }}>
            </img>
            <p style={styles.paragraph}>
            Through this initiative, we aim to expand interest in synthetic biology, celebrate Indigenous creativity, and open space for conversations about how art, science, and Indigenous knowledge systems intersect.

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
