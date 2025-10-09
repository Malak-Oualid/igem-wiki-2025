import { DescriptionBox } from "../components/DescriptionBox";
import { DropdownSection } from "../components/DropdownSection";
import { PageNavigation } from "../components/PageNavigation";
import { SectionHeader } from "../components/SectionHeader";

export function Internal() {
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
      id: "Study Report",
      title: "Study Report",
      subHeadings: [],
    },
    {
      id: "Calls To Action",
      title: "Calls To Action",
      subHeadings: [
        { id: 'Further Investigation of Financial Barriers by the iGEM Organization', title: 'Further Investigation of Financial Barriers by the iGEM Organization' },
        { id: 'Providing Equitable Competition Fees', title: 'Providing Equitable Competition Fees' },
        { id: 'Expanding Financial Aid Opportunities', title: 'Expanding Financial Aid Opportunities' },
        { id: 'Introducing iGEM-wide Sponsorship Databases and Expanding Current Resources', title: 'Introducing iGEM-wide Sponsorship Databases and Expanding Current Resources' },
        { id: 'Making Distribution Kit Resources Optional', title: 'Making Distribution Kit Resources Optional' },
        { id: 'Introducing Opportunities for iGEM Course Credit', title: 'Introducing Opportunities for iGEM Course Credit' },
        { id: 'Distributing PI Team Support Guidelines', title: 'Distributing PI Team Support Guidelines' },
        { id: 'Introducing an iGEM Direct Team Communication System', title: 'Introducing an iGEM Direct Team Communication System' },
        { id: 'Further Investigation of Language Barriers by the iGEM organization', title: 'Further Investigation of Language Barriers by the iGEM organization' },
        { id: 'Providing Opportunities to Present Competition Deliverables in the UN Languages', title: 'Providing Opportunities to Present Competition Deliverables in the UN Languages' },
        { id: 'Providing Judging Sessions in the UN Languages', title: 'Providing Judging Sessions in the UN Languages' },
        { id: 'Translating the iGEM Website and Other Online Resources', title: 'Translating the iGEM Website and Other Online Resources' },
      ],
    },
    {
      id: "Guidlines to Conducting an Ethical Study",
      title: "Guidlines to Conducting an Ethical Study",
      subHeadings: [],
    },
    {
      id: "Supplementary Materials",
      title: "Supplementary Materials",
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
            background: "#A8BDF4",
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
            Financial, Institutional and Language Barriers
          </h2>
        </div>
      </div>

      <DescriptionBox>
      One of iGEM’s main goals is to ensure equitable access to synthetic biology— this is what the Inclusivity Special Prize is all about. However, our team began to realize an area where diversity, equity and inclusion in STEM may still be overlooked: within the iGEM community itself. Through our own personal experiences, anecdotes heard at Jamboree, and our preliminary research, we identified 3 key areas that need further investigation. 
      <br/>
      <br/>
      This year, we conducted an iGEM-wide survey on financial, institutional, and language barriers within the iGEM community to determine their impact on team performance at the iGEM Grand Jamboree. Then, we analyzed our findings and wrote 12 Calls to Action for the iGEM community and organization to help address the barriers we uncovered. Finally, we documented our work and created a handbook for future iGEM teams looking to conduct their own iGEM-wide surveys in an ethical and impactful way.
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
          We recognized three potential equity gaps relating to team performance:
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
            src="https://static.igem.wiki/teams/5556/inclusivity/survey/money-hands.webp"
            alt="money hands"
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
            Financial barriers may play a large role in the scope of projects that iGEM teams can achieve, subsequently impacting competitiveness at Jamboree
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
            Institutional barriers, including internal funding, lab access and PI support, may further impact an iGEM team’s success
          </h3>
        </div>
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
            src="https://static.igem.wiki/teams/5556/inclusivity/survey/lang-boxes.webp"
            alt="language bubbles"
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
            Language barriers may impact teams’ ability to communicate their findings at Jamboree, despite the impressiveness of their work
          </h3>
        </div>
      </div>
      
        <SectionHeader title="Our Initiatives" color="#121212" />
      
      <div className="row">
        {/* Sidebar Navigation */}
        <PageNavigation headings={navigationHeadings} />

        {/* Main Content */}
        <div className="col-lg-9">
              <p style={styles.paragraph}>
            <span style={{ color: "#374D82", fontWeight: "bold", fontSize: 35 }}>Key Findings:</span>
            <br/>
            <br/>
            <span style={{ color: "#FF844F", fontWeight: "bold", fontSize: 35 }}>Financial</span>
            <br/>
            <ul>
              <li>The primary source of team funding was internal, rather than from external sponsorship</li>
              <li>Country GDP was not a conclusive indicator of iGEM team success</li>
              <li>The average internal funding of teams that were nominated for at least one special prize was over $10 000 more than those who received no special prize nominations.</li>
            </ul>
            <span style={{ color: "#7A9EFB", fontWeight: "bold", fontSize: 35 }}>Institutional</span>
            <br/>
            <ul>
              <li>Institutional financial support varied from $0 USD to $46000 USD, with three teams reporting zero internal funding, representing a clear financial inequity</li>
              <li>The majority of teams listed more than one lab access limitation, and rated their lab environment as less than excellent.</li>
              <li>Only half of teams received institutional credit for iGEM work</li>
            </ul>
            <span style={{ color: "#FF7D97", fontWeight: "bold", fontSize: 35
              
             }}>Language</span>
            <ul>
              <li>Over half of the teams self-report language barriers impacting their performance</li>
              <li>Of the non-English first-language teams, over half of team members, on average, did not feel confident using English for iGEM tasks, such as wiki writing and presenting at Jamboree.</li>
              <li>On average, 33% of team members whose first language was not English reported the need for an external translator at the Grand Jamboree.</li>
            </ul>
          </p>
          {/* Heading Section */}
          <div id="Study Report" style={styles.headingContainer}>
            <h2 style={styles.heading}>
            Study Report           </h2>
          </div>
          <div style={styles.separator}></div>
            <p style={styles.paragraph}>
            To learn more about the results of the study read the report below:
            </p>
          <embed src="https://static.igem.wiki/teams/5556/inclusivity/survey/investigating-financial-institutional-and-language-barriers-faced-by-undergraduate-igem-teams.pdf" type="application/pdf" width="100%" height="600px" title="Embedded PDF Document" />
          
          {/* Heading Section */}
          <div id="Calls To Action" style={styles.headingContainer}>
            <h2 style={styles.heading}>
            Calls To Action           </h2>
          </div>
          <div style={styles.separator}></div>
            <p style={styles.paragraph}>
            Using the data collected above, we created 12 Calls to Action with concrete proposals and resources to make iGEM more inclusive for all.
            </p>
            <img src="https://static.igem.wiki/teams/5556/inclusivity/survey/call-to-action.webp" 
            alt="Calls to action graphic" style={{ width: "60rem" }}>
            </img>
            <p style={styles.paragraph}>
              <span style={{ color: "#FF844F", fontWeight: "bold", fontSize: 40 }}>Financial</span>
              <br/>
              <br/>
              <DropdownSection title="Further Investigation of Financial Barriers by the iGEM Organization">
            <div id="Further Investigation of Financial Barriers by the iGEM Organization">
              <p>
                A key preliminary trend shown by the study was that funding differs vastly across iGEM teams, namely due to institutional support, but also for a variety of other reasons that should be further explored, including country GDP and national educational investment. Another metric we weren’t able to explore fully was the relationship between geographical location and travel costs, which may also factor into financial inequity. There is only so much one iGEM team can elucidate on these issues through external research. To ensure all teams can participate fully in the iGEM competition and bring their ideas to life, we call upon iGEM HQ to explore these financial barriers from an internal standpoint.              </p>
            </div>
          </DropdownSection>
          <DropdownSection title="Providing Equitable Competition Fees">
            <div id="Providing Equitable Competition Fees">
              <p>
                Our survey showed that 11 out of 24 teams received between $0 and $11,500 USD from their institutions, with three teams out of 24 reporting zero internal funding, representing a clear financial barrier. In fact, statements collected from the survey show that many iGEM teams consider competition fees to be outside their funding bandwidth. On the other side, 3 out of 24 teams received between $34500 and $46000 USD from their institutions, which puts them at a clear advantage competition-wise.
              <br/>
              <br/>
              Teams that receive less funding may have to devote more of their time to securing funding before they can begin lab work. If they cannot secure sufficient funding from external sources, the scope of their project may be significantly limited, or they may have to limit team participation at Jamboree, as opposed to teams that receive more funding. Our results also show a preliminary trend between internal funding and performance. The average internal funding of teams that were nominated for at least one special prize was over $10 000 more than those who received no special prize nominations. While conclusions can’t be directly drawn without surveying a larger sample size, these findings provide sufficient evidence of financial inequity that should be further addressed. To the best of the organization’s abilities, we call upon iGEM to consider implementing equitable competition fees to iGEM teams on the basis of financial need.
              </p>
            </div>
          </DropdownSection>
          <DropdownSection title="Expanding Financial Aid Opportunities">
            <div id="Expanding Financial Aid Opportunities">
              <p>
                iGEM does not currently provide any financial aid opportunities to teams facing financial disparities. As of 2024, they are no longer providing opportunities to apply for the Team Impact Grant <a href="https://competition.igem.org/sponsorships/impact-grant">(link)</a>, which gave 90 $2500 scholarships to iGEM teams with impactful but technically ambitious projects requiring more financial support. To the best of the organization’s abilities, we call upon iGEM to consider expanding financial aid opportunities, including reimplementing the Impact Grant and providing other opportunities to receive funding on the basis of financial need.
              </p>
            </div>
          </DropdownSection>
          <DropdownSection title="Introducing iGEM-wide Sponsorship Databases and Expanding Current Resources">
            <div id="Introducing iGEM-wide Sponsorship Databases and Expanding Current Resources">
              <p>
                Currently, iGEM provides a budgeting and fundraising guide for iGEM teams <a href="https://competition.igem.org/about/fundraising">(link)</a> to consult throughout the iGEM competition cycle. They recommend seeking sponsorship from academic institutions, local or state government, corporations, iGEM alumni groups and crowdfunding. They further provide resources for securing funding from iGEM-associated sponsors. We think this is a great start, especially for teams who receive little to no funding from their institutions and must rely on external funding. As such, we call upon the iGEM community to work together to build a more extensive list of grants and sponsors, on a regional and national basis.
              </p>
            </div>
          </DropdownSection>
          <DropdownSection title="Making Distribution Kit Resources Optional">
            <div id="Making Distribution Kit Resources Optional">
              <p>
                We recognize that the distribution kits given to each team represent large costs for the iGEM organization, as covered by registration fees. However, while these kits are useful to an extent, they contain a lot of DNA and other synthetic biology resources that may not all be used by iGEM teams. To prevent the waste of resources and reduce overall registration costs, it could be beneficial to implement an option for teams to select and deselect any of the distribution kit resources as needed for each project. While this may introduce more work for the iGEM organization, it may help reduce costs overall, especially for individual teams who can’t necessarily afford the high registration fees, as highlighted by the survey. As such, we call upon iGEM to consider allowing teams to opt-out of certain distribution kit resources in order to reduce their registration fees. 
              </p>
            </div>
          </DropdownSection>
              <span style={{ color: "#7A9EFB", fontWeight: "bold", fontSize: 40 }}>Institutional/ Opportunity</span>
              <br/>
              <br/>
              <DropdownSection title="Introducing Opportunities for iGEM Course Credit">
            <div id="Introducing Opportunities for iGEM Course Credit">
              <p>
                One major finding of our survey was that many teams—almost half of the teams surveyed—receive course credit for their work with iGEM. While future work needs to be done to correlate this institutional benefit with iGEM performance, we reasonably expect this to be an advantage, given that it is an incentive for students to stay involved and put their best work into their iGEM project. While we are not certain what relationship the iGEM organization holds with the institutions represented at competition, we hope to explore this connection further. We call upon the iGEM community to investigate opportunities to implement credit for iGEM, whether this be through institutional outreach, or by providing resources for students on how to start these discussions at their own institutions. 
              </p>
            </div>
          </DropdownSection>
          <DropdownSection title="Distributing PI Team Support Guidelines">
            <div id="Distributing PI Team Support Guidelines">
              <p>
              Some of the testimonies collected in the survey highlighted the importance of PI support in an iGEM project. Often, PIs want to provide support, but are unaware of how best to get involved or how best to mentor their iGEM team. As of now, iGEM has a global PI network 
               <a href="https://community.igem.org/projects/global-pi-hub">(link)</a>, that serves as a hub for iGEM PIs to come together and share resources and experiences on running an iGEM team. We believe that this initiative can be further expanded. We call upon iGEM to compile these resources and experiences into a handbook that can be sent to PIs upon registering their iGEM team.              </p>
            </div>
          </DropdownSection>
    
              <span style={{ color: "#FFB940", fontWeight: "bold",fontSize: 40}}>iGEM Outreach</span>
              <br/>
              <br/>
              <DropdownSection title="Introducing an iGEM Direct Team Communication System">
            <div id="Introducing an iGEM Direct Team Communication System">
              <p>
                One of the issues we had when reaching out to iGEM teams for our study was a lack of a standard team communication system. While many teams had emails provided on their wikis from past years, many of these emails were no longer valid (due to shifts in leadership, etc.), and many teams did not provide an email whatsoever, given that email is not frequently used in many regions where iGEM teams are located. We then turned to the official iGEM Slack. However, we received little participation in this way due to the sheer volume of messages sent out through these channels and the lack of a direct messaging system that could reach iGEM team leads. Thus, we call upon the iGEM organization to implement, to the best of their abilities, an up-to-date, direct messaging platform where current iGEM leads can communicate effectively.
              </p>
              </div>
              </DropdownSection>
              <span style={{ color: "#FF7D97", fontWeight: "bold", fontSize: 40 }}>Language</span>
              <br/>
              <br/>
            <DropdownSection title="Further Investigation of Language Barriers by the iGEM organization">
            <div id="Further Investigation of Language Barriers by the iGEM organization">
              <p>
                Given that our survey sample was quite small, there remains much work to be done in identifying language barriers within the iGEM community. Our study shows some preliminary results, which are strengthened by testimonials from iGEM teams of diverse backgrounds; however, more research should be conducted to determine the extent to which language barriers impact team performance at the Jamboree, as our results were not throughout enough to provide conclusive evidence. Thus, we call upon the iGEM organization to further investigate language barriers and their relation to team performance at the Grand Jamboree, to ensure the equitable judging of iGEM projects.
              </p>
            </div>
          </DropdownSection>
          <DropdownSection title="Providing Opportunities to Present Competition Deliverables in the UN Languages">
            <div id="Providing Opportunities to Present Competition Deliverables in the UN Languages">
              <p>
                Another key finding of our study was the presence of language barriers within the iGEM community, as expected in an international competition. With more than half of the study participants reporting language barriers throughout the iGEM competition that may affect team performance, the all-English nature of the competition remains a DEI issue. Many teams reported being unable to communicate effectively with other iGEM teams because of language differences, which may impact their ability to collaborate on initiatives and projects throughout the competition cycle. Equally, out of the non-English first-language teams, on average, over half of team members did not feel confident in their abilities to contribute to iGEM work, such as wiki writing and presenting, in English. Because all iGEM deliverables are required to be presented and submitted in English, this creates a significant potential inequity for teams whose first language is not English. Our findings further show that 91.7% of iGEM teams reported using one of the six official UN languages (Arabic, Chinese, English, French, Russian, or Spanish) as their primary working language. Thus, we call upon the iGEM organization to consider providing opportunities for competition deliverables to be presented in UN languages beyond English.
              </p>
            </div>
          </DropdownSection>
          <DropdownSection title="Providing Judging Sessions in the UN Languages">
            <div id="Providing Judging Sessions in the UN Languages">
              <p>
                We recognize that the iGEM judges all participate in the Jamboree voluntarily. However, since iGEM is an international competition, there remains potential for the selection of judges of multilingual and diverse language backgrounds, who could host judging sessions in non-English languages. Given the previous survey results, we call upon the iGEM organization to provide judging sessions in the UN languages (Arabic, Chinese, English, French, Russian, or Spanish), to the best of their hiring abilities. 
              </p>
            </div>
          </DropdownSection>
          <DropdownSection title="Translating the iGEM Website and Other Online Resources ">
            <div id="Translating the iGEM Website and Other Online Resources ">
              <p>
                We came upon the Translation Initiative <a href="https://community.igem.org/projects/translation-initiative">(link)</a> in our research for this study. This initiative includes a synthetic biology glossary translated into English, French, Spanish, Portuguese, Italian, German and Mandarin, containing key terms meant to homogenize the terminology used in synthetic biology. We think this is a great start in bridging language barriers within the scientific community, and that it should be expanded and promoted to more teams. Equally, we think it would be beneficial to translate the iGEM website, or at least important parts of it, to be accessible to more teams. One of the testimonies we received from our survey explained that the iGEM competition guidelines are confusing, and we think this confusion could be exacerbated by language barriers. Thus, we call upon the iGEM organization to translate key iGEM resources into non-English languages, or employ the help of online software/ AI to do so. 
              </p>
            </div>
          </DropdownSection>
            </p>
          {/* Heading Section */}
          <div id="Guidlines to Conducting an Ethical Study" style={styles.headingContainer}>
            <h2 style={styles.heading}>
            Guidlines to Conducting an Ethical Study           </h2>
          </div>
          <div style={styles.separator}></div>
            <p style={styles.paragraph}>
            Throughout the process of conducting a study on iGEM teams we learned a lot about how to conduct an impactful and ethical study. We created guidlines other teams can follow to conduct a study similar to ours in the future.
            </p>
            <embed src="https://static.igem.wiki/teams/5556/inclusivity/survey/handbook-ethical-survey.pdf" type="application/pdf" width="100%" height="600px" title="Embedded PDF Document" />
          {/* Heading Section */}
          <div id="Supplementary Materials" style={styles.headingContainer}>
            <h2 style={styles.heading}>
            Supplementary Materials           </h2>
          </div>
          <div style={styles.separator}></div>
            <p style={styles.paragraph}>
            Here you can find the survey we sent out to iGEM teams and the responses to the open ended question.
            </p>
            <embed src="https://static.igem.wiki/teams/5556/inclusivity/survey/inclusivity-wiki-5.pdf" type="application/pdf" width="100%" height="600px" title="Embedded PDF Document" />

            <embed src="https://static.igem.wiki/teams/5556/inclusivity/survey/inclusivity-wiki-4.pdf" type="application/pdf" width="100%" height="600px" title="Embedded PDF Document" />
            <p style={styles.paragraph}>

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
