
import React, { ReactNode } from 'react';

interface MenuSectionProps {
  title: string;
  children: ReactNode;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ title, children }) => {
  return (
    <div className="space-y-4">
      <h3 className="font-pixel text-xl uppercase tracking-widest border-b-2 border-current pb-2">
        {title}
      </h3>
      <div className="space-y-3">
        {children}
      </div>
    </div>
  );
};
