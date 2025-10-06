import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/bubbleNavHome.css";

export const BubbleNavHome: React.FC = () => {
  const [linesVisible, setLinesVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLinesVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bubble-nav-home-bg" ref={sectionRef}>
      <div className="bubble-nav-home-title">Learn more about Cohera:</div>
      <div className="bubble-nav-home-network">
      {/* Results */}
      <Link to="/results" className="bubble-nav-home-bubble bubble-nav-orange" style={{ left: "10%", top: "12%", width: 170, height: 170, background: 'none', padding: 0 }}>
        <svg width="170" height="170" viewBox="0 0 170 170" fill="none" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:0}}>
          <circle cx="85" cy="85" r="85" fill="url(#orange)" />
          <defs>
            <radialGradient id="orange" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(60 110) rotate(59.0009) scale(80)">
              <stop offset="0.0493311" stopColor="#FFC15C" />
              <stop offset="1" stopColor="#FFA008" />
            </radialGradient>
          </defs>
        </svg>
        <div style={{position:'relative',zIndex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
            <img src="https://static.igem.wiki/teams/5556/home/results.webp" alt="Results" style={{width:80,height:80}} />
          <span className="bubble-nav-home-label" style={{fontSize:'1rem'}}>Results</span>
        </div>
      </Link>
      {/* Project Description */}
      <Link to="/description" className="bubble-nav-home-bubble bubble-nav-orange-main" style={{ left: "28%", top: "28%", width: 200, height: 200, background: 'none', padding: 0 }}>
        <svg width="200" height="200" viewBox="0 0 156 156" fill="none" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:0}}>
          <circle cx="78.0022" cy="78.0022" r="78.0022" fill="url(#orange2)" />
          <defs>
            <radialGradient id="orange2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(40.6968 93.9157) rotate(59.0009) scale(72.4341)">
              <stop offset="0.0493311" stopColor="#FFC15C" />
              <stop offset="1" stopColor="#FFA008" />
            </radialGradient>
          </defs>
        </svg>
        <div style={{position:'relative',zIndex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
            <img src="https://static.igem.wiki/teams/5556/home/description.webp" alt="Description" style={{width:64,height:64,marginBottom:8}} />
          <span className="bubble-nav-home-label" style={{fontSize:'1rem'}}>Project<br/>Description</span>
        </div>
      </Link>
      {/* Human Practices */}
      <Link to="/human-practices" className="bubble-nav-home-bubble bubble-nav-blue" style={{ left: "8%", top: "55%", width: 170, height: 170, background: 'none', padding: 0 }}>
        <svg width="170" height="170" viewBox="0 0 162 162" fill="none" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:0}}>
          <circle cx="81" cy="81" r="81" fill="url(#blue)" />
          <defs>
            <radialGradient id="blue" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(102.5 57.5) rotate(56.6767) scale(108.307)">
              <stop stopColor="#A8BDF4" />
              <stop offset="1" stopColor="#6288E7" />
            </radialGradient>
          </defs>
        </svg>
        <div style={{position:'relative',zIndex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
            <img src="https://static.igem.wiki/teams/5556/home/hp.webp" alt="Human Practices" style={{width:64,height:64,marginBottom:8}} />
          <span className="bubble-nav-home-label" style={{fontSize:'1rem'}}>Human<br/>Practices</span>
        </div>
      </Link>
      {/* Applications */}
  <Link to="/applications" className="bubble-nav-home-bubble bubble-nav-orange" style={{ left: "50%", top: "60%", width: 170, height: 170, background: 'none', padding: 0 }}>
        <svg width="170" height="170" viewBox="0 0 156 156" fill="none" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:0}}>
          <circle cx="78.0022" cy="78.0022" r="78.0022" fill="url(#orange3)" />
          <defs>
            <radialGradient id="orange3" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(40.6968 93.9157) rotate(59.0009) scale(72.4341)">
              <stop offset="0.0493311" stopColor="#FFC15C" />
              <stop offset="1" stopColor="#FFA008" />
            </radialGradient>
          </defs>
        </svg>
        <div style={{position:'relative',zIndex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
            <img src="https://static.igem.wiki/teams/5556/home/applications.webp" alt="Applications" style={{width:64,height:64,marginBottom:8}} />
          <span className="bubble-nav-home-label" style={{fontSize:'1rem'}}>Applications</span>
        </div>
      </Link>
      {/* Inclusivity */}
      <Link to="/inclusivity" className="bubble-nav-home-bubble bubble-nav-blue" style={{ left: "60%", top: "15%", width: 170, height: 170, background: 'none', padding: 0 }}>
        <svg width="170" height="170" viewBox="0 0 162 162" fill="none" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:0}}>
          <circle cx="81" cy="81" r="81" fill="url(#blue2)" />
          <defs>
            <radialGradient id="blue2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(102.5 57.5) rotate(56.6767) scale(108.307)">
              <stop stopColor="#A8BDF4" />
              <stop offset="1" stopColor="#6288E7" />
            </radialGradient>
          </defs>
        </svg>
        <div style={{position:'relative',zIndex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
            <img src="https://static.igem.wiki/teams/5556/home/inclusivity.webp" alt="Inclusivity" style={{width:64,height:64,marginBottom:8,borderRadius:8}} />
          <span className="bubble-nav-home-label" style={{fontSize:'1rem'}}>Inclusivity</span>
        </div>
      </Link>
      {/* Engineering */}
      <Link to="/engineering" className="bubble-nav-home-bubble bubble-nav-blue" style={{ left: "70%", top: "55%", width: 190, height: 190, background: 'none', padding: 0 }}>
        <svg width="190" height="190" viewBox="0 0 162 162" fill="none" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:0}}>
          <circle cx="81" cy="81" r="81" fill="url(#blue3)" />
          <defs>
            <radialGradient id="blue3" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(102.5 57.5) rotate(56.6767) scale(108.307)">
              <stop stopColor="#A8BDF4" />
              <stop offset="1" stopColor="#6288E7" />
            </radialGradient>
          </defs>
        </svg>
        <div style={{position:'relative',zIndex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
            <img src="https://static.igem.wiki/teams/5556/home/eng.webp" alt="Engineering" style={{width:64,height:64,marginBottom:8}} />
          <span className="bubble-nav-home-label" style={{fontSize:'1rem'}}>Engineering</span>
        </div>
      </Link>
      {/* Parts */}
      <Link to="/parts" className="bubble-nav-home-bubble bubble-nav-orange" style={{ left: "80%", top: "20%", width: 150, height: 150, background: 'none', padding: 0 }}>
        <svg width="150" height="150" viewBox="0 0 156 156" fill="none" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:0}}>
          <circle cx="78.0022" cy="78.0022" r="78.0022" fill="url(#orange4)" />
          <defs>
            <radialGradient id="orange4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(40.6968 93.9157) rotate(59.0009) scale(72.4341)">
              <stop offset="0.0493311" stopColor="#FFC15C" />
              <stop offset="1" stopColor="#FFA008" />
            </radialGradient>
          </defs>
        </svg>
        <div style={{position:'relative',zIndex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
          <img src="https://static.igem.wiki/teams/5556/home/parts.webp" alt="Parts" style={{width:40,height:40,marginBottom:4}} />
          <span className="bubble-nav-home-label" style={{fontSize:'0.9rem'}}>Parts</span>
        </div>
      </Link>
      {/* Model */}
      <Link to="/model" className="bubble-nav-home-bubble bubble-nav-blue" style={{ left: "30%", top: "75%", width: 160, height: 160, background: 'none', padding: 0 }}>
        <svg width="160" height="160" viewBox="0 0 162 162" fill="none" xmlns="http://www.w3.org/2000/svg" style={{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:0}}>
          <circle cx="81" cy="81" r="81" fill="url(#blue4)" />
          <defs>
            <radialGradient id="blue4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(102.5 57.5) rotate(56.6767) scale(108.307)">
              <stop stopColor="#A8BDF4" />
              <stop offset="1" stopColor="#6288E7" />
            </radialGradient>
          </defs>
        </svg>
        <div style={{position:'relative',zIndex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
          <img src="https://static.igem.wiki/teams/5556/home/model1git.webp" alt="Model1" style={{width:64,height:64,marginBottom:8}} />
          <span className="bubble-nav-home-label" style={{fontSize:'1rem'}}>Model</span>
        </div>
      </Link>
      {/* SVG lines connecting bubbles */}
  <svg className="bubble-nav-home-lines" width="100%" height="100%" style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
  {/* Results to Project Description */}
  <line className={linesVisible ? "bubble-nav-home-line-animate" : ""} x1="19%" y1="18%" x2="36%" y2="36%" stroke="#b3c6f7" strokeWidth="4" opacity="1" />
  {/* Project Description to Human Practices */}
  <line className={linesVisible ? "bubble-nav-home-line-animate" : ""} x1="36%" y1="36%" x2="13%" y2="65%" stroke="#b3c6f7" strokeWidth="4" opacity="1" />
  {/* Project Description to Applications (moved right) */}
  <line className={linesVisible ? "bubble-nav-home-line-animate" : ""} x1="36%" y1="36%" x2="54%" y2="68%" stroke="#b3c6f7" strokeWidth="4" opacity="1" />
  {/* Project Description to Inclusivity */}
  <line className={linesVisible ? "bubble-nav-home-line-animate" : ""} x1="36%" y1="36%" x2="62%" y2="22%" stroke="#b3c6f7" strokeWidth="4" opacity="1" />
  {/* Inclusivity to Parts (moved right) */}
  <line className={linesVisible ? "bubble-nav-home-line-animate" : ""} x1="62%" y1="22%" x2="85%" y2="28%" stroke="#b3c6f7" strokeWidth="4" opacity="1" />
  {/* Inclusivity to Engineering */}
  <line className={linesVisible ? "bubble-nav-home-line-animate" : ""} x1="62%" y1="22%" x2="74%" y2="62%" stroke="#b3c6f7" strokeWidth="4" opacity="1" />
  {/* Applications to Engineering */}
  <line className={linesVisible ? "bubble-nav-home-line-animate" : ""} x1="54%" y1="68%" x2="74%" y2="62%" stroke="#b3c6f7" strokeWidth="4" opacity="1" />
  {/* Engineering to Parts */}
  <line className={linesVisible ? "bubble-nav-home-line-animate" : ""} x1="74%" y1="62%" x2="85%" y2="28%" stroke="#b3c6f7" strokeWidth="4" opacity="1" />
  {/* Results to Human Practices */}
  <line className={linesVisible ? "bubble-nav-home-line-animate" : ""} x1="20%" y1="22%" x2="18%" y2="65%" stroke="#b3c6f7" strokeWidth="4" opacity="1" />
  {/* Human Practices to Model */}
  <line className={linesVisible ? "bubble-nav-home-line-animate" : ""} x1="18%" y1="72%" x2="32%" y2="78%" stroke="#b3c6f7" strokeWidth="4" opacity="1" />
  {/* Model to Applications */}
  <line className={linesVisible ? "bubble-nav-home-line-animate" : ""} x1="38%" y1="80%" x2="52%" y2="70%" stroke="#b3c6f7" strokeWidth="4" opacity="1" />
      </svg>
    </div>
  </div>
  );
}
