import React, { useEffect } from "react";
import { Button } from "../../components/ui/button";
import GridBackground from "../../components/background/GridBackground";
import ParticleEffect from "../../components/background/ParticleEffect";
import HolographicEffect from "../../components/background/HolographicEffect.tsx";
import AnimateOnScroll from "../../components/utils/AnimateOnScroll";

const HomePage: React.FC = () => {
  useEffect(() => {
    // 初始化代码
  }, []);

  return (
    <div className="relative min-h-[90vh] flex flex-col items-center justify-center">
      {/* 背景效果 */}
      <div className="absolute inset-0 z-0">
        <GridBackground />
        <ParticleEffect />
        <HolographicEffect />
      </div>

      {/* Hero 区域 */}
      <section className="relative z-10 text-center max-w-5xl mx-auto">
        <AnimateOnScroll delay={200} threshold={0.1}>
          <h1 className="text-[clamp(2.5rem,8vw,5rem)] font-bold leading-tight mb-6">
            <span className="text-gradient">Transform</span> Your 
            <span className="text-gradient"> Digital Experience</span>
          </h1>
        </AnimateOnScroll>
        
        <AnimateOnScroll delay={400} threshold={0.1}>
          <p className="text-gray-300 text-[clamp(1rem,3vw,1.25rem)] mb-10 max-w-3xl mx-auto">
            We craft immersive, emotionally resonant digital experiences that 
            connect with your audience through cutting-edge design and technology.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll delay={600} threshold={0.1}>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="gradient" size="lg">
              Get Started
            </Button>
            <Button variant="secondary" size="lg">
              View Our Work
            </Button>
          </div>
        </AnimateOnScroll>

        {/* 滚动提示 */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-cyan">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* 服务预览卡片 */}
      <section className="relative z-10 mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        {[1, 2, 3].map((item) => (
          <AnimateOnScroll key={item} delay={item * 200} threshold={0.1}>
            <div 
              className={`glass-effect rounded-xl p-8 transform transition-all duration-500 hover:scale-105 hover:shadow-lg hover:border-primary-cyan/40`}
            >
              <div className="h-14 w-14 rounded-full bg-gradient-custom flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Service {item}</h3>
              <p className="text-gray-400">Creating impactful digital experiences that drive engagement and growth for your brand.</p>
            </div>
          </AnimateOnScroll>
        ))}
      </section>
    </div>
  );
};

export default HomePage;