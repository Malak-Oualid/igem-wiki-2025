import "../../styles/engineering.css";

interface EngineeringHeroProps {
  title: string;
}

const EngineeringHero = ({ title }: EngineeringHeroProps) => {
  return (
    <div className="engineering-hero-wrapper">
      <h1 className="engineering-hero-title">{title}</h1>
      {/* Example SVG gear */}
      <svg
        className="engineering-gear-blue"
        width="80"
        height="80"
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="40"
          cy="40"
          r="30"
          stroke="#6A8DFF"
          strokeWidth="8"
          fill="none"
        />
        {/* Add gear teeth here for a more realistic look */}
      </svg>
      <svg
        className="engineering-gear-orange"
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="30"
          cy="30"
          r="22"
          stroke="#FFA726"
          strokeWidth="8"
          fill="none"
        />
      </svg>
      <div className="engineering-hero-circle" />
      {/* Placeholder for avatars */}
      {/* <img src="/path/to/avatar1.png" className="engineering-hero-avatar1" alt="Avatar 1" /> */}
      {/* <img src="/path/to/avatar2.png" className="engineering-hero-avatar2" alt="Avatar 2" /> */}
    </div>
  );
};

export default EngineeringHero;
