import React from 'react';
import { useNavigate } from 'react-router-dom';
import GridBackground from '../../components/background/GridBackground';
import ParticleEffect from '../../components/background/ParticleEffect';
import HolographicEffect from '../../components/background/HolographicEffect';

const EmotionStorybookPage: React.FC = () => {
  const navigate = useNavigate();

  const handleTeenStart = () => {
    navigate('/emotion-input?userType=teen');
  };

  const handleParentStart = () => {
    navigate('/emotion-input?userType=parent');
  };

  return (
    <div className="relative min-h-screen">
      <GridBackground />
      <ParticleEffect />
      <HolographicEffect />
      
      <main className="container mx-auto p-4 md:p-8 relative z-10">
        {/* 欢迎页面 */}
        <section id="welcome-section" className="mb-12">
          <div className="bg-blackboard bg-opacity-80 rounded-lg p-6 md:p-8 shadow-xl">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-6 md:mb-0">
                <h2 className="text-3xl md:text-4xl font-bold text-chalk-yellow mb-4 chalk-dust">欢迎来到情绪成长树绘本馆！</h2>
                <p className="text-lg mb-6">这是一个帮助青少年表达情绪、家长理解孩子的互动平台。通过AI技术，我们将您的情绪故事转化为温暖的绘本，促进亲子沟通与情感连接。</p>
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                  <button 
                    id="teen-start-btn" 
                    className="bg-greenboard hover:bg-opacity-80 text-white font-bold py-3 px-6 rounded-lg chalk-button"
                    onClick={handleTeenStart}
                  >
                    <i className="fa fa-child mr-2"></i>我是青少年
                  </button>
                  <button 
                    id="parent-start-btn" 
                    className="bg-chalk-blue hover:bg-opacity-80 text-white font-bold py-3 px-6 rounded-lg chalk-button"
                    onClick={handleParentStart}
                  >
                    <i className="fa fa-user mr-2"></i>我是家长
                  </button>
                </div>
              </div>
              <div className="md:w-1/2 flex justify-center">
                <img 
                  src="https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/2136ac7371e9421ca5f7c86f04cf5b95~tplv-a9rns2rl98-image.image?rcl=20251120014304A08670D214328C590A04&rk3s=8e244e95&rrcfp=f06b921b&x-expires=1766166240&x-signature=aTjIPh9gmshuFs%2BL3pi1Ft3mcI8%3D" 
                  alt="亲子共读" 
                  className="rounded-lg shadow-2xl max-w-full h-auto max-h-80"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default EmotionStorybookPage;