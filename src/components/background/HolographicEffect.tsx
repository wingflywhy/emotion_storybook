import React from "react";

const HolographicEffect: React.FC = () => {
  // 创建多个全息光斑
  const orbs = [
    { top: '20%', left: '10%', size: '200px', color: 'primary-cyan', opacity: 0.1, delay: '0s' },
    { top: '60%', right: '15%', size: '300px', color: 'primary-purple', opacity: 0.1, delay: '2s' },
    { bottom: '10%', left: '30%', size: '250px', color: 'primary-pink', opacity: 0.1, delay: '1s' },
  ];

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {orbs.map((orb, index) => (
        <div
          key={index}
          className={`absolute rounded-full filter blur-[80px] mix-blend-screen animate-float`}
          style={{
            top: orb.top,
            left: orb.left,
            right: orb.right,
            bottom: orb.bottom,
            width: orb.size,
            height: orb.size,
            backgroundColor: `rgb(var(--tw-color-${orb.color}), ${orb.opacity})`,
            animationDelay: orb.delay,
            animationDuration: `${6 + index * 2}s`,
          }}
        />
      ))}
    </div>
  );
};

export default HolographicEffect;