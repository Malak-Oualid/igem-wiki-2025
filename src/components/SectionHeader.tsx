import React from "react";

interface SectionHeaderProps {
  title: string;
  color?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, color = "#121212" }) => (
  <div className="applications-header" style={{ color }}>
    <div className="header-line" style={{ background: color }}></div>
    <h2 className="applications-title" style={{ color }}>{title}</h2>
    <div className="header-line" style={{ background: color }}></div>
  </div>
);