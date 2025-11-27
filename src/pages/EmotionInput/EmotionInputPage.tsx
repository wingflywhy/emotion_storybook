import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const EmotionInputPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialUserType = searchParams.get('userType') || 'teen';
  
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [emotionText, setEmotionText] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [userType, setUserType] = useState<'teen' | 'parent'>(initialUserType as 'teen' | 'parent');

  const emotions = [
    { name: '开心', image: 'https://p26-doubao-search-sign.byteimg.com/tos-cn-i-be4g95zd3a/2275550493214900225~tplv-be4g95zd3a-image.jpeg?rk3s=542c0f93&x-expires=1779126225&x-signature=ec8hY95odq1GrDln4wViSPSBkOg%3D' },
    { name: '生气', image: 'https://p3-doubao-search-sign.byteimg.com/tos-cn-i-be4g95zd3a/908062215068581976~tplv-be4g95zd3a-image.jpeg?rk3s=542c0f93&x-expires=1779126225&x-signature=YDrqhyiWq%2Bp5DrPVMln%2FBTCw%2BQA%3D' },
    { name: '难过', image: 'https://p3-doubao-search-sign.byteimg.com/tos-cn-i-be4g95zd3a/900397407846531125~tplv-be4g95zd3a-image.jpeg?rk3s=542c0f93&x-expires=1779126225&x-signature=HqbTqhVYU1zF%2BBLjZ%2Bjwx3za3%2Fc%3D' },
    { name: '焦虑', image: 'https://p11-doubao-search-sign.byteimg.com/labis/12d4a4bdd92e97f0661f090bd708ac87~tplv-be4g95zd3a-image.jpeg?rk3s=542c0f93&x-expires=1779126225&x-signature=ncPEwmEHh87PzemkSdADuphNMKs%3D' },
    { name: '困惑', image: 'https://p26-doubao-search-sign.byteimg.com/labis/bbf9d51cd81f1327084ca54c185d22d5~tplv-be4g95zd3a-image.jpeg?rk3s=542c0f93&x-expires=1779126225&x-signature=KXcyqb6Uf3fZn4%2FPORmnmi1m4v8%3D' },
    { name: '其他', image: 'https://p26-doubao-search-sign.byteimg.com/tos-cn-i-be4g95zd3a/2082330471633256469~tplv-be4g95zd3a-image.jpeg?rk3s=542c0f93&x-expires=1779126225&x-signature=R0UEBr6QSwdKcv26KlRBElQ1MkY%3D' }
  ];

  const tags = [
    '学业压力', '同伴冲突', '家庭期待', '自我怀疑',
    '社交焦虑', '亲子沟通', '情绪管理', '成长困惑',
    '叛逆心理', '完美主义压力', '归属感缺失', '学业迷茫',
    '自我约束困难', '青春期敏感', '外貌焦虑', '目标模糊'
  ];

  const handleEmotionSelect = (emotion: string) => {
    setSelectedEmotion(emotion);
  };

  const handleTagToggle = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleGenerateStory = () => {
    // Validate required fields
    if (!emotionText.trim()) {
      alert('请描述你的情绪');
      return;
    }

    // Save data to localStorage or context
    const emotionData = {
      userType,
      selectedEmotion,
      emotionText,
      selectedTags,
      timestamp: new Date().toISOString()
    };

    localStorage.setItem('currentEmotionData', JSON.stringify(emotionData));
    navigate('/generating');
  };

  const handleViewStories = () => {
    navigate('/stories');
  };

  return (
    <main className="container mx-auto p-4 md:p-8">
      <section id="emotion-input-section">
        <div className="bg-blackboard bg-opacity-80 rounded-lg p-6 md:p-8 shadow-xl">
          <h2 className="text-3xl font-bold text-chalk-yellow mb-6 chalk-dust text-center">表达你的情绪</h2>
          
          {/* 用户类型选择 */}
          <div className="mb-8 text-center">
            <p className="text-lg mb-4">你是：</p>
            <div className="inline-flex rounded-md shadow-sm" role="group">
              <button 
                id="user-type-teen" 
                className={`px-6 py-2 text-lg font-medium ${userType === 'teen' ? 'bg-greenboard text-white' : 'bg-gray-700 text-gray-300'} rounded-l-lg hover:bg-opacity-80 focus:z-10 focus:ring-2 focus:ring-greenboard`}
                onClick={() => setUserType('teen')}
              >
                青少年
              </button>
              <button 
                id="user-type-parent" 
                className={`px-6 py-2 text-lg font-medium ${userType === 'parent' ? 'bg-chalk-blue text-white' : 'bg-gray-700 text-gray-300'} rounded-r-lg hover:bg-opacity-80 focus:z-10 focus:ring-2 focus:ring-chalk-blue`}
                onClick={() => setUserType('parent')}
              >
                家长
              </button>
            </div>
          </div>
          
          {/* 情绪图标选择 */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-center">选择一个最符合你现在心情的表情：</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {emotions.map((emotion) => (
                <div 
                  key={emotion.name}
                  className={`emotion-icon flex flex-col items-center p-3 rounded-lg cursor-pointer ${selectedEmotion === emotion.name ? 'bg-white bg-opacity-20 border-2 border-chalk-yellow' : 'hover:bg-white hover:bg-opacity-10'}`}
                  onClick={() => handleEmotionSelect(emotion.name)}
                >
                  <img src={emotion.image} alt={emotion.name} className="w-16 h-16 mb-2" />
                  <span>{emotion.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* 情绪描述 */}
          <div className="mb-8">
            <h3 className="text-xl mb-4">用文字描述你的情绪需要 <span className="text-red-500">*</span>：</h3>
            <textarea 
              id="emotion-text" 
              className="w-full p-4 bg-white bg-opacity-10 border border-white border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-chalk-yellow text-lg"
              rows={4} 
              placeholder="例如：今天把杯子打了，妈妈生气了..." 
              value={emotionText}
              onChange={(e) => setEmotionText(e.target.value)}
              required
            ></textarea>
          </div>
          
          {/* 情绪标签 */}
          <div className="mb-8">
            <h3 className="text-xl mb-4">选择相关的情绪标签（可多选）：</h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span 
                  key={tag}
                  className={`tag px-3 py-1 rounded-full cursor-pointer transition-all ${selectedTags.includes(tag) ? 'bg-white bg-opacity-30 text-chalk-yellow' : 'bg-white bg-opacity-10 hover:bg-opacity-20'}`}
                  onClick={() => handleTagToggle(tag)}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          <div className="text-center">
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                id="generate-btn" 
                className="bg-chalk-yellow hover:bg-opacity-80 text-blackboard font-bold py-3 px-8 rounded-lg chalk-button text-lg"
                onClick={handleGenerateStory}
              >
                <i className="fa fa-magic mr-2"></i>生成情绪绘本
              </button>
              <button 
                id="view-stories-btn" 
                className="bg-chalk-blue hover:bg-opacity-80 text-white font-bold py-3 px-8 rounded-lg chalk-button text-lg"
                onClick={handleViewStories}
              >
                <i className="fa fa-book mr-2"></i>查看我的绘本
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default EmotionInputPage;