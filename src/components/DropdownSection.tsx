import { useState, ReactNode, useRef } from 'react';
interface DropdownSectionProps {
  title: string;
  children: ReactNode;
  className?: string;
}
export function DropdownSection({ title, children, className = '' }: DropdownSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className={`navigation-dropdown mb-5 ${className}`}>
      <div
        className="navigation-header"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3>{title}</h3>
        <svg
          className={`dropdown-arrow ${isOpen ? "open" : ""}`}
          width="30"
          height="19"
          viewBox="0 0 36 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20.7734 23.3972C19.3724 25.2172 16.6276 25.2172 15.2266 23.3972L1.5532 5.63498C-0.218487 3.33349 1.42219 0 4.32662 0L31.6734 0C34.5778 0 36.2185 3.33349 34.4468 5.63498L20.7734 23.3972Z"
            fill="#FEFDF5"
          />
        </svg>
      </div>
      {/* Expandable Content */}
      <div
        ref={contentRef}
        className="navigation-content"
        style={{
          maxHeight: isOpen ? `${contentRef.current?.scrollHeight}px` : '0px',
          overflow: 'hidden',
          transition: 'max-height 0.3s ease',
          backgroundColor: '#E8F0FE'
        }}
      >
        <div className="navigation-text">
          {children}
        </div>
      </div>
    </div>
  );
}