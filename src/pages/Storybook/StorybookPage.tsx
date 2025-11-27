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
  index?: number;
}

interface OtherData {
  coverImage: string;
  emotionTips: string;
  interactionContent: string;
  interactionImage: string;
  interactionOptions: string[];
  resultContent: string;
  resultImage: string;
  resultEmotionTips: string;
}

const StorybookPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const storyId = searchParams.get('id') || '1';
  
  const [showCover, setShowCover] = useState(true);
  const [storyData, setStoryData] = useState({
    title: '情绪的魔法旅程',
    subtitle: '一个关于理解与成长的故事',
    coverImage: 'https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/628e91db51684192b9960176c6422974~tplv-a9rns2rl98-image.image?rcl=20251120014304A08670D214328C590A04&rk3s=8e244e95&rrcfp=f06b921b&x-expires=1766166241&x-signature=P5u0KLWMBaMxGDoSr4PDbR8vbc8%3D',
    pages: [] as StoryPage[]
  });

  // 辅助函数：处理图片URL
  const getImageUrlFromData = (data: any): string => {
    if (!data) return '';
    // 如果是数组，取第一个元素
    if (Array.isArray(data)) {
      return data[0] || '';
    }
    // 如果是对象，尝试获取URL
    if (typeof data === 'object') {
      return data.url || data.imageUrl || JSON.stringify(data);
    }
    // 如果是字符串，直接返回
    if (typeof data === 'string') {
      return data;
    }
    return '';
  };

  useEffect(() => {
    // 从localStorage获取完整的绘本信息
    const savedStoryBook = localStorage.getItem('currentStoryBook');
    
    if (savedStoryBook) {
      try {
        const storyBookData = JSON.parse(savedStoryBook);
        
        // 处理绘本数据，与生成绘本的格式保持一致
        const processedStoryData = {
          pages: [] as StoryPage[],
          title: storyBookData.title || '情绪的魔法旅程',
          subtitle: storyBookData.subtitle || '一个关于理解与成长的故事',
          coverImage: storyBookData.coverImage || ''
        };
        
        // 构建绘本页面数据
        if (storyBookData.storyboard_list && Array.isArray(storyBookData.storyboard_list)) {
          const pages = storyBookData.storyboard_list.map((item: any, index: number) => {
              return {
                  id: (index + 1).toString(),
                  title: `${processedStoryData.title} - 第${index + 1}页`,
                  image: item.storyboard_first_frame_img?.[0] || getImageUrlFromData(item.storyboard_first_frame_img) || '', // 页面图片
                  content: item.text || '', // 页面文字内容
                  index: index // 页面索引
              };
          }).filter((page: StoryPage) => page.image); // 过滤没有图片的页面
          
          processedStoryData.pages = pages;
          console.log("构建的绘本页面数据：", pages);
        }
        
        // 提取 other_list 中的关键信息
        let otherData: OtherData | null = null;
        if (Array.isArray(storyBookData.other_list) && storyBookData.other_list.length > 0) {
            const firstItem = storyBookData.other_list[0]; // 获取数组第一个元素
            otherData = {
                coverImage: getImageUrlFromData(firstItem.frame_img), // 封面图
                emotionTips: firstItem.story_emotion_msg || '', // 绘本页结束后的情绪小贴士文案
                interactionContent: firstItem.hudong_frame_content || '', // 互动页的文案
                interactionImage: getImageUrlFromData(firstItem.hudong_frame_img), // 互动页的插图
                interactionOptions: firstItem.hudong_options ? JSON.parse(firstItem.hudong_options) : [], // 互动页的按钮选项
                resultContent: firstItem.result_content || '', // 结果页的文案
                resultImage: getImageUrlFromData(firstItem.result_frame_img), // 结果页的插图
                resultEmotionTips: firstItem.result_emotion_msg || '' // 结果页的情绪小贴士文案
            };
            
            // 将情绪小贴士添加到绘本最后一页
            if (processedStoryData.pages.length > 0 && otherData.emotionTips) {
                const lastPage = processedStoryData.pages[processedStoryData.pages.length - 1];
                lastPage.tip = otherData.emotionTips;
            }
            
            // 如果有互动页数据，添加互动页
            if (otherData && otherData.interactionContent && otherData.interactionOptions && Array.isArray(otherData.interactionOptions) && otherData.interactionOptions.length > 0) {
              const interactionPage: StoryPage = {
                id: (processedStoryData.pages.length + 1).toString(),
                title: `${processedStoryData.title} - 互动页`,
                content: otherData.interactionContent,
                image: otherData.interactionImage || "https://s.coze.cn/t/gVcQ4NUS5aU/",
                isInteractive: true,
                options: otherData.interactionOptions.map((option: string, index: number) => ({
                  text: option,
                  result: `你选择了：${option}`
                }))
              };
              processedStoryData.pages.push(interactionPage);
            }
            
            // 添加结果页
            if (otherData && otherData.resultContent) {
              const resultPage: StoryPage = {
                id: `result-${Date.now()}`,
                title: `${processedStoryData.title} - 结果页`,
                content: otherData.resultContent,
                image: otherData.resultImage || "https://s.coze.cn/t/gVcQ4NUS5aU/",
                tip: otherData.resultEmotionTips || ''
              };
              processedStoryData.pages.push(resultPage);
            }
            
            console.log("提取的otherData信息：", otherData);
        }
        
        // 如果没有处理出页面，使用默认页面
        if (processedStoryData.pages.length === 0) {
          loadDefaultStoryData();
        } else {
          setStoryData(processedStoryData);
        }
      } catch (error) {
        console.error('Failed to parse saved storybook data:', error);
        // 使用默认数据作为后备
        loadDefaultStoryData();
      }
    } else {
      // 如果没有保存的数据，使用默认数据
      loadDefaultStoryData();
    }
  }, [storyId]);
  
  // 默认绘本数据加载函数
  const loadDefaultStoryData = () => {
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
  };

  const handleStartReading = () => {
    setShowCover(false);
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleViewStories = () => {
    navigate('/stories');
  };

  // 渲染单个页面内容
  const renderPageContent = (page: StoryPage, index: number) => {
    const isLastPage = index === storyData.pages.length - 1;
    
    return (
      <div key={page.id} className="storybook-page flex flex-col md:flex-row items-center bg-white bg-opacity-5 rounded-lg p-6 mb-8">
        <div className="md:w-1/2 mb-6 md:mb-0 md:pr-6">
          <img 
            src={page.image} 
            alt={page.title || `故事插图${index + 1}`} 
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>
        <div className="md:w-1/2 md:pl-6">
          {page.title && <h4 className="text-xl font-bold mb-4">{page.title}</h4>}
          <p className="text-lg mb-6">{page.content || ''}</p>
          
          {/* 情绪小贴士 */}
          {(isLastPage || page.tip) && (
            <div className="bg-white bg-opacity-10 rounded-lg p-4 mb-6">
              <h5 className="font-bold mb-2 text-chalk-yellow">情绪小贴士：</h5>
              <p>{page.tip}</p>
            </div>
          )}
          
          {/* 互动选项 */}
          {page.isInteractive && page.options && (
            <div className="space-y-3 mb-6">
              {page.options.map((option, optIndex) => (
                <button
                  key={optIndex}
                  className="interaction-option w-full text-left p-3 rounded-lg bg-white bg-opacity-10 hover:bg-opacity-20 focus:bg-greenboard focus:text-white"
                  onClick={() => alert(`你选择了：${option.text}\n\n${option.result}`)}
                >
                  {option.text}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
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
              // 绘本内页 - 所有页面纵向平铺
              <div id="storybook-pages">
                {storyData.pages.map((page, index) => renderPageContent(page, index))}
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