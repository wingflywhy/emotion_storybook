import React from "react";

const GridBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0">
      <div 
        className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(6,182,212,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.1)_1px,transparent_1px)] bg-[size:40px_40px] animate-grid-move"
        style={{ animationDirection: 'alternate' }}
      />
    </div>
  );
};

export default GridBackground;