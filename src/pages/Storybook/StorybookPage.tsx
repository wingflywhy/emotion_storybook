import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

interface StoryPage {
  id: string;
  title: string;
  content: string;
  image: string;
  tip?: string;
  isInteractive?: boolean;
  options?: { text: string; result: string }[];
}

const StorybookPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const storyId = searchParams.get('id') || '1';
  
  const [showCover, setShowCover] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [storyData, setStoryData] = useState({
    title: '情绪的魔法旅程',
    subtitle: '一个关于理解与成长的故事',
    coverImage: 'https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/628e91db51684192b9960176c6422974~tplv-a9rns2rl98-image.image?rcl=20251120014304A08670D214328C590A04&rk3s=8e244e95&rrcfp=f06b921b&x-expires=1766166241&x-signature=P5u0KLWMBaMxGDoSr4PDbR8vbc8%3D',
    pages: [] as StoryPage[]
  });

  useEffect(() => {
    // 模拟加载绘本数据
    setTimeout(() => {
      const pages: StoryPage[] = [
        {
          id: '1',
          title: '小明的烦恼',
          content: '小明今天不小心打碎了妈妈最喜欢的杯子。当妈妈看到碎片时，脸上露出了生气的表情。小明感到非常难过和害怕，他不知道该怎么办才好。',
          image: 'https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/b67c5fac73724ba1b9f3b874742d26d7~tplv-a9rns2rl98-image.image?rcl=20251120014304A08670D214328C590A04&rk3s=8e244e95&rrcfp=f06b921b&x-expires=1766166241&x-signature=BUuFRVcufhje2IZhQEFCHRJ94xo%3D',
          tip: '当我们犯了错误时，感到难过是很正常的。重要的是要学会如何面对和解决问题。'
        },
        {
          id: '2',
          title: '你会怎么做？',
          content: '小明站在破碎的杯子前，心里很纠结。如果你是小明，你会怎么做呢？',
          image: 'https://s.coze.cn/t/gVcQ4NUS5aU/',
          isInteractive: true,
          options: [
            {
              text: 'A. 主动向妈妈道歉，承认错误',
              result: '小明鼓起勇气，向妈妈道歉："妈妈，对不起，我不小心打碎了您的杯子。我不是故意的。"妈妈蹲下来，轻轻抱住小明："谢谢你告诉我真相。虽然杯子碎了，但我更在意你的诚实。下次小心一点就好。"'
            },
            {
              text: 'B. 躲起来，希望妈妈不会发现是自己做的',
              result: '小明害怕地躲进了房间。但是一整天他都很不安，最后他还是决定向妈妈坦白。妈妈说："我已经知道了，但更让我难过的是你不敢告诉我。记住，诚实比掩饰更重要。"'
            },
            {
              text: 'C. 试图自己清理碎片，然后再和妈妈说',
              result: '小明小心地清理了碎片，然后找到妈妈说："妈妈，我不小心打碎了杯子，已经清理好了。"妈妈说："谢谢你清理了碎片，但下次要先告诉我，我担心你会受伤。我更看重你的安全和诚实。"'
            }
          ]
        },
        {
          id: '3',
          title: '妈妈的理解',
          content: '',
          image: 'https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/2136ac7371e9421ca5f7c86f04cf5b95~tplv-a9rns2rl98-image.image?rcl=20251120014304A08670D214328C590A04&rk3s=8e244e95&rrcfp=f06b921b&x-expires=1766166240&x-signature=aTjIPh9gmshuFs%2BL3pi1Ft3mcI8%3D',
          tip: '诚实和沟通是解决问题的最好方式。即使犯了错误，勇于承认也会让事情变得更好。'
        }
      ];

      setStoryData({
        title: '情绪的魔法旅程',
        subtitle: '一个关于理解与成长的故事',
        coverImage: 'https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/628e91db51684192b9960176c6422974~tplv-a9rns2rl98-image.image?rcl=20251120014304A08670D214328C590A04&rk3s=8e244e95&rrcfp=f06b921b&x-expires=1766166241&x-signature=P5u0KLWMBaMxGDoSr4PDbR8vbc8%3D',
        pages
      });
    }, 1000);
  }, [storyId]);

  const handleStartReading = () => {
    setShowCover(false);
    setCurrentPage(0);
  };

  const handleNextPage = () => {
    if (currentPage < storyData.pages.length - 1) {
      setCurrentPage(currentPage + 1);
      setSelectedOption(null);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      setSelectedOption(null);
    }
  };

  const handleOptionSelect = (optionIndex: number) => {
    const currentPageData = storyData.pages[currentPage];
    if (currentPageData.options) {
      setSelectedOption(currentPageData.options[optionIndex].result);
    }
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleViewStories = () => {
    navigate('/stories');
  };

  const getCurrentPageContent = () => {
    const page = storyData.pages[currentPage];
    if (!page) return null;

    if (page.isInteractive && !selectedOption) {
      return (
        <div className="space-y-3 mb-6">
          {page.options?.map((option, index) => (
            <button
              key={index}
              className="interaction-option w-full text-left p-3 rounded-lg bg-white bg-opacity-10 hover:bg-opacity-20 focus:bg-greenboard focus:text-white"
              onClick={() => handleOptionSelect(index)}
            >
              {option.text}
            </button>
          ))}
        </div>
      );
    }

    return (
      <>
        <p className="text-lg mb-6">{selectedOption || page.content}</p>
        {page.tip && (
          <div className="bg-white bg-opacity-10 rounded-lg p-4 mb-6">
            <h5 className="font-bold mb-2 text-chalk-yellow">情绪小贴士：</h5>
            <p>{page.tip}</p>
          </div>
        )}
      </>
    );
  };

  return (
    <main className="container mx-auto p-4 md:p-8">
      <section id="storybook-section">
        <div className="bg-blackboard bg-opacity-80 rounded-lg p-6 md:p-8 shadow-xl">
          <h2 className="text-3xl font-bold text-chalk-yellow mb-6 chalk-dust text-center">你的专属情绪绘本</h2>
          
          {/* 绘本内容 */}
          <div id="storybook-container" className="mb-8">
            {showCover ? (
              // 绘本封面
              <div className="storybook-page flex flex-col items-center justify-center bg-white bg-opacity-5 rounded-lg p-6 mb-8">
                <div className="w-full max-w-md mb-6">
                  <img 
                    src={storyData.coverImage} 
                    alt="绘本封面" 
                    className="w-full h-auto rounded-lg shadow-lg"
                  />
                </div>
                <h3 id="storybook-title" className="text-2xl font-bold mb-2">{storyData.title}</h3>
                <p id="storybook-subtitle" className="text-lg mb-6">{storyData.subtitle}</p>
                <button 
                  id="start-reading-btn" 
                  className="bg-greenboard hover:bg-opacity-80 text-white font-bold py-2 px-6 rounded-lg chalk-button"
                  onClick={handleStartReading}
                >
                  开始阅读
                </button>
              </div>
            ) : storyData.pages.length > 0 ? (
              // 绘本内页
              <div id="storybook-pages">
                {/* 当前页面 */}
                <div className="storybook-page flex flex-col md:flex-row items-center bg-white bg-opacity-5 rounded-lg p-6 mb-8">
                  <div className="md:w-1/2 mb-6 md:mb-0 md:pr-6">
                    <img 
                      src={storyData.pages[currentPage].image} 
                      alt={storyData.pages[currentPage].title} 
                      className="w-full h-auto rounded-lg shadow-lg"
                    />
                  </div>
                  <div className="md:w-1/2 md:pl-6">
                    <h4 className="text-xl font-bold mb-4">{storyData.pages[currentPage].title}</h4>
                    {getCurrentPageContent()}
                  </div>
                </div>
                
                {/* 导航按钮 */}
                <div className="flex justify-between">
                  <button 
                    className={`bg-white bg-opacity-10 hover:bg-opacity-20 text-white font-bold py-2 px-6 rounded-lg ${currentPage === 0 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    onClick={handlePrevPage}
                    disabled={currentPage === 0}
                  >
                    <i className="fa fa-arrow-left mr-2"></i>上一页
                  </button>
                  <div className="text-center flex-1">
                    <span>{currentPage + 1} / {storyData.pages.length}</span>
                  </div>
                  <button 
                    className={`bg-white bg-opacity-10 hover:bg-opacity-20 text-white font-bold py-2 px-6 rounded-lg ${currentPage === storyData.pages.length - 1 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    onClick={handleNextPage}
                    disabled={currentPage === storyData.pages.length - 1}
                  >
                    下一页 <i className="fa fa-arrow-right ml-2"></i>
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg">正在加载绘本内容...</p>
              </div>
            )}
          </div>
          
          {/* 底部操作按钮 */}
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              className="bg-chalk-blue hover:bg-opacity-80 text-white font-bold py-2 px-6 rounded-lg chalk-button"
              onClick={handleViewStories}
            >
              <i className="fa fa-book mr-2"></i>查看其他绘本
            </button>
            <button 
              className="bg-greenboard hover:bg-opacity-80 text-white font-bold py-2 px-6 rounded-lg chalk-button"
              onClick={handleBackToHome}
            >
              <i className="fa fa-home mr-2"></i>返回首页
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default StorybookPage;