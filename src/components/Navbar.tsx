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
  };

  const pages = Pages.filter(item => item.name !== "Home").map((item, pageIndex) => {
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
                  src="/mcgill/logo.png"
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

      {/* Menu Button with Image - appears when scrolled */}
      {isScrolled && (
        <button 
          className="menu-button" 
          onClick={toggleFullMenu}
          aria-label="Open menu"
        >
          <img 
            src="/mcgill/bubbles.png"
            alt="Menu" 
            className="menu-icon"
          />
        </button>
      )}

      {/* Full Page Menu Overlay */}
      {showFullMenu && (
        <div className="full-page-menu">
          <button 
            className="close-menu-button" 
            onClick={closeFullMenu}
            aria-label="Close menu"
          >
            ×
          </button>
          <div className="menu-content">
            <h2>Navigation</h2>
            <div className="menu-items">
              {Pages.filter(item => item.name !== "Home").map((item, pageIndex) => {
                if ("folder" in item && item.folder) {
                  return (
                    <div key={`menu-page-${pageIndex}`} className="menu-section">
                      <h3 className="menu-section-title">{item.name}</h3>
                      <div className="menu-subitems">
                        {item.folder.map((subpage, subpageIndex) => {
                          if (subpage.path) {
                            return (
                              <Link
                                key={`menu-subpage-${pageIndex}-${subpageIndex}`}
                                to={subpage.path}
                                className="menu-link"
                                onClick={closeFullMenu}
                              >
                                {subpage.name}
                              </Link>
                            );
                          }
                        })}
                      </div>
                    </div>
                  );
                } else if ("path" in item && item.path) {
                  return (
                    <Link 
                      key={`menu-page-${pageIndex}`} 
                      to={item.path} 
                      className="menu-link main-link"
                      onClick={closeFullMenu}
                    >
                      {item.name}
                    </Link>
                  );
                }
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
