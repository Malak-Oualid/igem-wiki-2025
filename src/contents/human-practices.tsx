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
    "https://static.igem.wiki/teams/5556/hp/hp-stakeholders-collage.avif",
    "https://static.igem.wiki/teams/5556/hp/new-consultations-map.avif",
  ];

  const mapStats = [
    { number: "75 different stakeholders", text: "across 7 countries" },
    { number: "3 core applications", text: "and 1 shared vision" },
  ];
  // Define the navigation structure
  const navigationHeadings = [
    {
      id: "heading-section",
      title: "Project Origins",
    },
    {
      id: "heading2-section",
      title: "Gaining Traction",
    },
    {
      id: "heading3-section",
      title: "Integrating Human Practices in the Dry Lab",
    },
    {
      id: "heading4-section",
      title: "Integrating Human Practices in the Wet Lab",
    },
    {
      id: "heading5-section",
      title: "Healthcare Application",
    },
    {
      id: "heading6-section",
      title: "Manufacturing Application",
    },
    {
      id: "heading7-section",
      title: "Environment Application",
    },
    {
      id: "heading8-section",
      title: "Receiving Feedback",
    },

    {
      id: "heading9-section",
      title: "For a Better Future",
    },

    {
      id: "heading10-section",
      title: "Safety Outside the Lab",
    },

    {
      id: "heading11-section",
      title: "What's Next for Cohera?",
    },
    {
      id: "heading12-section",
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
              height: "52rem",
              //perspective: "1000px",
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
                    <SectionHeader title="Applications" color="#374D82" />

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

              <div id="heading2-section" style={styles.headingContainer}>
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

              <div id="heading3-section" style={styles.headingContainer}>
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
                    display: "block",
                    margin: "0 auto -20px auto",
                    flexShrink: 0,
                  }}
                /> <br></br><br></br>
                  To explore the potential for Protein Language Models to be integrated into our dry lab work, we spoke with McGill assistant professor, Dr. Yue Li. Dr. Li’s research focuses on developing machine learning approaches in the healthcare field. He contributed to our understanding of machine learning models that handle omics data and how our team could leverage these models to optimize Cohera. <br></br><br></br>
                  <img
                  src="https://static.igem.wiki/teams/5556/hp/meghanamunipalle-9222-1-871x1000.webp"
                  alt="Meghana Munipalle"
                  style={{
                    width: "224px",
                    height: "224px",
                    objectFit: "cover",
                    border: "4px solid #8FA8D3",
                    display: "block",
                    margin: "0 auto -20px auto",
                    flexShrink: 0,
                  }}
                  />
                  <br></br><br></br>
                  To further explore the use of molecular dynamics in the dry lab, we reached out to PhD student Meghana Munipalle as a follow-up to a preliminary consultation with McGill bioinformatics professor Dr. Coulomb Huntington. Meghana is in the biomedical engineering program at McGill and has expertise in computational modelling and molecular simulations.<b> Meghana pointed us towards the DRAC services</b>  for later use, given the size of our proteins and the computing resources available to our team. <br></br><br></br>
                  In June, our team had the opportunity to attend the <b>Molecular Machine Learning (MOML) Conference</b>. Here, we learned more about molecular dynamics and potential challenges we might encounter when using it ourselves in the dry lab. <br></br><br></br>
                </p>
                <DropdownSection title="Molecular Machine Learning (MOML) Conference">
                <p>
                  <b>Why Did We Choose to Attend?</b> <br></br>
                  Given that the dry lab team is using machine learning to model Spycatcher-Spytag at the molecular level, we were interested in how current technologies leverage machine learning to understand biomolecules and proteins.<br></br><br></br>
                  <b>Interesting Talks</b><br></br><br></br>
                  <i>Multimodal Representations for Contextual Biomolecular Analysis</i><br></br><br></br>
                  Smita Krishnaswamy – Associate Professor of Genetics and of Computer Science at Yale University<br></br><br></br>
                  Krishnaswamy’s talk discussed how biomolecules are represented in machine learning models. In this lecture, we learned about the 4 elements to consider when computationally modelling a biomolecule:<br></br><br></br>
                  <ul>
                    <li>Structure</li>
                    <li>Sequence</li>
                    <li>Biochemical properties</li>
                    <li>Context</li>
                  </ul>
                  This gave us guidance on what to consider when modelling Spycatcher/Spytag. We also learned about some of the issues with data in biology, such as data being noisy, high-dimensional, and predominantly unlabelled. <b>These are causes of error or uncertainty we will have to account for as we develop the model.</b> <br></br><br></br>
                  <i>The Next Generation of Boltz-1 Molecular Models</i><br></br><br></br>
                  Gabriele Corso – PhD student at the MIT Computer Science and Artificial Intelligence Laboratory<br></br><br></br>
                  Gabriele Corso’s talk discussed Boltz-2, an accurate affinity calculation predictor that predicts binding likelihood and affinity value. During this talk, we considered that Boltz-2 could be a possible tool we could use to predict the affinity of non-covalent bonds between Spycatcher and Spytag. <b>However, we soon learned that this tool, along with many other molecular dynamics datasets, is not trained on covalent bonds.</b> <br></br><br></br>
                  <b>An Interesting Poster</b><br></br><br></br>
                  <i>Computational Design of Peptide Binders for Cancer and Inflammation-associated Targets (Mohammadreza et al.)</i><br></br><br></br>
                  This project aimed to design agonist & antagonist binder peptides for various targets. In their research, they compared two different methods: a traditional workflow and AI generative tools. For the artificial intelligence approach, they used machine learning to generate peptide backbones, sequences based on protein structure of the peptide backbone, and predict binding affinity. At the MOML conference, we spoke with the <b>project lead to learn more about how machine learning models predict binding affinity</b>. Our questions centred on how feasible it would be to predict the binding affinity between mutated versions of Spycatcher/Spytag. We learned that <b>covalent bonds, such as the bond between Spycatcher and Spytag, are complicated to model</b>, and that most current methods cannot measure their affinity. This prompted us to shift the focus of our project from optimizing Spycatcher/Spytag binding affinity to optimizing protein stability.<br></br><br></br>
                </p>
              </DropdownSection>
              <p style={styles.paragraph}>
                <img
                  src="https://static.igem.wiki/teams/5556/hp/natalya-watson.webp"
                  alt="Natalya Watson"
                  style={{
                    width: "224px",
                    height: "224px",
                    objectFit: "cover",
                    border: "4px solid #8FA8D3",
                    display: "block",
                    margin: "0 auto -20px auto",
                    flexShrink: 0,
                  }}
                  />
                  <br></br><br></br>
                  As the work in the dry lab progressed and we began working with the GROMACS system, we reached out to PhD student Natalya Watson, who studies physics at Concordia University. Natalya continued to serve as a <b>primary point of contact for our dry lab team as we progressed with implementing molecular dynamics into the project.</b> Through multiple consultations, she provided guidance on navigating the GROMACS platform and worked with us to properly set the system's parameters. <b>Natalya helped us troubleshoot, overcome roadblocks, and pivot to new ideas when necessary.</b><br></br><br></br>
                  <img
                  src="https://static.igem.wiki/teams/5556/hp/midsummer-meeting-dry-lab.webp"
                  alt="Summer Meeting Dry Lab"
                  style={{
                    width: "400px",
                    height: "224px",
                    objectFit: "cover",
                    border: "4px solid #8FA8D3",
                    display: "block",
                    margin: "0 auto -20px auto",
                    flexShrink: 0,
                  }}
                  />
                  <br></br><br></br>
                  At a midsummer meeting with the team's advisors, we received feedback to make the Cohera more cohesive across both the dry and wet labs. They suggested developing a stronger connection between either our wet lab and dry lab work or between the dry lab and the applications of Cohera in the real world. Our first idea to address this concern was to test mutations developed in the dry lab as an alternative for modelling with molecular dynamics. However, with limited time and resources, we quickly realized this wouldn’t be an option. <b>To implement this feedback into our project, we decided to expand the scope of the dry lab work to include generating mutations that would improve the fitness of the protein complex in three different environments, one for each use case of our system.</b><br></br><br></br>
              </p>
              </div>

              {/* Wet Lab Section */}
              <div className="col-lg-9"></div>
              <div id="heading4-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  Integrating Human Practices in the Wet Lab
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
                <div style={{
                width: "100%",
                height: "33vh",
                display: "flex",
                flexDirection: "row",
                alignItems: "stretch",
                justifyContent: "center",
                margin: "3em 0em 2em 0em",
                }}
              >
              <img src="https://static.igem.wiki/teams/5556/hp/em-conference.webp" alt="Electron Microscopy Conference 1" style={{maxWidth: "34rem", maxHeight: "20rem", margin: "0em 2em", border: "4px solid #8FA8D3",}}></img>
              <img src="https://static.igem.wiki/teams/5556/hp/em-conference-3.webp" alt="Electron Microscopy Conference 2" style={{maxWidth: "34rem", maxHeight: "20rem",  margin: "0em 2em", border: "4px solid #8FA8D3"}}></img>
              <img src="https://static.igem.wiki/teams/5556/hp/em-conference-2-min.webp" alt="Electron Microscopy Conference 3" style={{maxWidth: "34rem", maxHeight: "20rem", margin: "0em 2em", border: "4px solid #8FA8D3"}}></img>
              </div>
              <p style={styles.paragraph}>
                
                Our wet lab work was continually shaped by Human Practices input, ensuring that our experimental approaches were safe, well-planned, and that we were able to effectively troubleshoot when we encountered roadblocks in the lab.<br></br><br></br>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Wet Lab Safety, Training, and Waste Management</span><br></br><br></br>
                Under the guidance of Xavier Elisseeff, Dr. Yulemi Gonzalez Quesada, and Felipe Perez, we received training in safe wet lab practices. This included the proper use of Bunsen burners, restrictions on handling dangerous chemicals, and protocols for managing hazardous and biohazardous waste. We also underwent EHS and WHMIS safety training, reinforcing best practices for risk management in the lab.<br></br><br></br>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Weekly Guidance and Protocol Support</span><br></br><br></br>
                From June through September, our graduate advisor Lee Marie attended weekly meetings with our team, providing ongoing feedback on our progress in the wet lab. Our second graduate advisor, Dustin Myskiw, also supported us in refining and executing our first successful protein purification protocol of the summer. <br></br><br></br>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Consultation with Biosafety Risk Analysts at the Public Health Agency of Canada</span><br></br><br></br>
                While our consultation with employees at the Public Health Agency of Canada primarily focused on safety outside of the lab, we also discussed safe practices for the work we’d be conducting with yeast later in the summer. They highlighted that <b>sporulation of the yeast under stress would likely be the primary biosafety concern for any microorganisms we’d be working with in the wet lab. In response, we carefully reviewed our yeast growth conditions, confirmed that our protocols did not induce sporulation, and validated this with our graduate advisors, who confirmed that the strain we were using was safe under the chosen conditions.</b><br></br><br></br>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Confocal Microscopy Training and Image Analysis</span><br></br><br></br>
                For downstream characterization, graduate students Gala Montiel Rubies and Narvada Bhurosah provided our wet lab team members with confocal microscopy training, including training on best practices for imaging live microbes. We later consulted Dr. Joel Ryan, who supported us with troubleshooting and advanced image analysis, further strengthening our ability to collect and interpret our experimental results. <br></br><br></br>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Electron Microscopy</span><br></br><br></br>
                After meeting with team advisors in the spring, we were encouraged to explore electron microscopy for the visualization and validation of our ‘clicked microbes’ system later down the line.<br></br><br></br>
                Lacking a team member with a strong background in electron microscopy, we knew we’d have to seek the advice of those well-established in the field. With this in mind, a team advisor recommended we register for the 2025 Summer School on Electron Microscopy Techniques hosted by McGill University.<br></br><br></br>
                Our goals entering this conference included learning more about the different types of electron microscopy and their various applications, while also establishing contact with those who use or manage the electron microscopy facilities here at McGill.<br></br><br></br>
              </p>
              {/* Subheading for Wetlab */}
              <DropdownSection title="Electron Microscopy Conference">
                <p>
                  <b>Day 1</b><br></br><br></br>
                  Quote of the day:<br></br><br></br>
                  “Il faut être patient en microscopie”<br></br>
                  <i>-Dr. Nadi Braidy, Université de Sherbrooke</i><br></br><br></br>
                  On the first day of the conference, we learned about various electron microscopy techniques, including TEM (Transmission Electron Microscopy), SEM (Scanning Electron Microscopy), TOMO (Electron Tomography), and FIB-SEM (Focused Ion Beam-Scanning Electron Microscopy), at an introductory level. While many of the speakers focused on material science applications of electron microscopy, we were able to identify that FIB-SEM would likely be the best approach for imaging a biological sample such as our own. We also learned how crucial, yet time-consuming, the preparation of samples for electron microscopy can be. This raised some concerns about the feasibility of using electron microscopy to image a sample of the Cohera project.<br></br><br></br>
                  <b>Day 2</b><br></br><br></br>
                  Quote of the day:<br></br><br></br>
                  “Microscopists have the pleasure of viewing the world in an entirely different way. The world is truly beautiful on many different scales.”<br></br>
                  <i>-Dr. Byron Gates, University of Washington</i><br></br><br></br>
                  On day two, we dove more in-depth into the world of electron microscopy. We were particularly excited to attend a lecture hosted by Dr. Natalie Reznikov, titled "The Principles and Applications of FIB-SEM in the Biosciences," and to witness the subsequent live demonstration of FIB-SEM imaging of a biological sample. After her lecture, we spoke with Dr. Reznikov to learn more about her work and enquire about the feasibility of imaging our sample using FIB-SEM. While she noted that she herself would be unable to help with this project within our timeframe, she suggested we reach out to the Electron Microscopy Facility Manager, Dr. Stephen Kelly Sears.<br></br><br></br>
                  <b>Day 3</b><br></br><br></br>
                  Quote of the day:<br></br><br></br>
                  <i>“Electron microscopy is about the people here today- together we find support in a connected network”</i><br></br>
                  -Dr. Audrey Moores, McGill University<br></br><br></br>
                  The three-day conference concluded with a fascinating hands-on workshop on image analysis and a guided tour of McGill’s electron microscopy facilities. These final activities provided us with the opportunity to apply the knowledge we had gained over the past few days and to begin planning the concrete work within the field of electron microscopy that we aim to undertake for the Cohera project.
                </p>
              </DropdownSection>
              <p style={styles.paragraph}>
                As we began obtaining wet lab results in September, we sought to close the loop on insights gained at the electron microscopy conference in June. To do this, we met with Dr. Kelly Sears and his team at the McGill Facility for Electron Microscopy Research. Together, we planned training for several of our wet lab members so they would be prepared to use the McGill electron microscopy facilities to image our system following the iGEM competition in November or December.
              </p>
              </div>

              {/* Health Application */}
              <div className="col-lg-9"></div>
              <div id="heading5-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  What Good is a Tool if there's No One to Use it?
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
                As our idea for adhered microbes took form, we realized we would need to heed our advisor’s advice and find a compelling answer to the <b>question of why</b> we were developing this new foundational advances tool. <br></br><br></br>
                Inspired by our conversation with Dr. Corrine Maurice, the lived experiences of one of our team members, promising new research published by scientists at WashU, and in consultation with many others, we found our first case study for applying our project to the real world:<br></br><br></br>
                <b>Within the health plaza, Cohera can improve the retention of gastrointestinal therapeutics.</b> <br></br><br></br>
                Since developing this idea, our HP team has worked hard to ensure it aligns with both ethical best practices and the real-world needs of the communities it is designed to serve.<br></br><br></br>
                Click <a href="https://2025.igem.wiki/mcgill/hp-gastrointestinal-therapeutic" className="custom-link"> here</a> to learn more about Human Practices work specific to this application. 
              </p>
              </div>


               {/* Biomanufacturing Application */}
              <div className="col-lg-9"></div>
              <div id="heading6-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  From Healthcare to Biomanufacturing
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
                Inspired by the research field of our principal investigator, Dr. Codruta Ignea and through collaborative brainstorming sessions, our team developed a second case study for the real-world application of Cohera: <br></br><br></br>
                <b>Within the manufacturing plaza, Cohera can facilitate the split-pathway biosynthesis of complex compounds, such as natural rubber.</b><br></br><br></br>
                From here, our HP team has worked to ensure that Cohera’s biomanufacturing application aligns with industrial, environmental, and human needs. <br></br><br></br>
                Click <a href="https://2025.igem.wiki/mcgill/hp-natural-rubber-biomanufacturing" className="custom-link"> here</a> to learn more about Human Practices work specific to this application. 
              </p>
              </div>


              {/* Expanding Cohera's Reach */}
              <div className="col-lg-9"></div>
              <div id="heading7-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  Expanding Cohera's Reach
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
                Motivated by feedback from advisors that we should not limit our scope to just two applications for Cohera, we began to explore a third system use case:<br></br><br></br>
                Within the environmental plaza, Cohera can revolutionize biological wastewater treatment.<br></br><br></br>
                Working under a tight timeline until the jamboree, our team has strived to ensure Cohera meets the needs of key stakeholders in wastewater treatment, particularly those closest to home. <br></br><br></br>
                Click <a href="https://2025.igem.wiki/mcgill/hp-wastewater-treatment" className="custom-link"> here</a> to learn more about Human Practices work specific to this application. 
              </p>
              </div>


               {/* Receiving Feedback */}
              <div className="col-lg-9"></div>
              <div id="heading8-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  Receiving Feedback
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
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Great Canadian Meetup</span><br></br><br></br>
                <img
                  src="https://static.igem.wiki/teams/5556/hp/gcm.webp"
                  alt="Great Canadian Meetup"
                  style={{
                    width: "400px",
                    height: "224px",
                    objectFit: "cover",
                    border: "4px solid #8FA8D3",
                    display: "block",
                    margin: "0 auto -20px auto",
                    flexShrink: 0,
                  }}
                  />
                <br></br><br></br>
                As one of the organizing teams of the 2025 Great Canadian Meetup, we helped create a space where iGEM teams from across Canada could connect, collaborate, and exchange feedback. Following our pitch, judges highlighted the strength of Cohera’s wide application potential and the integration of Human Practices in supporting our lab work. They urged us to push forward in the coming months to achieve more results in the wet lab and to refine our presentation of the system for a broader audience.<br></br><br></br>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>BoxOne Partnership</span><br></br><br></br>
                <img
                  src="https://static.igem.wiki/teams/5556/hp/box-one.webp"
                  alt="Box One"
                  style={{
                    width: "400px",
                    height: "224px",
                    objectFit: "cover",
                    border: "4px solid #8FA8D3",
                    display: "block",
                    margin: "0 auto -20px auto",
                    flexShrink: 0,
                  }}
                  />
                
                <br></br><br></br>
                Through an ongoing mentorship program with BoxOne Ventures, an early-stage investment firm based in Montreal, we had the opportunity to present twice to investment manager Felicity Myer. Her feedback focused on sharpening the way we frame and communicate our project. In October, we are scheduled to meet with a core team at BoxOne Ventures to explore roadmapping strategies for scaling Cohera and preparing it for real-world deployment.<br></br><br></br>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>McGill Engineering SURE Program Poster Presentation</span><br></br><br></br>
                <img
                  src="https://static.igem.wiki/teams/5556/hp/sure-posters-full-photo.webp"
                  alt="SURE posters"
                  style={{
                    width: "400px",
                    height: "224px",
                    objectFit: "cover",
                    border: "4px solid #8FA8D3",
                    display: "block",
                    margin: "0 auto -20px auto",
                    flexShrink: 0,
                  }}
                  />
                <br></br><br></br>
                At the end of August, our team presented four posters at the McGill Engineering SURE Program poster day, where professors, graduate students, and other undergraduates provided feedback on our project. We were honoured to receive a SURE Prize for our poster, “Covalent Reinforcement of Algal–Bacterial Granules for Wastewater Treatment,” which showcased the wastewater application of Cohera.
              </p>
              </div>
                
                {/* Receiving Feedback */}
              <div className="col-lg-9"></div>
              <div id="heading9-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  For a Better Future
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
                <img
                  src="https://static.igem.wiki/teams/5556/hp/sdgs.webp"
                  alt="Sustainable Development Goals"
                  style={{
                    width: "500px",
                    height: "300px",
                    objectFit: "cover",
                    border: "4px solid #8FA8D3",
                    display: "block",
                    margin: "0 auto -20px auto",
                    flexShrink: 0,
                  }}
                  />
                  <br></br><br></br>
                  The 2030 Agenda for Sustainable Development, adopted by every UN Member State in 2015, serves as a shared blueprint for prosperity, peace, and sustainability for the people and the planet. It’s centred around 17 Sustainable Development Goals, or SDGs, which serve as a call to action for all countries, regardless of their current stage of development. The UN recognizes that these goals are deeply intertwined, with any progress in one category being a step forward toward a better future. <br></br><br></br>
                  Unfortunately, progress in these 17 SDGs has been incredibly varied. While some have experienced some positive advancement, progress for many others has stagnated or even regressed in their targets. At our current pace, we are on track to reach only 18% of the outlined goals by 2030. <a href="https://www.weforum.org/stories/2025/09/sdg-progress-report-2025/" className="custom-link"> [1].</a> <br></br><br></br>
                  McGill iGEM strongly believes that synthetic biology has a place in the fight to put these goals back on track for 2030. However, if we do not work to consider the implications our ideas may have on the world’s development and success, we are less likely to make progress. We hope that this analysis of our project’s implications on the UN’s SDGs will encourage other teams to strongly consider their project’s potential impact and more consciously design their project for the world’s needs. <br></br><br></br>
                  
                  
                
                  <DropdownSection title="SDG 3: Good Health and Wellbeing">
                <p>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Therapeutic Application: </span><br></br><br></br>
                Colorectal cancer continues to be one of the most common forms of cancer in the world. In 2024 alone, it was estimated that up to 25,200 Canadians would be diagnosed with the disease, which encompasses 10% of all cancer diagnoses in the nation. The net 5-year survival rate after a diagnosis hovers around 66% in Canada, which is a harrowing percentage. <a href="https://cancer.ca/en/cancer-information/cancer-types/colorectal/statistics" className="custom-link"> [2].</a> This highlights a clear need for a more effective approach to treating this disease. <br></br><br></br>
                We considered SDG-3’s Target 3.4.1, which aims to reduce deaths due to chronic diseases, such as cancer, as the basis for our live microbial therapy. Our method seeks to be both less invasive than the current therapeutic method and much less expensive than experimental methods. We hope that the introduction of our novel therapy will help increase accessibility to colorectal cancer treatment and reduce the heavy burden current treatments impose on their patients. <br></br><br></br>
                 <span style={{ color: "#374D82", fontWeight: "bold" }}>Bioremediation Application:  </span><br></br><br></br>
                The World Health Organization prioritizes clean and safe drinking water as one of its key objectives in enhancing global health. The organization recognizes that hundreds of millions of people only have access to heavily polluted or contaminated water. Agricultural and industrial wastewater often contains high levels of arsenic, fluoride, and lead, all of which are well-known contributors to various diseases and disorders.<a href="https://sac-isc.gc.ca/eng/1506514143353/1533317130660" className="custom-link"> [3]</a><br></br><br></br>
                SDG3, by Target 3.9.2, aims to reduce the “mortality rate attributed to unsafe water, unsafe sanitation and lack of hygiene” as a component to reducing worldwide deaths due to pollution and contamination of the natural environment by untreated water. By applying our design to algal bioremediation of wastewater, we aim to introduce a cost-effective and sustainable method of wastewater treatment to these communities worldwide, bringing them one step closer to realizing this goal. <br></br><br></br>

                </p>
              </DropdownSection>

               <DropdownSection title="SDG 6: Clean Water and Sanitation">
                <p>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Bioremediation Application: </span><br></br><br></br>
                Many nations worldwide struggle to maintain clean sources of drinking water for their citizens. Our World in Data reports that more than 25% of people lack access to a safe drinking source. This risk factor alone causes more than 1 million deaths a year, with a majority of mortalities occurring in lower-income nations. <a href="https://sac-isc.gc.ca/eng/1506514143353/1533317130660" className="custom-link"> [4].</a>
                Under SDG6’s Target 6.3.1, which aims to improve the “proportion of domestic and industrial wastewater flows safely treated, ” we anticipate our algal bioremediation application could make it easier for many of these lower-income nations to provide sustainable wastewater treatment to their citizens. The design prioritizes cost and efficiency in anticipation of this need, and the usage of a biological source may be easier than more chemical-intensive methods to manage. 
                </p>
              </DropdownSection>

               <DropdownSection title="SDG 9: Industry, Innovation, and Infrastructure">
                <p>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Biomanufacturing Application: </span><br></br><br></br>
                Modern-day natural rubber production is heavily reliant on agricultural production, a common economic driver in less developed nations. However, the agricultural economy in these nations is often subject to a variety of environmental and human rights abuses. This issue was heavily researched by both sides in McGill iGEM’s Bioethics debate and more thoroughly discussed in with consultations with Nyuma Bondi and Johnathan Kaufman. <br></br><br></br>
                On the other hand, the bioreactor-mediated biomanufacturing market is concentrated in developed nations and accounts for a relatively small portion of the global market, currently valued at only 5.56 billion USD. However, the market is expected to grow by 7.1% annually and continues to grow strongly in Eastern Asia and North America. <a href="https://www.mordorintelligence.com/industry-reports/bioreactor-market" className="custom-link"> [7].</a><br></br><br></br>
                The introduction of this technology could create a boon for the further industrialization of natural rubber production, which would directly improve Target 9.2’s emphasis on sustainable industrialization. The usage and development of bioreactors in mass industrial production continues to be a highly regulated and technological process, which would aid Target 9.5’s focus on advancing scientific research and development worldwide.
                </p>
              </DropdownSection>

               <DropdownSection title="SDG 10: Reduced Inequalities">
                <p>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Therapeutic Application: </span><br></br><br></br>
                As mentioned in SDG3, more experimental colorectal cancer therapies, which can be much less invasive, can run over $600,000 in specialized centers. <a href="https://doi.org/10.1080/10428194.2025.2518440" className="custom-link"> [8].</a> It is known that residents in lower-income areas are more likely to suffer worse outcomes in cancer cases due to a lack of access to screening or treatment. This leads to a clear inequality in healthcare outcomes due to a lack of access and high costs, both issues we kept in mind when developing our oncologic application.<br></br><br></br>
                SDG10 prioritizes reducing inequality in Target 10.2, which specifically aims to “empower and promote the social, economic and political inclusion of all.” Our project focuses on the economic aspect of this target by alleviating the financial burden on those affected by colorectal cancer. 
                </p>
              </DropdownSection>

               <DropdownSection title="SDG 12: Responsible Consumption and Production">
                <p>
                 <span style={{ color: "#374D82", fontWeight: "bold" }}>Biomanufacturing Application:  </span><br></br><br></br>
                As of 2018, global rubber production consumed 10 million hectares of arable land and 149 billion litres of freshwater, both of which are resources that many nations are struggling to manage. The rubber tree cultivation cycle is also responsible for 65.15 CO2-eq tons per hectare, which is a massive addition to the greenhouse effect <a href="https://doi.org/10.1016/j.indcrop.2024.120350" className="custom-link"> [9]</a>. The environmental impacts of large-scale plantation farming also extend beyond just the rubber itself, with large-scale agricultural water pollution, deforestation, and habitat destruction common to these developments. <br></br><br></br>
                Bioreactors, on the other hand, do not exert any of these environmental impacts. Therefore, the switch from farm to bioreactor would aid Target 12.2’s focus on sustainable consumption of natural resources, Target 12.4’s management of chemicals and wastes, and Target 12.5’s emphasis on waste reduction. 
                </p>
              </DropdownSection>

               <DropdownSection title="SDG 13: Climate Action">
                <p>
                 <span style={{ color: "#374D82", fontWeight: "bold" }}>Biomanufacturing Application:  </span><br></br><br></br>
                A primary driver behind climate change originates in the consistent contribution of greenhouse gases to Earth’s atmosphere. As mentioned in SDG 12, our bioreactor-mediated design for manufacturing natural rubber would be a welcome step away from the heavy carbon dioxide emissions that current rubber methods exhibit. With the introduction of this design, we hope nations will continue to encourage climate-friendly methods of industrialization and steer away from fossil-fuel-driven methods. Therefore, we anticipate our project will help to advance Target 13.2.2’s indicator for reducing greenhouse gas emissions and Target 13.2’s general mission to “integrate climate change measures into national policies, strategies and planning.”
                </p>
              </DropdownSection>
              <DropdownSection title="SDG 14: Life Below Water">
                <p>
                 <span style={{ color: "#374D82", fontWeight: "bold" }}>Bioremediation Application:  </span><br></br><br></br>
                Up to 80% of global wastewater is discharged into the environment with little to no treatment, posing a significant environmental risk to all aquatic ecosystems. Wastewater can easily pollute crucial watersheds through surface runoff, direct and treated discharge, and groundwater infiltration. Wastewater pollution is a direct contributor to eutrophication, habitat destruction, and marine ecosystem collapse. <a href="https://reefresilience.org/wastewater-pollution-introduction/" className="custom-link"> [10].</a><br></br><br></br>
                Through the use of algae, our technology aims to reduce the investment necessary for these communities to institute wastewater treatment. Any method to reduce wastewater pollution would be a massive help for this planet’s various aquatic regions. This would be a direct improvement to Target 14.1’s goal to “prevent and significantly reduce marine pollution of all kinds and 14.5’s benchmark to “conserve at least 10 per cent of coastal and marine areas.”

                </p>
              </DropdownSection>
              <DropdownSection title="SDG 15: Life on Land">
                <p>
                 <span style={{ color: "#374D82", fontWeight: "bold" }}>Bioremediation Application:  </span><br></br><br></br>
                For many of the same reasons mentioned in SDG 14, any reduction in wastewater pollution at a global scale will be a significant improvement to the health of terrestrial ecosystems. We anticipate that our technology will be able to positively contribute to Target 15.5’s goal to reduce “degradation of natural habitats” and 15.1’s more general conservation goals for terrestrial ecosystems. <br></br><br></br>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Biomanufacturing Application:  </span><br></br><br></br>
                For many of the same reasons mentioned in SDG12, switching to a more environmentally sustainable method of natural rubber production would largely decrease the impact of large-scale plantations on the terrestrial environment. By reducing the amount of deforestation and habitat destruction required for rubber farming, our technology would benefit Target 15.5’s goal to reduce habitat destruction and biodiversity loss, as well as 15.1, which encompasses more general conservation goals, in a manner similar to our bioremediation application.
                </p>
              </DropdownSection>
              <DropdownSection title="SDG 17: Partnerships for the Goals">
                <p>
                 <span style={{ color: "#374D82", fontWeight: "bold" }}>Collaboration:  </span><br></br><br></br>
                The UN, as a diverse but unified body, heralds collaboration as its central principle. McGill iGEM has exemplified this quality through its work in organizing the Great Canadian Meetup alongside uOttawa iGEM, Guelph iGEM, and iGEM Outaouais, as well as a collaboration with the Concordia iGEM team to create a blueprint for a joint team project. 
                </p>
              </DropdownSection>
              </p>
              </div>

              {/* Safety Outside the Lab */}
              <div className="col-lg-9"></div>
              <div id="heading10-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  Safety Outside the Lab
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
                <b>“At a time when science plays such a powerful role in the life of society, when the destiny of the whole of mankind may hinge on the results of scientific research, it is incumbent on all scientists to be fully conscious of that role, and conduct themselves accordingly.”</b><br></br>
                <i>— Joseph Rotblat, Physicist and Nobel Peace Prize Winner</i><br></br><br></br>
                Scientific discovery and social responsibility are inseparable. Guided by this principle, our team made it a priority to ensure that the safety of the Cohera project extends beyond the laboratory, <b>protecting the well-being of all individuals and communities our work may touch.</b><br></br><br></br>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Dual Use Analysis for the Cohera System  </span><br></br><br></br>
                As part of our safety and security work, we took a step back from our project to ask: could someone use our system for nefarious purposes?<br></br><br></br>
                To explore this, we met with biosafety analyst Jennifer Mihowich and scientific evaluator Dr. Christian Bellehumeur from the Public Health Agency of Canada. Mihowich, who has also served on the iGEM Safety and Security Committee, provided valuable insight into dual-use considerations within an iGEM context. She directed us to the Decision Tree for Dual Use Potential in the Life Sciences, a structured resource to help research teams decide whether their project may have dual use potential. <br></br><br></br>
                <img
                  src="https://static.igem.wiki/teams/5556/hp/decision-tree.webp"
                  alt="Decision Tree"
                  style={{
                    width: "800px",
                    height: "auto",
                    objectFit: "cover",
                    border: "4px solid #8FA8D3",
                    display: "block",
                    margin: "0 auto -20px auto",
                    flexShrink: 0,
                  }}
                  />
                  <br></br><br></br>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Application-Based Safety Considerations:</span><br></br><br></br>
                For each of the three primary use cases of our system, we evaluated the potential for harm within their specific contexts. To do so, we engaged with both experts and individuals with lived experience, examining possible environmental, health-related, and sociological risks. These conversations guided us in advancing our research responsibly while anticipating and mitigating unintended consequences, before sharing it more broadly.<br></br><br></br>
                You can read more about the safety considerations explored in this branch of our Human Practices work on each of the three application pages. <br></br><br></br>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Integrating the Perspectives of Vulnerable Populations in iGEM Research: A Best Practices Report</span><br></br><br></br>
                While planning how to integrate patient perspectives into the human-health area of our research, we recognized both the importance of including these voices and the challenges of doing so responsibly. Patients are a group we identified as a vulnerable population, and we were mindful of how to approach these conversations in an ethical and sensitive manner. At the same time, we found few resources available to guide iGEM teams in this area.<br></br><br></br>
                To address this gap, we developed a framework to guide our own process and documented it as a resource for future teams seeking to integrate the perspectives of vulnerable populations into their projects.<br></br><br></br>
                </p>
                <div style={{display: "flex", flexDirection: "column", alignItems: "center", margin: "2em 0"}}>
                <div style={{width: "100%", maxWidth: "600px"}}> 
                <embed
                src="https://static.igem.wiki/teams/5556/hp/integrated-perspectives-compressed.pdf"
                type="application/pdf"
                width="100%"
                height="850px"
                style={{border: "1px solid #ccc", borderRadius: "8px"}}
                />
                </div>
                </div>
                <p style={styles.paragraph}>
                <span style={{ color: "#374D82", fontWeight: "bold" }}>Bioethics Debating to Address Ethical Dilemmas in iGEM Projects</span><br></br><br></br>
                After recognizing that the rubber application of our system could potentially harm labourers in the rubber industry, we hosted an internal bioethics debate to carefully examine the ethical concerns and brainstorm ways our team could move forward responsibly with this application of Cohera.<br></br><br></br>
                We documented this process of reviewing ethical concerns in a debate format below as a resource for future iGEM teams seeking structured ways to reflect on and address ethical dilemmas in their own projects. 
                </p>
                <div style={{display: "flex", flexDirection: "column", alignItems: "center", margin: "2em 0"}}>
                <div style={{width: "100%", maxWidth: "600px"}}> 
                
                <embed
                src="https://static.igem.wiki/teams/5556/hp/hosting-debates-on-bioethical-issues-in-igem-1-merged.pdf"
                type="application/pdf"
                width="100%"
                height="850px"
                style={{border: "1px solid #ccc", borderRadius: "8px"}}
                />
                </div>
                </div>
              </div>

              {/* Safety Outside the Lab */}
              <div className="col-lg-9"></div>
              <div id="heading11-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  What's Next for Cohera?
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
              The Cohera project and our vision for the future will not end at the iGEM Jamboree. To help ensure a successful transition out of iGEM and into the real world, we’ve developed an implementation plan that documents our next steps forward. <br></br><br></br>
              </p>
              <div style={{display: "flex", flexDirection: "column", alignItems: "center", margin: "2em 0"}}>
                <div style={{width: "100%", maxWidth: "600px"}}> 
                
                <embed
                src="https://static.igem.wiki/teams/5556/hp/implementation-plan-merged.pdf"
                type="application/pdf"
                width="100%"
                height="900px"
                style={{border: "1px solid #ccc", borderRadius: "8px"}}
                />
                </div>
                </div>
              <p style={styles.paragraph}>
              A final step in this iteration of our journey will be a meeting with team alumni, team advisors, and key consultants who have shaped our progress on October 23rd.<br></br><br></br>
              Finally, we would love for you to be a part of the Cohera story. Come join us in person at the Grand Jamboree for either of our two live stage talks:<br></br><br></br>
              <i>Cohera: A New Foundation For Engineered Cell-Cell Adhesion</i><br></br><br></br>
              <i>Bottom-Up Human Practices: The Challenge of Doing Good Human Practices Work as a Foundation Advances Team</i><br></br><br></br>
              We can’t wait to hear your perspectives! 
              </p>
              </div>
              <div id="heading12-section" style={styles.headingContainer}>
                <h2
                  style={{
                    ...styles.heading,
                    fontSize: "2.5rem",
                    fontWeight: "bold",
                  }}
                >
                  References
                </h2>
              </div>
              <div style={styles.separator}></div>
              <p style={styles.paragraph}>
              [1]&emsp;A. Willige, “Five years to go: Are we on track to meet the sustainable development goals?,” World Economic Forum, Sep. 12, 2012. <a href="https://www.weforum.org/stories/2025/09/sdg-progress-report-2025/" className="custom-link"> https://www.weforum.org/stories/2025/09/sdg-progress-report-2025/</a> (accessed Sep. 25, 2025).<br></br>
              [2]&emsp;C. C. S. / S. C. Du Cancer, “Colorectal Cancer Statistics,” Canadian Cancer Society, May 01, 2024. <a href="https://cancer.ca/en/cancer-information/cancer-types/colorectal/statistics" className="custom-link"> https://cancer.ca/en/cancer-information/cancer-types/colorectal/statistics/</a>. <br></br>
              [4]&emsp;Government of Canada; Indigenous Services Canada, “Ending Long-term Drinking Water Advisories,” Aug. 29, 2025. <a href="https://sac-isc.gc.ca/eng/1506514143353/1533317130660" className="custom-link"> https://sac-isc.gc.ca/eng/1506514143353/1533317130660</a><br></br>
              [5]&emsp;“Topic: Rubber Industry Worldwide,” Statista, Nov. 28, 2024. <a href="https://www.statista.com/topics/3268/rubber/#editorsPicks" className="custom-link"> https://www.statista.com/topics/3268/rubber/#editorsPicks</a><br></br>
              [6]&emsp;Wikipedia contributors, “List of Countries by GDP (Nominal) - Wikipedia,” Sep. 18, 2025. <a href="https://en.wikipedia.org/wiki/List_of_countries_by_GDP_(nominal)" className="custom-link"> https://en.wikipedia.org/wiki/List_of_countries_by_GDP_(nominal)</a><br></br>
              [7]&emsp;M. Intelligence, “Bioreactors Market Size, Share & Growth | Global Industry Analysis, 2030,” Mordor Intelligence, Jun. 05, 2025. <a href="https://www.mordorintelligence.com/industry-reports/bioreactor-market" className="custom-link"> https://www.mordorintelligence.com/industry-reports/bioreactor-market</a><br></br>
              [8]&emsp;L. Masucci, J. Kuruvilla, B. Sander, A. Prica, W. W. L. Wong, and K. K. W. Chan, “Real-world healthcare costs for patients treated with chimeric antigen receptor T-cell therapy in Canada,” Leukemia & Lymphoma/Leukemia and Lymphoma, pp. 1–9, Jun. 2025, <a href="https://doi.org/10.1080/10428194.2025.2518440" className="custom-link"> doi: 10.1080/10428194.2025.2518440</a>.<br></br>
              [9]&emsp;“Environmental impacts associated with the life cycle of natural rubbers: A review and scientometric analysis,” ScienceDirect, vol. 224, Feb. 2025, [Online]. Available: <a href="https://doi.org/10.1016/j.indcrop.2024.120350" className="custom-link"> https://doi.org/10.1016/j.indcrop.2024.120350</a><br></br>
              [10]&emsp;“Wastewater Pollution Introduction | Reef Resilience Network.” <a href="https://reefresilience.org/wastewater-pollution-introduction/" className="custom-link"> https://reefresilience.org/wastewater-pollution-introduction/</a><br></br>
            </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
