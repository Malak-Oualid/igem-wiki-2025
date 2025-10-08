import { PageNavigation } from '../components/PageNavigation';

export function Judging() {
  // Navigation structure for medals
  const navigation = [
    {
      id: 'bronze-medal',
      title: 'Bronze Medal',
      subHeadings: []
    },
    {
      id: 'silver-medal', 
      title: 'Silver Medal',
      subHeadings: []
    },
    {
      id: 'gold-medal',
      title: 'Gold Medal',
      subHeadings: []
    }
  ];

  // Medal data structure
  const medalData = {
    bronze: {
      requirements: [
        {
          category: 'Competition Deliverables',
          items: [
          <>
            <p><a href="https://2025.igem.wiki/mcgill"className="custom-link">Wiki</a></p>
            <p><a href="https://video.igem.org/w/rQJo2DUqE5PbNML11kXUTr"className="custom-link">Project Promotion Video</a></p>
            <p>Presentation Video</p>
            <p>Judging Form</p>
            <p>Judging Session</p>
          </>
          ]
        },
        {
          category: 'Project Attributions',
          text: 'Find the summaries of each member’s work in different parts of the project on the Attributions Page. This page outlines how each member contributed to our project.',
          learnMore: <a href="https://2025.igem.wiki/mcgill/attributions"className="custom-link">Attributions</a>
        },
        {
          category: 'Project Description',
          text: 'Refer to the Project Description Page to learn about the importance of the problem we are tackling, our proposed solution, and impacts.',
          learnMore: <a href="https://2025.igem.wiki/mcgill/description"className="custom-link">Project Description</a>
        },
        {
          category: 'Contribution',
          text: 'Our team has made contributions to the iGEM and synthetic biology community through special awards, collaborations with teams, and synthetic-biology-centered events with the Montreal Community, across Canada, and worldwide.',
          learnMore: <a href="https://2025.igem.wiki/mcgill/contribution"className="custom-link">Contribution</a>
        }
      ]
    },
    silver: {
      requirements: [
        {
          category: 'Engineering Success',
          text:'On our Engineering Page you can find the iterations of DBTL cycles we went through as we documented our progress. The page showcases success in several workflows and problems we overcame as we developed our project.',
          learnMore: <a href="https://2025.igem.wiki/mcgill/engineering"className="custom-link">Engineering Success</a>
        },
        
        {
          category: 'Human Practices',
          text: 'Our Integrated Human Practices page guides you through the steps we took to ensure our three project applications are responsible. Through numerous consultations, reflective moments, a debate on bioethics, and other landmarks, we implemented feedback and considerations from a variety of perspectives.  ',
          learnMore: <a href="https://2025.igem.wiki/mcgill/human-practices"className="custom-link">Human Practices</a>
        }
      ]
    },
    gold: {
      requirements: [
        ,
        {
          category: 'Engineering Biology - Part Collection:',
          text: 'Our Part Collection highlights the components we engineered to build a modular cell–cell adhesion tool. This toolbox enables expression of SpyCatcher and SpyTag on the membranes of both E. coli and S. cerevisiae, and incorporates reversibility through a TEV recognition site paired with a membrane-expressed protease. Together, these parts create a versatile adhesion mechanism that is both strong and reversible, opening possibilities for a wide range of applications',
          learnMore: <a href="https://2025.igem.wiki/mcgill/parts"className="custom-link">Part Collection</a>
        },
        {
          category: 'Engineering Biology - Modelling:',
          text: 'Visit the Modelling page to discover CoheraTune, a modular pipeline that integrates machine learning and molecular dynamics to design and validate mutant SpyCatcher and SpyTag proteins with enhanced fitness and stability. Using CoheraTune we assess which mutated proteins are best-suited for each application.',
          learnMore: <a href="https://2025.igem.wiki/mcgill/model"className="custom-link">Model</a>
        },
        {
          category: 'Specialization',
          text: 'A human centered approach is vital in any innovative design. Our Integrated Human practices page examines a diverse array of perspectives in each of our three applications, biomanufacturing, environment, and health. Through numerous consultations about the design of the project, ethics, environmental implications, and more we aimed to ensure our project is responsible from the first design to the implementation.',
          learnMore: <a href="https://2025.igem.wiki/mcgill/human-practices"className="custom-link">Integrated Human Practices</a>
        },
        {
          category: 'Excellence in Synthetic Biology',
          items: [
            'Our team demonstrates excellence in bioengineering through a human-centered approach that guides both the design and implementation of our project. We have achieved remarkable progress in both the wet lab and dry lab, developing and modeling a versatile biological engineering tool with broad potential applications across biomanufacturing, health, and environmental sustainability.',
            'In biomanufacturing, our tool enhances cell–cell adhesion to increase yields in synthetic natural rubber production. In health, it can improve the retention of beneficial microbes in the gut, offering new possibilities for treating conditions such as colorectal cancer. In the environmental sector, our approach accelerates the formation of microalgal–bacterial granular sludge, improving the efficiency of wastewater treatment. These represent only a few of the many directions our technology could take.',
            'Beyond technical innovation, we also prioritized bioethical reflection and social awareness. We examined the ethical considerations of synthetic rubber production, the lived experiences of patients with gut diseases, and the environmental implications of wastewater management. This holistic perspective allowed us to appreciate the complexity of each challenge and ensure our work contributes meaningfully to a better world.',
          ]
        },
      ]
    }
  };

  // Style objects
  const styles = {
    pageContainer: {
      display: 'flex',
      minHeight: '100vh',
      fontFamily: 'Onest, Arial, sans-serif'
    },
    contentArea: {
      flex: 1,
      padding: '2rem',
      marginLeft: '5rem',
      width: '100%'
    },
    title: {
      fontSize: '3.5rem',
      fontWeight: 'bold',
      color: '#374D82',
      marginBottom: '2rem',
      textAlign: 'center' as const
    },
    sectionContainer: {
      marginBottom: '3rem'
    },
    sectionHeading: {
      color: '#121212',
      fontFamily: 'Open Sans',
      fontSize: '2.8125rem',
      fontStyle: 'normal',
      fontWeight: 700,
      lineHeight: 'normal',
      marginBottom: '1.5rem',
      borderBottom: '3px solid #374D82',
      paddingBottom: '0.5rem'
    },
    requirementTable: {
      width: '100%',
      borderCollapse: 'collapse' as const,
      marginTop: '1rem',
      backgroundColor: 'white',
      borderRadius: '10px',
      overflow: 'hidden',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
    },
    tableCell: {
      padding: '1rem',
      borderBottom: '1px solid #dee2e6',
      verticalAlign: 'top' as const
    },
    categoryCell: {
      backgroundColor: '#f8f9fa',
      fontWeight: 'bold',
      color: '#374D82',
      width: '30%'
    },
    deliverablesList: {
      listStyle: 'none',
      padding: 0,
      margin: 0
    },
    deliverableItem: {
      padding: '0.25rem 0',
      color: '#374D82'
    },
    learnMoreLink: {
      color: '#F4A261',
      textDecoration: 'none',
      fontWeight: 'bold'
    }
  };

  const renderRequirementTable = (requirements: any[]) => (
    <table style={styles.requirementTable}>
      <tbody>
        {requirements.map((req, index) => (
          <tr key={index}>
            <td style={{...styles.tableCell, ...styles.categoryCell}}>
              {req.category}
            </td>
            <td style={styles.tableCell}>
              {req.items ? (
                <ul style={styles.deliverablesList}>
                  {req.items.map((item: string, itemIndex: number) => (
                    <li key={itemIndex} style={styles.deliverableItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <div>
                  {req.text && (
                    <p style={{margin: '0 0 0.5rem 0', color: '#374D82', lineHeight: '1.4'}}>
                      {req.text}
                    </p>
                  )}
                  {req.learnMore && (
                    <span>
                      Learn more: <a href="#" style={styles.learnMoreLink}>{req.learnMore}</a>
                    </span>
                  )}
                </div>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <div style={styles.pageContainer}>
      <PageNavigation headings={navigation} />
      
      <div style={styles.contentArea}>
    
        
        {/* Bronze Medal Section */}
        <div id="bronze-medal" style={styles.sectionContainer}>
          <h2 style={styles.sectionHeading}>Bronze Medal Criteria</h2>
          {renderRequirementTable(medalData.bronze.requirements)}
        </div>
        

        {/* Silver Medal Section */}
        <div id="silver-medal" style={styles.sectionContainer}>  
          <h2 style={styles.sectionHeading}>Silver Medal Criteria</h2>
          {renderRequirementTable(medalData.silver.requirements)}
        </div>

        {/* Gold Medal Section */}
        <div id="gold-medal" style={styles.sectionContainer}>
          <h2 style={styles.sectionHeading}>Gold Medal Criteria</h2>
          {renderRequirementTable(medalData.gold.requirements)}
        </div>
      </div>
    </div>
  );
}
