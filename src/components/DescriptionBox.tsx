import { ReactNode } from 'react';

interface DescriptionBoxProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

export function DescriptionBox({ children, id, className = '' }: DescriptionBoxProps) {
  return (
    <div className="row" id={id}>
      <div className="col-12">
        <div className={`desc-container mb-5 ${className}`}>
          <div className="desc-text">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
