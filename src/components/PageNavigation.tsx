import { useState, useEffect } from "react";

interface SubHeading {
  id: string;
  title: string;
}

interface Heading {
  id: string;
  title: string;
  subHeadings?: SubHeading[];
}

interface PageNavigationProps {
  headings: Heading[];
}

export function PageNavigation({ headings }: PageNavigationProps) {
  const [activeSection, setActiveSection] = useState<string>('');
  const [hoveredHeading, setHoveredHeading] = useState<string>('');

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      // Collect all section IDs (headings and subheadings)
      const allSections: string[] = [];
      headings.forEach(heading => {
        if (heading.subHeadings) {
          heading.subHeadings.forEach(sub => allSections.push(sub.id));
        }
        allSections.push(heading.id);
      });

      const scrollPosition = window.scrollY + 200; // Offset for better detection

      for (const sectionId of allSections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          const elementTop = window.scrollY + rect.top;
          const elementBottom = elementTop + element.offsetHeight;

          if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener('scroll', handleScroll);
  }, [headings]);

  const BubbleSVG = ({ active = false }: { active?: boolean }) => (
    <svg width="33" height="27" viewBox="0 0 33 27" fill="none" xmlns="http://www.w3.org/2000/svg">
      {active ? (
        <>
          <circle cx="12" cy="11" r="11" fill="#6288E7"/>
          <circle cx="27" cy="21" r="6" fill="#A8BDF4"/>
          <circle cx="10" cy="4" r="4" fill="#A8BDF4"/>
          <circle cx="3" cy="24" r="3" fill="#5375CB"/>
        </>
      ) : (
        <>
          <circle cx="12" cy="11" r="11" fill="#FFAE00"/>
          <circle cx="27" cy="21" r="6" fill="#FFD477"/>
          <circle cx="10" cy="4" r="4" fill="#FFD477"/>
          <circle cx="3" cy="24" r="3" fill="#E69D00"/>
        </>
      )}
    </svg>
  );

  const isHeadingActive = (heading: Heading) => {
    if (activeSection === heading.id) return true;
    if (heading.subHeadings) {
      return heading.subHeadings.some(sub => sub.id === activeSection);
    }
    return false;
  };

  const shouldShowSubHeadings = (heading: Heading) => {
    return isHeadingActive(heading) || 
           hoveredHeading === heading.id ||
           (heading.subHeadings && heading.subHeadings.some(sub => sub.id === activeSection));
  };

  return (
    <div className="col-lg-3">
      <div style={{ position: 'sticky', top: '100px', marginTop: '40px' }}>
        <div>
          {headings.map((heading) => (
            <div key={heading.id}>
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  color: isHeadingActive(heading) ? '#121212' : 'rgba(43, 16, 16, 0.70)', 
                  marginBottom: '20px',
                  cursor: 'pointer'
                }}
                onClick={() => scrollToSection(heading.id)}
                onMouseEnter={() => setHoveredHeading(heading.id)}
                onMouseLeave={() => setHoveredHeading('')}
              >
                <BubbleSVG active={isHeadingActive(heading)} />
                <h5 style={{ margin: 0, marginLeft: '10px' }}>{heading.title}</h5>
              </div>
              
              {heading.subHeadings && shouldShowSubHeadings(heading) && (
                <div style={{ marginLeft: '20px' }}>
                  {heading.subHeadings.map((subHeading) => (
                    <div 
                      key={subHeading.id}
                      style={{ 
                        color: activeSection === subHeading.id ? '#121212' : 'rgba(43, 16, 16, 0.70)', 
                        cursor: 'pointer', 
                        marginBottom: '10px',
                        fontSize: '18px'
                      }}
                      onClick={() => scrollToSection(subHeading.id)}
                    >
                      {subHeading.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
