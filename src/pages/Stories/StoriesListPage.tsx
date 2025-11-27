import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface StoryBook {
  id: string;
  title: string;
  subtitle: string;
  coverImage: string;
  createdAt: string;
  emotion: string;
  first_frame_img?: any;
  other_list?: any;
  storyboard_list?: any;
}

const StoriesListPage: React.FC = () => {
  const navigate = useNavigate();
  const [stories, setStories] = useState<StoryBook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 模拟从localStorage加载绘本列表
    setTimeout(() => {
      const savedStories = localStorage.getItem('storyBooks');
      if (savedStories) {
        setStories(JSON.parse(savedStories));
      } else {
        // 提供一些模拟数据
        const mockStories: StoryBook[] = [
          {
            id: '1',
            title: '情绪的魔法旅程',
            subtitle: '一个关于理解与成长的故事',
            coverImage: 'https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/628e91db51684192b9960176c6422974~tplv-a9rns2rl98-image.image?rcl=20251120014304A08670D214328C590A04&rk3s=8e244e95&rrcfp=f06b921b&x-expires=1766166241&x-signature=P5u0KLWMBaMxGDoSr4PDbR8vbc8%3D',
            createdAt: '2024-01-15T10:30:00Z',
            emotion: '难过'
          },
          {
            id: '2',
            title: '勇敢面对焦虑',
            subtitle: '寻找内心的平静',
            coverImage: 'https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/b67c5fac73724ba1b9f3b874742d26d7~tplv-a9rns2rl98-image.image?rcl=20251120014304A08670D214328C590A04&rk3s=8e244e95&rrcfp=f06b921b&x-expires=1766166241&x-signature=BUuFRVcufhje2IZhQEFCHRJ94xo%3D',
            createdAt: '2024-01-10T15:20:00Z',
            emotion: '焦虑'
          },
          {
            id: '3',
            title: '友谊的彩虹',
            subtitle: '理解与包容的故事',
            coverImage: 'https://p3-flow-imagex-sign.byteimg.com/tos-cn-i-a9rns2rl98/rc/pc/super_tool/2136ac7371e9421ca5f7c86f04cf5b95~tplv-a9rns2rl98-image.image?rcl=20251120014304A08670D214328C590A04&rk3s=8e244e95&rrcfp=f06b921b&x-expires=1766166240&x-signature=aTjIPh9gmshuFs%2BL3pi1Ft3mcI8%3D',
            createdAt: '2024-01-05T09:15:00Z',
            emotion: '生气'
          }
        ];
        setStories(mockStories);
        localStorage.setItem('storyBooks', JSON.stringify(mockStories));
      }
      setLoading(false);
    }, 1500);
  }, []);

  const handleViewStory = (story: StoryBook) => {
    // 保存完整的绘本信息到localStorage
    localStorage.setItem('currentStoryBook', JSON.stringify(story));
    navigate(`/storybook?id=${story.id}`);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <main className="container mx-auto p-4 md:p-8">
      <section id="stories-list-section">
        <div className="bg-blackboard bg-opacity-80 rounded-lg p-6 md:p-8 shadow-xl">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-chalk-yellow chalk-dust">我的绘本书架</h2>
          </div>
          
          {loading ? (
            <div id="stories-loading" className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-chalk-yellow mx-auto mb-4"></div>
              <p className="text-lg">正在加载绘本列表...</p>
            </div>
          ) : stories.length === 0 ? (
            <div id="stories-empty" className="text-center py-12">
              <i className="fa fa-book text-4xl text-white text-opacity-50 mb-4"></i>
              <p className="text-lg">暂无绘本，快去创建你的第一个情绪绘本吧！</p>
            </div>
          ) : (
            <div id="stories-list" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {stories.map((story, index) => (
                <div 
                  key={`${story.id}-${index}`}
                  className="story-card bg-white bg-opacity-5 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer transform hover:-translate-y-1 transition-transform"
                  onClick={() => handleViewStory(story)}
                >
                  <div className="relative overflow-hidden" style={{ paddingBottom: '140%' }}>
                    <img 
                      src={story.coverImage} 
                      alt={story.title} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-xl font-bold mb-1 line-clamp-1">{story.title}</h3>
                    <p className="text-sm text-white text-opacity-80 mb-2 line-clamp-1">{story.subtitle}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs px-2 py-1 bg-white bg-opacity-10 rounded-full">{story.emotion}</span>
                      <span className="text-xs text-white text-opacity-60">{formatDate(story.createdAt)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default StoriesListPage;