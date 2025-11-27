import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const GeneratingPage: React.FC = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('正在分析你的情绪...');
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    '正在分析你的情绪...',
    '正在构建故事框架...',
    '正在创作故事内容...',
    '正在生成插图...',
    '正在整合绘本...',
    '绘本生成完成！'
  ];

  useEffect(() => {
    // 模拟生成进度
    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 10;
        
        // 更新状态文本
        if (newProgress >= 100) {
          setStatus(steps[steps.length - 1]);
          clearInterval(interval);
          // 延迟后跳转到绘本页面
          setTimeout(() => {
            navigate('/storybook');
          }, 1500);
          return 100;
        }
        
        // 更新当前步骤
        const newStep = Math.floor((newProgress / 100) * (steps.length - 1));
        if (newStep !== currentStep) {
          setCurrentStep(newStep);
          setStatus(steps[newStep]);
        }
        
        return newProgress;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [currentStep, navigate]);

  return (
    <main className="container mx-auto p-4 md:p-8">
      <section id="generating-section">
        <div className="bg-blackboard bg-opacity-80 rounded-lg p-6 md:p-8 shadow-xl text-center">
          <h2 className="text-3xl font-bold text-chalk-yellow mb-8 chalk-dust">正在创作你的专属绘本...</h2>
          
          <div className="flex flex-col items-center mb-8">
            <div className="w-full max-w-md mb-4">
              <div 
                className="progress-bar bg-white bg-opacity-20 rounded-full h-6 overflow-hidden"
                style={{ position: 'relative' }}
              >
                <div 
                  className="bg-chalk-yellow h-full rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
            <p id="generation-status" className="text-lg">{status}</p>
            <p className="text-chalk-blue mt-4">预计需要1-2分钟，请耐心等待一下~</p>
          </div>
          
          <div className="flex justify-center">
            <img 
              src="https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/b67c5fac73724ba1b9f3b874742d26d7~tplv-a9rns2rl98-image.image?rcl=20251120014304A08670D214328C590A04&rk3s=8e244e95&rrcfp=f06b921b&x-expires=1766166241&x-signature=BUuFRVcufhje2IZhQEFCHRJ94xo%3D" 
              alt="情绪管理" 
              className="rounded-lg shadow-2xl max-w-full h-auto max-h-60"
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default GeneratingPage;