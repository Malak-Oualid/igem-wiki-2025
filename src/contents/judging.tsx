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
            'Wiki',
            'Project Promotion Video',
            'Presentation Video',
            'Judging Form',
            'Judging Session'
          ]
        },
        {
          category: 'Project Attributions',
          text: 'Document all the work done by team members and external contributors.',
          learnMore: 'Attributions'
        },
        {
          category: 'Project Description',
          text: 'Provide a clear summary of your project goals and approach.',
          learnMore: 'Project Description'
        },
        {
          category: 'Contribution',
          text: 'Show how your work benefits the broader iGEM community.',
          learnMore: 'Contributions'
        }
      ]
    },
    silver: {
      requirements: [
        {
          category: 'Competition Deliverables',
          items: [
            'Wiki',
            'Project Promotion Video',
            'Presentation Video',
            'Judging Form',
            'Judging Session'
          ]
        },
        {
          category: 'Project Attributions',
          text: 'Document all the work done by team members and external contributors.',
          learnMore: 'Attributions'
        },
        {
          category: 'Project Description',
          text: 'Provide a clear summary of your project goals and approach.',
          learnMore: 'Project Description'
        },
        {
          category: 'Contribution',
          text: 'Show how your work benefits the broader iGEM community.',
          learnMore: 'Contributions'
        }
      ]
    },
    gold: {
      requirements: [
        {
          category: 'Competition Deliverables',
          items: [
            'Wiki',
            'Project Promotion Video',
            'Presentation Video',
            'Judging Form',
            'Judging Session'
          ]
        },
        {
          category: 'Project Attributions',
          text: 'Document all the work done by team members and external contributors.',
          learnMore: 'Attributions'
        },
        {
          category: 'Project Description',
          text: 'Provide a clear summary of your project goals and approach.',
          learnMore: 'Project Description'
        },
        {
          category: 'Contribution',
          text: 'Show how your work benefits the broader iGEM community.',
          learnMore: 'Contributions'
        }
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
