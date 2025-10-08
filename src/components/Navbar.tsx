import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import BootstrapNavbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Pages from "../pages.ts";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showFullMenu, setShowFullMenu] = useState(false);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFullMenu = () => {
    setShowFullMenu(!showFullMenu);
  };

  const closeFullMenu = () => {
    setShowFullMenu(false);
    setHoveredSection(null);
  };

  const handleBubbleHover = (sectionName: string) => {
    setHoveredSection(sectionName);
  };

  const handleCentralLeave = () => {
    setHoveredSection(null);
  };

  const getSectionItems = (sectionName: string) => {
    const section = Pages.find(page => page.name === sectionName);
    if (section && "folder" in section && section.folder) {
      return section.folder;
    }
    return [];
  };

  const pages = Pages.filter(item => item.name !== "Home" && item.name !== undefined).map((item, pageIndex) => {
    if ("folder" in item && item.folder) {
      const folderItems = item.folder.map((subpage, subpageIndex) => {
        if (subpage.path) {
          return (
            <NavDropdown.Item
              key={`subpage-${pageIndex}-${subpageIndex}`}
              as={Link}
              to={subpage.path}
              onClick={closeFullMenu}
            >
              {subpage.name}
            </NavDropdown.Item>
          );
        }
      });
      return (
        <NavDropdown
          key={`page-${pageIndex}`}
          title={item.name}
          id={`page-${pageIndex}`}
        >
          {folderItems}
        </NavDropdown>
      );
    } else if ("path" in item && item.path) {
      return (
        <Nav.Link key={`page-${pageIndex}`} as={Link} to={item.path} onClick={closeFullMenu}>
          {item.name}
        </Nav.Link>
      );
    }
  });

  return (
    <>
      <BootstrapNavbar 
        expand="lg" 
        className={`custom-navbar ${isScrolled ? 'navbar-hidden' : ''}`} 
        fixed="top"
      >
        {!isScrolled && (
          <Container>
            <BootstrapNavbar.Brand className="navbar-brand-custom" style={{ marginLeft: '-50px' }}>
              <Link to="/">
                <img 
                  src="https://static.igem.wiki/teams/5556/home/logo.webp"
                  alt="Team Logo"
                  className="navbar-logo"
                  style={{ height: '60px', width: 'auto' }}
                />
              </Link>
            </BootstrapNavbar.Brand>
            <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
            <BootstrapNavbar.Collapse id="basic-navbar-nav">
              <Nav className="navbar-nav-custom">{pages}</Nav>
            </BootstrapNavbar.Collapse>
          </Container>
        )}
      </BootstrapNavbar>

      {/* Menu Button with Image - appears when scrolled OR when full menu is open */}
      {(isScrolled || showFullMenu) && (
        <button 
          className="menu-button" 
          onClick={toggleFullMenu}
          aria-label="Open menu"
        >
          <img 
            src="https://static.igem.wiki/teams/5556/home/bubbles.webp"
            alt="Menu" 
            className="menu-icon"
          />
        </button>
      )}

      {/* Full Page Menu Overlay */}
      {showFullMenu && (
        <div className="full-page-menu">
          <button className="close-menu-button" onClick={closeFullMenu}>×</button>
          <div className="menu-content">
            <div className="central-content" onMouseLeave={handleCentralLeave}>
              {hoveredSection ? (
                <div className="section-navigation">
                  <div className="section-items">
                    {getSectionItems(hoveredSection).map((item, index) => (
                      <Link 
                        key={index}
                        to={item.path || '#'} 
                        className="section-item"
                        onClick={closeFullMenu}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link to="/" className="central-logo" onClick={closeFullMenu}>
                  <img 
                    src="https://static.igem.wiki/teams/5556/vscodepublic/cohera.webp"
                    alt="Team Logo"
                  />
                </Link>
              )}
            </div>
            <div className="menu-items">
              {/* Project Bubble */}
              <Link 
                to="/description" 
                className="menu-bubble bubble-project"
                onClick={closeFullMenu}
                onMouseEnter={() => handleBubbleHover("Project")}
              >
                <span className="menu-bubble-text">Project</span>
              </Link>
      
              {/* Human Practices Bubble */}
              <Link 
                to="/human-practices" 
                className="menu-bubble bubble-human-practices"
                onClick={closeFullMenu}
                onMouseEnter={() => handleBubbleHover("Human Practices")}
              >
                <span className="menu-bubble-text">Human<br/>Practices</span>
              </Link>
      
              {/* Wet Lab Bubble */}
              <Link 
                to="/design" 
                className="menu-bubble bubble-wet-lab"
                onClick={closeFullMenu}
                onMouseEnter={() => handleBubbleHover("Wet Lab")}
              >
                <span className="menu-bubble-text">Wet Lab</span>
              </Link>
      
              {/* Dry Lab Bubble */}
              <Link 
                to="/model" 
                className="menu-bubble bubble-dry-lab"
                onClick={closeFullMenu}
                onMouseEnter={() => handleBubbleHover("Dry Lab")}
              >
                <span className="menu-bubble-text">Dry Lab</span>
              </Link>
      
              {/* Team Bubble */}
              <Link 
                to="/team" 
                className="menu-bubble bubble-team"
                onClick={closeFullMenu}
                onMouseEnter={() => handleBubbleHover("Team")}
              >
                <span className="menu-bubble-text">Team</span>
              </Link>
      
              {/* Small decorative bubbles */}
              <div className="menu-bubble bubble-small"></div>
              <div className="menu-bubble bubble-small-2"></div>
              <div className="menu-bubble bubble-small-3"></div>
              <div className="menu-bubble bubble-small-4"></div>
              <div className="menu-bubble bubble-med"></div>
              <div className="menu-bubble bubble-med2"></div>
              <div className="menu-bubble bubble-small-5"></div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
