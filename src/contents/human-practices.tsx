import { useEffect, useRef, useState } from "react";
import { DropdownSection } from "../components/DropdownSection";
import { DescriptionBox } from "../components/DescriptionBox";
import { SectionHeader } from "../components/SectionHeader";
import { HumanPracticesHeader } from "../components/Header";
import { TimelineSection } from "../components/TimelineSection";
import { PageNavigation } from "../components";

export function HumanPractices() {
  const [isMapHovered, setIsMapHovered] = useState(false);
  const [statsVisible, setStatsVisible] = useState([
    false,
    false,
    false,
    false,
  ]);
  const statsRowRef = useRef<HTMLDivElement>(null);
  const statRefs = useRef<(HTMLDivElement | null)[]>([]);

  const animTimeouts = useRef<NodeJS.Timeout[]>([]);

  const mapImages = [
    "https://static.igem.wiki/teams/5556/hp/stakeholders-collage.webp",
    "https://static.igem.wiki/teams/5556/hp/stakeholder-map.webp",
  ];

  const mapStats = [
    { number: "75 different stakeholders", text: "across 7 countries" },
    { number: "3 core applications", text: "and 1 shared vision" },
  ];
  // Define the navigation structure
  const navigationHeadings = [
    {
      id: "heading-section",
      title: "CRC",
      subHeadings: [
        { id: "subheading-1-section", title: "Subheading" },
        { id: "subheading-2-section", title: "Subheading 2" },
      ],
    },
    {
      id: "heading2-section",
      title: "Biomanufacturing",
      subHeadings: [{ id: "heading2-subheading-section", title: "Subheading" }],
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
      display: "flex",
      alignItems: "center",
      gap: "15px",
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
      marginBottom: "20px",
    },
    highlight: {
      backgroundColor: "#8BB6E8",
      padding: "2px 4px",
    },
    highlightOrange: {
      backgroundColor: "#F4A261",
      padding: "2px 4px",
    },
    icon: {
      width: "60px",
      height: "60px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "2rem",
    },
    buttonContainer: {
      display: "flex",
      justifyContent: "center",
      gap: "5rem",
      marginTop: "2rem",
      flexWrap: "wrap" as const,
    },
    applicationButton: {
      borderRadius: "1.25rem",
      padding: "3rem 3rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      textDecoration: "none",
      border: "none",
      width: "20rem",
      height: "80px",
    },
    buttonText: {
      fontSize: "1.5rem",
      fontWeight: "bold" as const,
      fontFamily: "Onest",
      color: "#374D82",
      textAlign: "center" as const,
    },
  };

  // Sequential fade-in for stats, reset when out of view
  useEffect(() => {
    const statsEl = statsRowRef.current;
    if (!statsEl) return;
    let observer: IntersectionObserver | null = null;
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      if (entries[0].isIntersecting) {
        // Animate in one by one
        setStatsVisible([false, false, false, false]);
        animTimeouts.current.forEach(clearTimeout);
        animTimeouts.current = [];
        for (let i = 0; i < 4; i++) {
          animTimeouts.current.push(
            setTimeout(() => {
              setStatsVisible((prev) => {
                const updated = [...prev];
                updated[i] = true;
                return updated;
              });
            }, i * 600)
          );
        }
      } else {
        // Reset when out of view
        animTimeouts.current.forEach(clearTimeout);
        animTimeouts.current = [];
        setStatsVisible([false, false, false, false]);
      }
    };
    observer = new window.IntersectionObserver(handleIntersect, {
      threshold: 0.2,
    });
    observer.observe(statsEl);
    return () => {
      observer && observer.disconnect();
      animTimeouts.current.forEach(clearTimeout);
      animTimeouts.current = [];
    };
  }, []);

  return (
    <>
      <div className="page-wrapper">
        <HumanPracticesHeader />
        <div className="container">
          {/* Single container for everything */}
          {/* Description Box */}
          <DescriptionBox id="overview-section">
        <p>
          Human Practices is embedded in every step of the <span style={{ color: "#F4A261", fontWeight: "bold" }}> Cohera </span> journey. Through both success and setback, communication has proven essential to finding our next step forward. <br></br><br></br>
          In developing a foundational advances tool for cellular adhesion, our team has prioritized extensive integrated Human Practices outreach that firmly branches into each of the three core use cases of our system, as well as both our wet lab and dry lab work. The discussions, feedback, and perspectives shared with us throughout this process have <span style={{ color: "#F4A261", fontWeight: "bold" }}>guided us in creating a project that will catalyze positive change in not one, but three diverse sectors.</span>  <br></br><br></br>
          Be a part of our Human Practices journey!<br></br>
          Give us feedback at the Grand Jamboree during our Live Stage Talk, <i>Bottom-Up Human Practices: The Challenge of Doing Good Human Practices Work as a Foundation Advances Team.</i>
          </p>
          
          </DescriptionBox>
          {/* Navigation Tips Section */}
          <div className="row">
            <div className="col-12">
              <DropdownSection title="Navigation Tips">
                <p>
                  Some quick tips for navigating our human practices page:<br></br><br></br>
                  <ul>
                    <li>To see application-specific human practices work, click on one of the three labelled icons below. </li>
                    <li>To learn more about the integration of human practices in our broader timeline, scroll to the ‘timeline’ or ‘project story’ sections below.</li>
                    <li> For other iGEM teams looking for iHP resources, check out our ‘safety outside of the lab’ section below.</li>
                  </ul>
                </p>
              </DropdownSection>
            </div>
          </div>
          {/* World Map Section */}

          <div
            style={{
              width: "100%",
              height: "74rem",
              perspective: "1000px",
            }}
            onMouseEnter={() => setIsMapHovered(true)}
            onMouseLeave={() => setIsMapHovered(false)}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
                transformStyle: "preserve-3d",
                transition: "transform 0.6s",
                transform: isMapHovered ? "rotateY(180deg)" : "rotateY(0deg)",
                cursor: "pointer",
              }}
            >
              {/* Front Image */}
              <div
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  backgroundImage: `url(${mapImages[0]})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",

                  backfaceVisibility: "hidden",
                }}
              />

              {/* Back Image */}
              <div
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",

                  backgroundImage: `url(${mapImages[1]})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",

                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              />
            </div>
          </div>

          {/* Static Stats Row with Fade-in */}
          <div
            ref={statsRowRef}
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "2.2rem",
              margin: "2.5rem 0 3.5rem 0",
            }}
          >
            {mapStats.map((stat, idx) => (
              <div
                key={idx}
                ref={(el) => (statRefs.current[idx] = el)}
                style={{
                  textAlign: "center",
                  opacity: statsVisible[idx] ? 1 : 0,
                  transform: statsVisible[idx]
                    ? "translateY(0)"
                    : "translateY(40px)",
                  transition:
                    "opacity 1.6s cubic-bezier(.4,0,.2,1), transform 1.6s cubic-bezier(.4,0,.2,1)",
                }}
              >
                <div
                  style={{
                    fontSize: "6rem",
                    fontWeight: 800,
                    color: "#374D82",
                    fontFamily: "Onest, sans-serif",
                    marginBottom: "2.4 rem",
                  }}
                >
                  {stat.number}
                </div>
                <div
                  style={{
                    fontSize: "6rem",
                    fontWeight: 800,
                    color: "#F29807",
                    fontFamily: "Onest, sans-serif",
                  }}
                >
                  {stat.text}
                </div>
              </div>
            ))}
          </div>
          {/* Callout Sections */}
          <div className="row mt-4">
            <div className="col-12">
              <div className="row mt-5">
                <div className="col-12">
                  <div className="applications-section">
                    <SectionHeader title="Applications" color="#121212" />

                    <div
                      className="applications-content"
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        flexWrap: "nowrap",
                        gap: "20px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          flex: "1 1 0",
                          minWidth: "0",
                        }}
                      >
                        <div className="application-circle">
                          <img
                            src="https://static.igem.wiki/teams/5556/home/application-2.webp"
                            alt="Application 1"
                            className="application-image"
                          />
                          <div className="hover-overlay">
                            <button
                              className="hover-button"
                              onClick={() => {
                                window.location.href =
                                  "/mcgill/hp-gastrointestinal-therapeutic";
                              }}
                            >
                              Read More
                            </button>
                          </div>
                        </div>
                        <div
                          className="application-subtitle"
                          style={{
                            width: "100%",
                            textAlign: "center",
                            wordWrap: "break-word",
                            overflowWrap: "break-word",
                          }}
                        >
                          Gastrointestinal Therapeutic
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          flex: "1 1 0",
                          minWidth: "0",
                        }}
                      >
                        <div className="application-circle">
                          <img
                            src="https://static.igem.wiki/teams/5556/home/application-1.webp"
                            alt="Application 2"
                            className="application-image"
                          />
                          <div className="hover-overlay">
                            <button
                              className="hover-button"
                              onClick={() => {
                                window.location.href =
                                  "/mcgill/hp-natural-rubber-manufacturing";
                              }}
                            >
                              Read More
                            </button>
                          </div>
                        </div>
                        <div
                          className="application-subtitle"
                          style={{
                            width: "100%",
                            textAlign: "center",
                            wordWrap: "break-word",
                            overflowWrap: "break-word",
                          }}
                        >
                          Natural Rubber Manufacturing
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          flex: "1 1 0",
                          minWidth: "0",
                        }}
                      >
                        <div className="application-circle">
                          <img
                            src="https://static.igem.wiki/teams/5556/home/application-3.webp"
                            alt="Application 3"
                            className="application-image"
                          />
                          <div className="hover-overlay">
                            <button
                              className="hover-button"
                              onClick={() => {
                                window.location.href =
                                  "/mcgill/hp-wastewater-treatment";
                              }}
                            >
                              Read More
                            </button>
                          </div>
                        </div>
                        <div
                          className="application-subtitle"
                          style={{
                            width: "100%",
                            textAlign: "center",
                            wordWrap: "break-word",
                            overflowWrap: "break-word",
                          }}
                        >
                          Wastewater Treatment
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Timeline Section */}
          <div style={{ marginTop: "3rem" }}>
            <SectionHeader title="Cohera's Journey" color="#374D82" />
          </div>
          <TimelineSection />
          {/* Sidebar Navigation and Main Content */}
          <div className="row">
            {/* Sidebar Navigation */}
            <PageNavigation headings={navigationHeadings} />

            {/* Main Content */}
            <div className="col-lg-9">
              {/* CRC Section */}
              <div id="heading-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  Project Origins
                </h2>
              </div>
              <div style={styles.separator}></div>

              <div
                style={{
                  backgroundColor: "#E8F0FE",
                  border: "2px solid #6288E7",
                  borderRadius: "15px",
                  padding: "30px",
                  marginBottom: "30px",
                }}
              >
                <p style={styles.paragraph}>
                  The Cohera project began at our very first teamwide meeting on November 20th. We didn’t have a name or idea yet—just a room full of excited students ready to bring the 2025 McGill iGEM project to life.<br></br><br></br>
                  Our initial team was a multidisciplinary group of 29 McGill students. We represented a wide range of programs, including but not limited to the life sciences, computer sciences, and engineering departments, with experience levels spanning from first-year to fourth-year undergraduate students.<br></br><br></br>
                  After a quick crash course on synthetic biology from returning team members, we were ready to start the ideation process. <br></br><br></br>
                  We quickly realized that…<br></br><br></br>
                  <b>Coming up with a new idea is hard.</b><br></br><br></br>
                  Between December and late February, we developed, researched, and later rejected at least 15 new project ideas. But eventually, one idea stuck:<br></br><br></br>
                  We decided that the 2025 McGill iGEM team would find a way to stick diverse microbial hosts together in a covalent but reversible manner. <br></br><br></br>
                  And with that, Cohera was born. 
                </p>
                {/* <DropdownSection title="Subheading">
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur. Excepteur sint
                  occaecat cupidatat non proident, sunt in culpa qui officia
                  deserunt mollit anim id est laborum.
                </p>
              </DropdownSection> */}
              </div>

              <div id="heading1-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  Gaining Traction
                </h2>
              </div>
              <div style={styles.separator}></div>

              <div
                style={{
                  backgroundColor: "#E8F0FE",
                  border: "2px solid #6288E7",
                  borderRadius: "15px",
                  padding: "30px",
                  marginBottom: "30px",
                }}
              >
                <p style={styles.paragraph}>
                  <b>It's one thing to have a good idea, and another to make it a reality. </b>The next steps on our timeline were geared towards ensuring our idea was feasible and getting feedback from those with more experience than us to make the concept even stronger. <br></br><br></br>
                  A notable step in this process was our meeting with team alumni on February 2nd. Here, we presented our ideas to other experienced undergraduate students and received their advice on the best next steps forward. This was one way we ensured the first steps of our project were taken in a way that was <b>student-driven</b>!<br></br><br></br>
                  As we moved forward with the early stages of Cohera, we maintained close communication with our two advising professors, Dr. Codruta Ignea and Dr. Lisa Munter, as well as graduate student advisors Lee Marie Raytek and Dustin Myskiw. These team advisors were crucial in keeping us on the right track with our literature review, suggesting experts we could reach out to further flesh out the system, and reminding us to <b>keep in mind the why behind our science</b>. 
                </p>
                {/* <DropdownSection title="Subheading">
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur. Excepteur sint
                  occaecat cupidatat non proident, sunt in culpa qui officia
                  deserunt mollit anim id est laborum.
                </p>
              </DropdownSection> */}
              </div>

              <div id="heading2-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  Integrating Human Practices in The Dry Lab
                </h2>
              </div>
              <div style={styles.separator}></div>

              <div
                style={{
                  backgroundColor: "#E8F0FE",
                  border: "2px solid #6288E7",
                  borderRadius: "15px",
                  padding: "30px",
                  marginBottom: "30px",
                }}
              >
                <p style={styles.paragraph}>
                  <b>Our focus in the dry lab was to expand the comprehensiveness</b> of the Cohera project. With the aim in the wet lab being to characterize the Cohera system at the cellular and multicellular level, our dry lab team had <b>the vision of strengthening the foundation of Cohera on a molecular scale.</b> <br></br><br></br>
                  The dry lab component of Cohera involved working with Protein Language Models (pLMs) and Molecular Dynamics to maximize the stability of the SpyCatcher/SpyTag protein complex. To read more about the dry lab component of Cohera and the team’s design process, click here. Continue reading below for documentation of how Human Practices was embedded in our dry lab work.  <br></br><br></br>
                  As the Cohera project began to take form, we established the goal of improving the Cohera system at a molecular level in the dry lab. Two initial ideas emerged for what modelling tool could be used to generate and test mutations in the system: protein language models and molecular dynamics modelling. <br></br><br></br>
                  <img
                  src="https://static.igem.wiki/teams/5556/hp/yueli.webp"
                  alt="Yue Li"
                  style={{
                    width: "224px",
                    height: "224px",
                    objectFit: "cover",
                    border: "4px solid #8FA8D3",
                    marginLeft: "20em",
                    flexShrink: 0,
                  }}
                /> <br></br><br></br>
                  To explore the potential for Protein Language Models to be integrated into our dry lab work, we spoke with McGill assistant professor, Dr. Yue Li. Dr. Li’s research focuses on developing machine learning approaches in the healthcare field. He contributed to our understanding of machine learning models that handle omics data and how our team could leverage these models to optimize Cohera. <br></br><br></br>
                  <img
                  src="https://static.igem.wiki/teams/5556/hp/meghanamunipalle-9222-1-871x1000.webp"
                  alt="Yue Li"
                  style={{
                    width: "224px",
                    height: "224px",
                    objectFit: "cover",
                    border: "4px solid #8FA8D3",
                    marginLeft: "20em",
                    flexShrink: 0,
                  }}
                  />
                  <br></br><br></br>
                  To further explore the use of molecular dynamics in the dry lab, we reached out to PhD student Meghana Munipalle as a follow-up to a preliminary consultation with McGill bioinformatics professor Dr. Coulomb Huntington. Meghana is in the biomedical engineering program at McGill and has expertise in computational modelling and molecular simulations.<b> Meghana pointed us towards the DRAC services</b>  for later use, given the size of our proteins and the computing resources available to our team. <br></br><br></br>
                  In June, our team had the opportunity to attend the <b>Molecular Machine Learning (MOML) Conference</b>. Here, we learned more about molecular dynamics and potential challenges we might encounter when using it ourselves in the dry lab. <br></br><br></br>
                </p>
                <DropdownSection title="Why Did Our Team Choose to Attend?">
                <p>
                  
                  Given that the dry lab team is using machine learning to model Spycatcher-Spytag at the molecular level, we were interested in how current technologies leverage machine learning to understand biomolecules and proteins.<br></br><br></br>
                  <b>Interesting Talks</b><br></br><br></br>
                  <i></i>Multimodal Representations for Contextual Biomolecular Analysis<br></br><br></br>
                  Smita Krishnaswamy – Associate Professor of Genetics and of Computer Science at Yale University<br></br><br></br>
                  Krishnaswamy’s talk discussed how biomolecules are represented in machine learning models. In this lecture, we learned about the 4 elements to consider when computationally modelling a biomolecule:<br></br><br></br>
                  <ul>
                    <li>Structure</li>
                    <li>Sequence</li>
                    <li>Biochemical properties</li>
                    <li>Context</li>
                  </ul>
                  This gave us guidance on what to consider when modelling Spycatcher/Spytag. We also learned about some of the issues with data in biology, such as data being noisy, high-dimensional, and predominantly unlabelled. These are causes of error or uncertainty we will have to account for as we develop the model. <br></br><br></br>
                  <b>The Next Generation of Boltz-1 Molecular Models</b><br></br><br></br>
                  Gabriele Corso – PhD student at the MIT Computer Science and Artificial Intelligence Laboratory<br></br><br></br>
                  Gabriele Corso’s talk discussed Boltz-2, an accurate affinity calculation predictor that predicts binding likelihood and affinity value. During this talk, we considered that Boltz-2 could be a possible tool we could use to predict the affinity of non-covalent bonds between Spycatcher and Spytag. However, we soon learned that this tool, along with many other molecular dynamics datasets, is not trained on covalent bonds. <br></br><br></br>
                  An Interesting Poster<br></br><br></br>
                  Computational Design of Peptide Binders for Cancer and Inflammation-associated Targets (Mohammadreza et al.)<br></br><br></br>
                  This project aimed to design agonist & antagonist binder peptides for various targets. In their research, they compared two different methods: a traditional workflow and AI generative tools. For the artificial intelligence approach, they used machine learning to generate peptide backbones, sequences based on protein structure of the peptide backbone, and predict binding affinity. At the MOML conference, we spoke with the project lead to learn more about how machine learning models predict binding affinity. Our questions centred on how feasible it would be to predict the binding affinity between mutated versions of Spycatcher/Spytag. We learned that covalent bonds, such as the bond between Spycatcher and Spytag, are complicated to model, and that most current methods cannot measure their affinity. This prompted us to shift the focus of our project from optimizing Spycatcher/Spytag binding affinity to optimizing protein stability.<br></br><br></br>
                  https://static.igem.wiki/teams/5556/hp/natalya-watson.webp 
                  As the work in the dry lab progressed and we began working with the GROMACS system, we reached out to PhD student Natalya Watson, who studies physics at Concordia University. Natalya continued to serve as a primary point of contact for our dry lab team as we progressed with implementing molecular dynamics into the project. Through multiple consultations, she provided guidance on navigating the GROMACS platform and worked with us to properly set the system's parameters. Natalya helped us troubleshoot, overcome roadblocks, and pivot to new ideas when necessary<br></br><br></br>
                  https://static.igem.wiki/teams/5556/hp/midsummer-meeting-dry-lab.webp
                  At a midsummer meeting with the team's advisors, we received feedback to make the Cohera more cohesive across both the dry and wet labs. They suggested developing a stronger connection between either our wet lab and dry lab work or between the dry lab and the applications of Cohera in the real world. Our first idea to address this concern was to test mutations developed in the dry lab as an alternative for modelling with molecular dynamics. However, with limited time and resources, we quickly realized this wouldn’t be an option. To implement this feedback into our project, we decided to expand the scope of the dry lab work to include generating mutations that would improve the fitness of the protein complex in three different environments, one for each use case of our system.<br></br><br></br>
                </p>
              </DropdownSection>
              </div>

              {/* Subheading 1 using DropdownSection */}
              <DropdownSection title="Subheading">
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur. Excepteur sint
                  occaecat cupidatat non proident, sunt in culpa qui officia
                  deserunt mollit anim id est laborum.
                </p>
              </DropdownSection>

              {/* Biomanufacturing Section */}
              <div id="heading2-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  Biomanufacturing
                </h2>
              </div>
              <div style={styles.separator}></div>

              <p style={styles.paragraph}>
                placeholder
              </p>

              {/* Subheading for Biomanufacturing */}
              <DropdownSection title="Subheading">
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur. Excepteur sint
                  occaecat cupidatat non proident, sunt in culpa qui officia
                  deserunt mollit anim id est laborum.
                </p>
              </DropdownSection>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
