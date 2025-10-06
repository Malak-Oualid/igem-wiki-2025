import { stringToSlug } from "../utils";
import Slider from "react-slick"; // Import React Slick
import "slick-carousel/slick/slick.css"; // Import Slick CSS
import "slick-carousel/slick/slick-theme.css"; // Import Slick Theme CSS
import "../../styles/logos.css";

export function Footer() {
  const teamYear = import.meta.env.VITE_TEAM_YEAR;
  const teamName = import.meta.env.VITE_TEAM_NAME;
  const teamSlug = stringToSlug(teamName);

  // Settings for the slider
  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    arrows: false,
    centerMode: true,
    rows: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <footer className="pt-5 pb-5 footer py-5 mt-5">
      <div className="container">
        {/* Main footer content */}
        <div className="row align-items-start mb-4">
          {/* Left side - Logo and address */}
          <div className="col-md-8">
            <div className="d-flex align-items-center mb-3">
              <img 
                src="https://static.igem.wiki/teams/5556/home/igemlogo.webp" 
                alt="iGEM Logo" 
                style={{ height: '40px' }}
              />
            </div>
            <div className="footer-address">
              <p className="mb-1">845 Sherbrooke St W, Montreal, Quebec, Canada</p>
              <p className="mb-0">
                <i className="fas fa-envelope me-2"></i>
                <a href="mailto:igem@mcgilleus.ca">igem@mcgilleus.ca</a>
              </p>
            </div>
          </div>
          
          {/* Right side - Social media icons */}
          <div className="col-md-4 text-end">
            <div className="social-icons">
              <a href="https://www.youtube.com/@mcgilligem8261/videos" className="me-3">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="https://open.spotify.com/show/566xfBOfyIhNnNVNsjVHjz" className="me-3">
                <i className="fab fa-spotify"></i>
              </a>
              <a href="https://www.linkedin.com/company/igem-mcgill/posts/?feedView=all" className="me-3">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://www.instagram.com/igem.mcgill?utm_source=ig_web_button_share_sheet&igsh=MW1laDZsdHRrMTZyaw==" className="me-3">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://igem.org.mcgill.ca/">
                <i className="fas fa-globe"></i>
              </a>
            </div>
          </div>
        </div>
        
        {/* Sponsors slider */}
        <div className="row">
          <div className="col-12">
            <div className="slider-container">
              <Slider {...sliderSettings}>
                <div className="rectangle-logo">
                  <img src="https://static.igem.wiki/teams/5556/home/mcgill.webp" alt="Sponsor 1" />
                </div>
                <div className="rectangle-logo">
                  <img src="https://static.igem.wiki/teams/5556/home/mcgill.webp" alt="Sponsor 2" />
                </div>
                <div className="rectangle-logo">
                  <img src="https://static.igem.wiki/teams/5556/home/mcgill.webp" alt="Sponsor 3" />
                </div>
                <div className="rectangle-logo">
                  <img src="https://static.igem.wiki/teams/5556/home/mcgill.webp" alt="Sponsor 4" />
                </div>
                <div className="rectangle-logo">
                  <img src="https://static.igem.wiki/teams/5556/home/mcgill.webp" alt="Sponsor 5" />
                </div>
                {/* Add more logos as needed */}
              </Slider>
            </div>
          </div>
        </div>
        
        {/* Copyright and repository info */}
        <div className="row mt-4">
          <div className="col">
            <p className="mb-0 text-center">
              <small className="subfoot">
                © 2025 - Content on this site is licensed under a{" "}
                <a
                  href="https://creativecommons.org/licenses/by/4.0/"
                  rel="license"
                >
                  Creative Commons Attribution 4.0 International license
                </a>
                .
              </small>
            </p>
            <p className="mb-0 text-center">
              <small className="subfoot">
                The repository used to create this website is available at{" "}
                <a href={`https://gitlab.igem.org/${teamYear}/${teamSlug}`}>
                  gitlab.igem.org/{teamYear}/{teamSlug}
                </a>
                .
              </small>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}