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
    <footer className="pt-5 pb-5 footer py-5 mt-5 bg-dark text-white">
      <div className="container">
        <div className="row text-center">
          <div className="col-12">
            <h4 className="mb-3">Connect with Us</h4>
            <div className="social-icons mb-4">
              <a href="#" className="me-3">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="me-3">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="slider-container">
              <Slider {...sliderSettings}>
                <div className="rectangle-logo">
                  <img src="mcgill.png" alt="Sponsor 1" />
                </div>
                <div className="rectangle-logo">
                  <img src="mcgill.png" alt="Sponsor 2" />
                </div>
                <div className="rectangle-logo">
                  <img src="mcgill.png" alt="Sponsor 3" />
                </div>
                <div className="rectangle-logo">
                  <img src="mcgill.png" alt="Sponsor 4" />
                </div>
                <div className="rectangle-logo">
                  <img src="mcgill.png" alt="Sponsor 5" />
                </div>
                {/* Add more logos as needed */}
              </Slider>
            </div>
          </div>
        </div>
        <hr />
        <div className="row mt-4">
          <div className="col">
            <p className="mb-0">

              <small className="subfoot">
                © 2024 - Content on this site is licensed under a{" "}
                <a
                  
                  href="https://creativecommons.org/licenses/by/4.0/"
                  rel="license"
                >
                  Creative Commons Attribution 4.0 International license
                </a>
                .
              </small>
            </p>
            <p>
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