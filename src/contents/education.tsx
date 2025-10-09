import { DescriptionBox } from "../components/DescriptionBox";
import { DropdownSection } from "../components/DropdownSection";
import { PageNavigation } from "../components/PageNavigation";

export function Education() {
  // Define the navigation structure
  const navigationHeadings = [
    {
      id: 'heading-section',
      title: 'MiniGEM',
      subHeadings: [
        { id: 'subheading-1-section', title: 'Ideation' },
        { id: 'subheading-2-section', title: 'Preparation' },
        { id: 'subheading-3-section', title: 'Execution'},
        { id: 'subheading-4-section', title: 'Reflection' }
      ]
    },
    {
      id: 'heading2-section',
      title: 'Educational Media Campaigns',
      subHeadings: [
        { id: 'heading2-subheading-section', title: 'Lab Rats' },
        { id: 'heading2-subheading2-section', title: 'STEMCast' },
        { id: 'heading2-subheading3-section', title: 'BIOME Book' }
      ]
    },
    {
      id: 'heading3-section',
      title: 'Educational Workshops',
      subHeadings: [
        { id: 'heading3-subheading-section', title: 'Almage Community Center GMO Workshop' },
        { id: 'heading3-subheading2-section', title: 'SynBio Collective' },
        { id: 'heading3-subheading3-section', title: 'AcceSciences AI Workshop' },
        { id: 'heading3-subheading4-section', title: 'School of Computer Science Workshop' }
      ]
    },
    {
      id: 'heading4-section',
      title: 'The Future of Synbio',
      subHeadings: []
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
      color: "#31373F",
      fontFamily: "Onest",
      fontSize: "1.75rem",
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "normal",
      marginBottom: '2rem'
    },
    highlight: {
      //backgroundColor: '#8BB6E8',
      color:'#8BB6E8'
      //padding: '2px 4px'
    },
    highlightOrange: {
      //backgroundColor: '#F4A261',
      color: '#F4A261'
      //padding: '2px 4px'
    }
  };

  return (
    <>
      {/* Description Box - Full Width */}
      <div className="row">
        <div className="col-12">
          <DescriptionBox>
            <p>
            Perspective in SynBio is often obscured by a lack of understanding. We focused on broadening the understanding of various groups and
            landed on one of the foundational iGEM pillars as our focus: <span style={styles.highlight}>Abstraction</span>.   
            Our goal was not to make everyone into a synthetic biologist, but to bring understanding to the field and engage people in the manner they see fit. 
            At the core of our educational goals this year were the goals: <span style={styles.highlight}>"Make it simple. Make it fun. Teach them something."</span> And through the wide
            range of initiatives we ran, we were able to accomplish that goal, reaching <span style={styles.highlightOrange}>over 10,680 people</span> across all of our initiatives, working
            with <span style={styles.highlightOrange}>15 iGEM teams/organizations</span>. Keep reading to find out exactly how we made this happen!
            </p>
          </DescriptionBox>
        </div>
      </div>

      {/* Sidebar Navigation and Main Content */}
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />

        {/* Main Content */}
        <div className="col-lg-9">
          {/* Heading Section */}
          <div id="heading-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              MiniGEM
            </h2>
          </div>
          <div style={styles.separator}></div>
          
          <p style={styles.paragraph}>
            Looking at the young population of students on the brink of graduation from secondary education, we knew
            they felt the pressures of trying to decide on a future career without having experienced much outside of a
            classroom lifestyle. We met their questions and anxieties with <span style={styles.highlightOrange}>miniGEM</span>, a week long synthetic biology 
            exploration that allowed them to see what options were available outside the realm of traditional jobs they
            were used to.<br></br><br></br>
            As mentioned earlier, synthetic biology is a lot to process upon first exposure to the concept. The addition of iGEM and a competition to that field amplifies the complexity 
            further. When the previous team was in the recruiting process, they noted that one of the major reasons why people did not join iGEM was simply due to a lack of understanding 
            of what it was. And even with the 2024/2025 team, most new members were struggled at first, having never done anything like this before.<br></br><br></br>
            However, during the course of our first meeting in the Fall of 2024, something switched and the concept of iGEM started to click for everyone on the team. The something that 
            flicked the switch was miniGEM - a 45 minute condensed competition where we were given a topic and told to develop a solution using synthetic biology, taking into consideration
            both dry and wet lab, as well as human practices and project implementation. Our team leads had tossed us into the deep end where at first we felt like we were drowning, but by
            the end of our pitches, we left having learned to doggy paddle in the ocean of synthetic biology, feeling more competent in ourselves and the team.<br></br><br></br>
            Reflecting on that experience during the initial education brainstorm led the team back to our recruitment process, where we went through a similar challenge, but in a more guided
            manner. There we given a short list of organisms with some gene parts (BioBricks) and asked to created any biological device of our choice. The combination of those two initiatives
            became the foundation for our miniGEM initiative.
          </p>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Ideation">
            <div id="subheading-1-section">
              <p>
                In its simplest form, miniGEM is a week of synthetic biology exploration for students that are about to enter university. It was designed to address the current gap in secondary
                education, where existing curriculums do not cover content related to synthetic biology. Compared to other fields in science, this puts students at a disadvantage, coming into 
                higher education without any prior exposure. How much stronger could the whole field of synthetic biology be if students could come into university more informed, already thinking
                critically about how to solve field-specific problems?<br></br><br></br>
                Instead of just reminiscing about what we could be, we decided to take action and make it happen for high students within our reach. 
              </p>
            <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            justifyContent: "center",
            }}
            >
            <img src="https://static.igem.wiki/teams/5556/education/minigem-logo.webp" alt="minigem" style={{ objectFit: "contain", margin: "2rem 0 ", border: "4px"}}></img>
            </div>
              
            </div>
          </DropdownSection>

          {/* Subheading 2 using DropdownSection */}
          <DropdownSection title="Preparation">
            <div id="subheading-2-section">
              <p>
                By keeping it as a condensed program, we gained the advantage
                of holding student interest better, having access to classroom hours which would boost student participation, and being able to run supplementary initiatives alongside to give students
                a full picture of what synthetic biology was like. 
                Our target audience for miniGEM were students in grades 11/12 and CEGEP students, as they were on the verge of making decisions about what degrees they would pursue in university. In
                addition, we also targeted rural communities and small schools around Canada.  As one teacher highlighted, these schools don’t often have access to opportunities such as this, <br></br><br></br>
                <b>“I think it’s amazing that you are looking to provide more access to rural schools–we often get overlooked for some of these opportunities.”</b> <br></br><br></br>
                From February until April, we reached out to schools, introducing our initiative to them with the <b>Teacher’s Package</b>. Concurrently, we began to develop the resources that would be included in the  
                <b> Student’s Package</b>. Starting with our <b>SynBio Toolkit</b>, we built off the 2020 UCopenhagen’s 
                <b> Idea Generation Guide</b> adding on synthetic biology techniques and host organisms to a list of global issues and proteins. 
                Building up, we developed some resources for students and teachers to consult in the development of their project: <b>Paper Reading Guide, SynBio Dictionary, Presenting Science, and How To Run A Symposium. </b>
                <div style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "stretch",
                justifyContent: "center",
                }}
                >
                <img src="https://static.igem.wiki/teams/5556/education/how-to-run-a-symposium-cover.webp" alt="minigem1" style={{maxWidth:"15rem", margin: "1.5rem 2rem", border: "4px"}}></img>
                <img src="https://static.igem.wiki/teams/5556/education/paper-reading-guide-cover.webp" alt="minigem2" style={{ maxWidth:"15rem", margin: "1.5rem 2rem ", border: "4px"}}></img>
                <img src="https://static.igem.wiki/teams/5556/education/presenting-science-cover.webp" alt="minigem3" style={{ maxWidth:"15rem", margin: "1.5rem 2rem ", border: "4px"}}></img>
                <img src="https://static.igem.wiki/teams/5556/education/synbio-toolkit-cover.webp" alt="minigem4" style={{ maxWidth:"15rem", margin: "1.5rem 2rem ", border: "4px"}}></img>
                </div>
                When we were participants in our miniGEM and during our ideation process for our iGEM project this year, one of the main areas of difficulty was reading research papers and
                actually understanding what they were trying to communicate. Our proactivity in providing students with this resource right at the beginning helped them to break past what would’ve been a major struggle, retaining their
                interest, and allowing them to actually enjoy the ideation process. With our <b>Paper Reading Guide</b>, we adapted S. Keshav from the University of Waterloo’s <b>Three Pass Approach</b>.<br></br><br></br>
                Another barrier we observed through our team at the start of the year was not being able to speak the language of synthetic biology. For students, some of who were in their first ever biology class, reading papers without
                any background would be more likely to be a source of confusion than beneficial to their project. The <b>SynBio Dictionary</b> was the key to breaking down language barriers, allowing students to get the most out of their experience.
                Our final two resources, <b>Presenting Science</b> and <b>How to Run a Symposium</b> switched focus from project development to pitching. <br></br><br></br>Communicating science in a manner that is clear, succinct, and engaging is a skill that every scientist
                works on throughout their career, and so we wanted miniGEM to give students a head start practicing those skills. The <b>Presenting Science</b> resource was targeted towards students, giving them step-by-step direction on how to turn the ideas
                they had spent a week developing into a pitch worthy of a gold medal. *How To Run A Symposium* was an optional resource for teaching staff, providing guidance on how they could create an in-class symposium where students would get to present
                their work to each other, promoting shared knowledge. This way students would not only learn from what they had researched, but also from what fellow classmates had done.
              </p>
            </div>
          </DropdownSection>
          {/* Subheading 3 using DropdownSection */}
          <DropdownSection title="Execution (Synthetic Biology Exploration Week)">
            <div id="subheading-3-section">
             <p>
                MiniGEM took place in the week of May 12th to 15th with 162 students participating from six provinces and one territory around Canada.
                To allow our students to actually begin producing valuable ideas in Synbio, we gave a 20 minute workshop on all things synthetic biology and distributed some sample projects. 
                Understanding that our target audience had a limited biology background, the workshop started from the very basics, teaching students the essentials from the structure of DNA all the way up to the different ways that we can modify DNA to solve problems. To inspire
                students as to what they could create, we created sample projects for all suggested formats, using only the tools that we were providing to them - the synbio toolkit and the concepts covered in the workshop. All the resources and tools we provided
                to students were available in both French and English to make them accessible to all students across Canada.
                <br></br><br></br>
                While running miniGEM as a nation-wide competition was a unique way of connecting students through science, we also acknowledged that its online nature takes away the local connections that are usually formed through science competitions. To replicate this,
                we reached out to professors from participating provinces, whose work had connections to synthetic biology, to serve on our judging panel. This raises the stakes for students, knowing that their work is getting reviewed by experts in the field, people who
                they might one day be taught by or even work with.<br></br><br></br>
                Finally, we wanted to connect the skills students were learning to potential fields they may be interested in later. So, we brought in subject matter experts to speak about <b>How to get a Research Position</b> and <b>Turning Research into a Business</b> during after-school workshops.
                We also ran a special workshop called <b>Meet The iGEM Judges</b>, where students could see the diverse body and roles that are a part of iGEM. This workshop was well loved and ended up becoming a feature on STEMcast!
                We ran an online zoom meeting throughout the duration of the school day so students could contact us with questions if they had any. 
                Submissions were collected on May 15th and sent off to judges all around Canada to review and provide feedback, following a <b>Judge's Handbook</b> that we created. Judging criteria focused on four components: wet lab, human practices, implementation, and presentation.
                We also incorporated the special prize award, allowing students to compete for sustainability and entrepreneurship special prizes.
                At the end of May, we announced three winners, one for each special prize and an overall winner. These projects are featured below under ‘The Future of SynBio’. The full collection of miniGEM resources as well as other student submissions are also available by email!
              
           </p>
            </div>
          </DropdownSection>

            {/* Subheading 4 using DropdownSection */}
          <DropdownSection title="Reflection">
            <div id="subheading-4-section">
              <p>
                MiniGEM was a full team effort drawing support from media, human practices, and entrepreneurship and wetlab subteams in addition to the education subteam. It was also supported by
                <b> Twist Biosciences, Cultivarium, and the Montréal Science Center </b>who all played their part in both making the competition happen, and also in providing prizes for outstanding student submissions.
                Moving forward, our plan is to start school outreach for miniGEM 2026 while teachers are still finalizing their plans for the year. We also want to take the time to revise our student resources, building on feedback we received from teaching staff at the high  schools. And finally, to capture the heart of synthetic biology, we're looking into ways of taking miniGEM past ideation, giving students the opportunity to get hands-on experience engineering biology. Some of our ideas down this lane include:
                <br></br><ol>· Starting high school iGEM teams at schools that have the capacity for it;</ol>
                <ol>· Connecting graduating high school students with iGEM teams or synthetic biology opportunities connected to their higher education;</ol>
                <ol>· Collaborating with professors, industry professionals, and other iGEM teams to include local, in-person lab/facility tours as well as having students run simple protocols.</ol>
                This is just the beginning for miniGEM and consequently, the start of synthetic biology in high schools all around Canada.
              </p>
            </div>
          </DropdownSection>

          {/* Heading 2 Section */}
          <div id="heading2-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              Lab Rats & STEMCast
            </h2>
          </div>
          <div style={styles.separator}></div>
          <p style={styles.paragraph}>
            Seeing the continued growth of social media and online platforms as a tool that people used not
            only to connect with others, but to learn, we created <span style={styles.highlightOrange}>Lab Rats,</span> answering the everyday science questions people
            often ask but never find answers to. 
          </p>

          {/* Heading 2 - Subheading 1 using DropdownSection */}
          <DropdownSection title="Lab Rats">
            <div id="heading2-subheading-section">
              <p>
                Our newest initiative targeting the digital space was Lab Rats, a video series on Instagram that answered pertinent, everyday questions about science and synbio.
                Lab Rats ran alongside STEMcast, also a bi-weekly schedule on the alternate weeks, breaking down concepts such as, “How do vaccines work,” “What is a mutation,” and “What is CRISPR Cas9?” 
                Lab Rats averaged 1,750 views per episode, generating comments from viewers inquiring to know more. Creating the videos served as a double-edged sword, not only helping the public work through some confusing concepts, but also teaching the team about how to teach others.
                As scientists, while what we do in the lab or in practice is very important, one of the major components of our work is how we communicate that to the public. In research fields, especially ones that can be seen as controversial, such as synthetic biology, communication can be the “make it or break it” moment for months and years of work. Becoming more immersed in science causes what was once complex concepts to become more “intuitive” and it’s easy to forget what it’s like to learn those things from scratch. Lab Rats grew our team’s ability to teach, which served us well during the in-person workshops we ran throughout the year.
              </p>
              <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            justifyContent: "center",
            }}
            >
            <img src="https://static.igem.wiki/teams/5556/education/lab-rats-visual.webp" alt="Lab Rats" style={{ objectFit: "contain", margin: "2rem 0 ", border: "4px"}}></img>
            </div>
            </div>
          </DropdownSection>

          {/* Heading 2 - Subheading 2 using DropdownSection */}
          <DropdownSection title="STEMCast">
            <div id="heading2-subheading2-section">
              <p>
                Building on the efforts of previous McGill iGEM teams, we continued uploading episodes to STEMcast, a not-for-profit podcast that serves to highlight the connections between the varied subfields of STEM. 
                This year we emphasized consistency with our posting, releasing a new episode bi-weekly. We started the year with episodes on prevalent topics such as evolution, biotechnology, atomic physics, and others.
                Following that introduction, we launched our “Beyond the Lab” series where we looked at the different hats that scientists wear. During this series, we broaden our focus, speaking to entrepreneurial professors, researchers involved in policy making, scientists working with AI, and everything in between.
                One of our foundational goals with STEMcast is to highlight the diversity that exists within various STEM fields, and with “Beyond the Lab,” we reveal to our audience the wide range of possibilities available beyond the stereotypical expectations of what working in STEM looks like. 
                Speaking of highlighting diversity, after “Beyond the Lab,” we started a new series called, “Diversity in STEM.” One of the major barriers between marginalized populations and getting involved with STEM is lack of representation.
                John Hermann in his book, “Minorities - New Challenges and Horizons,” talks about how one of the common factors related to heavy dropout rates for minorities in STEMs is, “the absence of [minority] role models in these fields further discourages students, as they lack the inspiration and motivation to persist in their studies.”
                So, for this reason, we released a four-part series, recognizing and highlighting the different voices in STEM to serve as that inspiration. 
                By being consistent with posting, and having engaging conversations, we reached over 200 unique listeners over the year with downloads all around the globe.
              </p>
              <img src="https://static.igem.wiki/teams/5556/education/stemcast-stats.webp" alt="map of all STEMcast listeners" style={{ objectFit: "contain", margin: "0.5rem 2rem 2rem 2rem", border: "6px", width: 850}}></img>
              <img src="https://static.igem.wiki/teams/5556/education/stemcast-meet-igem-judges.webp" alt="STEMcast with iGEM judges" style={{ objectFit: "contain", margin: "0.5rem 2rem 2rem 2rem", border: "6px", width: 850}}></img>
            </div>
          </DropdownSection>
          {/* Heading 2 - Subheading 3 using DropdownSection */}
          <DropdownSection title="BIOME Book">
            <div id="heading2-subheading3-section">
              <p>
                The BIOME Book was originally created by McGill iGEM back in 2022 and has since served as a collection of the most loved biological parts from iGEM teams worldwide.
                This year we modified the BIOME Book slightly to align with our goal of making synthetic biology accessible to anyone and everyone.
                The 2025 edition of the BIOME Book is, *The Stars of SynBio* where we draw comparisons between biological parts that teams have used in their project and celebrities! 
                Our theme choice for BIOME Book this year is informed by iGEM’s principle of abstraction. The tools we work with in dry/wet lab tend to be very complex, at times even playing multiple roles for the success of our project.
                By simplifying these tools with a comparison to things that people are more familiar with, it gives room for greater understanding. Why did we choose to use using personalities as the basis of comparison instead of objects, which is more commonly seen in iGEM?
                By using a dynamic character, we unlock the ability to explain the same tools with more depth, capturing some of their more complex natures like dual-function without requiring multiple analogies and focal points.
                Teams were queried for:
                <ul>· The name of a biomolecule that plays a key role in your iGEM project this year (i.e. the “main character”).</ul>
                <ul>· The name of a popular person (ex., movie star, pop singer, artist, etc.) that your biomolecule is similar to.</ul>
                <ul>· A short description of how your biomolecule similar to your chosen star.</ul>
                <ul>· The role of your biomolecule in your project. Specifically, how does it stand out from other tools? (What makes it a star?)</ul>
                <ul>· Any artistic suggestions for what you would like the final illustration to look like.</ul>  
                The final product features submissions from 14 teams across 8 countries in 4 different continents. 
              </p>
              <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            justifyContent: "center",
            }}
            >
            <img src="https://static.igem.wiki/teams/5556/education/biome-st-sc-sherlock-watson.avif" alt="BIOME Book - SpyTag-SpyCatcher Sherlock/Watson Drawing" style={{ objectFit: "contain", margin: "1rem 2rem", border: "6px"}}></img>
              <p><i><br></br>Drawing of the SpyTag-SpyCatcher peptide-protein pair as Sherlock Holmes and John Watson.<br></br><br></br>Artist: Lucy Wiggers from McGill iGEM</i></p>
              </div>
              <p>

              </p>
            </div>
          </DropdownSection>
           {/* Heading 3 Section*/}
          <div id="heading3-section" style={styles.headingContainer}>
            <h3 style={styles.heading}>
              Workshops
            </h3>
          </div>
          <div style={styles.separator}></div>
          
          <p style={styles.paragraph}>
            Acknowledging the adjacent groups whose work intersects with synthetic biology, we developed workshops connecting
            with <span style={styles.highlightOrange}>School to Computer Science</span> students using their field of interest. Recognizing the presence of marginalized
            groups in Canada such as Indigenous communities, who are at a higher risk of misunderstanding scientific advancements
            due to Canada’s colonial history--or populations like the elderly, who may have left spheres where continuous education
            is prioritized. By making the proper consultations and creating workshops specifically tailored to these groups,
            we can bring synthetic biology to them in a way that not only educates them but empowers them to interact with it on their own. 
          </p>

          {/* Subheading 1 using DropdownSection */}
          <DropdownSection title="Almage Community Center">
            <div id="heading3-subheading-1-section">
              <p>
                To expand synthetic biology access to other age demographics, we hosted a workshop geared to a senior population titled ‘GMO MythBusters.’
                This workshop was hosted in August at the Almage Senior Community Centre. The Almage centre has the goal of improving the quality of life of seniors who live independently.
                With programs at Almage being offered to encourage seniors’ community involvement, we believed that an informative presentation on genetically modified organisms could help disseminate false news and encourage seniors to engage with new scientific developments. 
                Following the presentation, our team members stayed for lunch at the centre and mingled with workshop attendees.
                This allowed for a more informal space to address questions and facilitate intergeneration conversation on some of the complexities of the ethics of synthetic biology advancements.
                The slides and script used for the presentation are attached below as a resource to other teams!
              </p>
              <img src="https://static.igem.wiki/teams/5556/education/almage.webp" alt="Almage Community Center Workshop" style={{ objectFit: "contain", margin: "0.5rem 2rem 2rem 2rem", border: "6px", width: 850}}></img>
            </div>
          </DropdownSection>

          {/* Subheading 2 using DropdownSection */}
          <DropdownSection title="SynBio Collective">
            <div id="heading3-subheading-2-section">
              <p>
                This year, we continued to innovate in longstanding initiatives like Synthetic Biology Collective (SBC). SBC is a program that is offered by McGill iGEM to students who are interested in synthetic biology that teaches fundamental skills in a synbio lab.
                It helps students in younger years get experience early, encouraging further participation in future synthetic biology opportunities, and it serves as a resume boost for older students looking for internships or to get into labs. 
                This year we ran SBC over the weekend with 16 participants on Saturdays and 15 on Sundays. The students worked in teams of 2-3 for 5 workshop sessions from January to March. The first workshop was an introduction to basic laboratory skills such as: lab safety and pipetting.
                Students started a cloning workflow including PCR amplification of insert DNA + PCR cleanup. The next workshop introduced enzyme digestion, dephosphorylation of vectors,  and gel extraction, working with the products the students created from the first workshop.
                In workshop three, we moved into ligation as well as making and transforming competent cells. Workshop four ran a colony PCR to validate earlier transformations and a miniprep ahead of workshop five.
                Then finally, students finished off their two month journey with a site directed-mutagenesis using their miniprep and some more digestions and transformations. 
                These workshops were made with the goal of getting the students to both see themselves as independent scientists and to also begin to think like one. Students were given the protocols ahead of the session so they came in prepared.
                Each session would then start with a quiz to ensure that students understood the logic behind the steps instead of just mindlessly following what was written on the page.
                Further still, having students continue to use what they had made in previous labs moving forward mimics the process of working in a professional lab where it is not just one isolated experiment but a series of well thought-out and executed processes which lead to the ideal final product. 
                Student feedback from the workshops was very positive with nearly perfect attendance at every session. It was a chance for them to learn but also to build connections with other student-scientists from around campus!
              </p>
              <img src="https://static.igem.wiki/teams/5556/education/sbc-carousel-1.webp" alt="SBC certificates" style={{ objectFit: "contain", margin: "1rem", border: "6px", width: 400}}></img>
              <img src="https://static.igem.wiki/teams/5556/education/sbc-carousel-2.webp" alt="SBC nanodrop" style={{ objectFit: "contain", margin: "1rem", border: "6px", width: 400}}></img>
              <img src="https://static.igem.wiki/teams/5556/education/sbc-carousel-3.webp" alt="SBC" style={{ objectFit: "contain", margin: "1rem 1rem", border: "6px", width: 400}}></img>
              <img src="https://static.igem.wiki/teams/5556/education/sbc-carousel-4.webp" alt="SBC" style={{ objectFit: "contain", margin: "1rem 1rem", border: "6px", width: 400}}></img>
            </div>
          </DropdownSection>
          {/* Subheading 3 using DropdownSection */}
          <DropdownSection title="School of Computer Science Workshop">
            <div id="heading3-subheading-3-section">
              <p>
                Fast-forward a few months into July, we were given the privilege of presenting in the Summer of Computer Science, a summer camp coordinated by McGill’s School of Computer Science that introduces local, pre-university students of varying levels of experience, from novice to seasoned coders, to computer science through workshops and competitions given by student organizations.
                Our workshop was attended by ~50 students, and was presented by our dry lab team. As the dry lab’s work was centered around machine learning methods, we decided to make out of our workshop a combination of synthetic biology and AI, specifically LLMs and agentic AI systems.
                We started off with an introduction to McGill iGEM, its initiatives and its past projects. Then, we shifted towards the gist of our workshop: machine learning. We gave an overview of the field and discussed how one transforms data into intelligent systems along with common types of machine learning approaches and designs, such as decision trees and neural networks. 
                Before the interactive portion of our workshop, we talked about LLMs to demystify their inner workings and their purposes. Our discussion centered around two main kinds of LLMs, encoders and decoders, and their main functions and applications in everyday contexts and, more importantly, in bioinformatics.
                To ground the discussion further in synthetic biology, we presented examples of LLMs in biology, such as ESM2 and MolGPT, and how they enable scientists to make sense of massive amounts of biological data. 
                Lastly, to equip our attendees with something that they can use, we led them through our proposed interactive activity: building a virtual lab assistant powered by LLMs. We provided and worked through a Jupyter notebook that allowed students to spin up their own lab assistants using just a few lines of code thanks to user-friendly, open-source agentic libraries.
                Without the need of any payment methods or expensive computational infrastructure, students were able to instantiate their own lab agents, capable of making calculations, searching through a knowledge base, looking up information about microorganisms and logging experiments.
                Since AI agents represent a highly promising and sought-after application of LLMs in industry and research, we thought that this would be an appreciated primer for building tomorrow’s autonomous systems. We wrapped up our activity with free and approachable learning resources offered by HuggingFace for developing AI systems for natural language, audio, computer vision and agentic applications.
                Students furthermore asked questions about agentic AI, LLMs for biology and their utility during the question period at the end, further refining their understanding of the relevance of the technologies discussed. In the aftermath of the workshop, we received feedback from organizers telling us that the students appreciated the workshop and the resources provided after all.
              </p>
              <img src="https://static.igem.wiki/teams/5556/education/socs-1.webp" alt="School of Computer Science Workshop" style={{ objectFit: "contain", margin: "1rem 2rem 2rem 6rem", border: "6px", width: 300}}></img>
              <img src="https://static.igem.wiki/teams/5556/education/socs-2.webp" alt="School of Computer Science Workshop" style={{ objectFit: "contain", margin: "1rem 6rem 2rem 1rem", border: "6px", width: 300}}></img>
            </div>
          </DropdownSection>

            {/* Subheading 4 using DropdownSection */}
          <DropdownSection title="AcceSciences AI Workshop">
            <div id="heading3-subheading-4-section">
              <p>
                While miniGEM was still being developed, we got in contact with acceSciences, a local organization that has the goal of “inspiring young people towards studies and careers in science and technology.” 
                We were privileged to be given the opportunity to run a workshop with them as a part of their *Study and profession* sessions where they link academic concepts to their applications in scientific professions.
                As Hélène Mathieu, the workshop organizer, explained to us, their role is “showing students that there are more future job options [other] than just ‘medicine or law.’”
                Since the theme for the 2025 acceSciences Workshop was AI and its applications in all sorts of fields, our team introduced around 40 high school students to the fusion of synthetic biology and AI.
                The workshop started off with an introduction to what synthetic biology is, how genetic engineering enables it, and what kinds of novel, otherwordly inventions arise from it, such as recombinant milk and plastic-eating marine bacteria.
                Then, it segued into the application of AI systems similar to ChatGPT and Gemini to synthetic biology and how they are enabling scientists and engineers to effectively understand and leverage the enormous amount of biological data that’s being produced.
                Applications of AI in synthetic biology discussed in the workshop include the prediction of protein structures with AlphaFold 3, the design of new drugs and the creation understandable and actionable representations of genomic data using LLMs.
                To further motivate students to consider the intersection of these two fields, we touched on the careers and fields of studies that can lead one to doing this kind of work, emphasizing its highly multidisciplinary nature that calls for all sorts of theoretical knowledge and technical know-how.
                In essence, we showed how whichever path students take in the sciences can most likely find some utility in the design of tomorrow’s synthetic biology innovations.
                Feedback from the workshop’s organizers was positive, with teachers praising how the topic of synthetic biology and AI was unique alongside other presentations centered around finance and education.
              </p>
            </div>
          </DropdownSection>
          {/* Heading 4 Section */}
          <div id="heading4-section" style={styles.headingContainer}>
            <h2 style={styles.heading}>
              The Future of SynBio
            </h2>
          </div>
          <div style={styles.separator}></div>
          
          <p style={styles.paragraph}>
            This year of educational initiatives did not just make an impact on Canadians and the iGEM community at large, but it was a space for growth and learning for our team. Beyond the numbers, we were able to share one of our greatest passions with others — science!
            Through sharing, we were met with questions which caused us to grow in curiosity and think in new ways. It was a struggle to have such a wide breadth of initiatives without losing the depth and the passion that needed  to be poured into each one, but we overcame.
            Each member of the team worked tirelessly to make visions into reality and now at the end of the race, we can look back and smile upon what we’ve accomplished.
            We met the challenge of abstraction, making synthetic biology much more easily accessible to diverse populations. We kept it simple and had lots of fun in the process. Most importantly, we not only taught others something, but we ourselves learned and grew.
            We’ve set the stage for and as wonderful as all our efforts are, they stand as just the beginning for McGill iGEM’s future in synthetic biology education.
          </p>
        </div>
      </div>
    </>
  );
}
