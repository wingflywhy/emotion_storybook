import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import apiService from '../../api/apiService';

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

  const handleGenerateStory = async () => {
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

    try {
      // Generate a unique userId
      const userId = `user_${Date.now()}`;
      
      // Call API to generate storybook
      console.log('开始调用绘本生成接口...');
      const response = await apiService.generateFullStorybook({
        emotionContent: emotionText,
        inputType: 'text',
        tags: selectedTags,
        userId,
        userType
      });
      
      console.log('绘本生成接口调用结果:', response);
      
      if (response.success) {
        navigate('/generating');
      } else {
        alert(`生成绘本失败: ${response.error || '未知错误'}`);
      }
    } catch (error) {
      console.error('生成绘本过程中发生错误:', error);
      alert('生成绘本过程中发生错误，请稍后再试');
    }
  };

  const handleViewStories = async () => {
    try {
      // 直接使用fetch调用API，以便正确处理SSE响应
      console.log('开始调用绘本列表接口...');
      
      // 获取API密钥
      const apiKey = localStorage.getItem('teen_magic_key') || 'cztei_qgITWeHalOl38ijYAtrpiTvAmbhEUxizqarLFusNrBVLQ37d9jfw4pMHcYWoYEkHZ';
      const API_BASE_URL = 'https://api.coze.cn/v1';
      
      const response = await fetch(`${API_BASE_URL}/workflow/stream_run`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          workflow_id: '7574848546776760358',
          parameters: {}
        })
      });
      
      // 首先检查响应状态
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      // 读取响应文本
      const rawData = await response.text();
      console.log('原始响应文本:', rawData);
      
      // 按照SSE格式解析响应
      try {
        // 1. 按 "id: " 分割事件（区分 PING 和 Message）
        const events = rawData.split(/(?=id: )/).filter(item => item.trim());
        console.log('分割后的事件数量:', events.length);
        
        // 2. 过滤出 Message 事件（有效数据在这）
        const messageEvent = events.find(event => event.includes('event: Message'));
        if (!messageEvent) {
            console.error("未找到 Message 事件，无有效数据");
            throw new Error("未找到 Message 事件，无有效数据");
        }
        
        // 3. 提取 Message 事件中的 data 字段内容
        const dataMatch = messageEvent.match(/data: ({.*?})(?=\n\n|$)/s);
        if (!dataMatch) {
            console.error("未找到 data 字段");
            throw new Error("未找到 data 字段");
        }
        
        // 4. 解析多层 JSON（data → content）
        const dataObj = JSON.parse(dataMatch[1]); // 第一层：data 对应的 JSON
        console.log('解析第一层data:', dataObj);
        
        const contentObj = JSON.parse(dataObj.content); // 第二层：content 对应的 JSON
        console.log('解析第二层content:', contentObj);
        
        // 5. 提取 story_list 格式的数据
        if (contentObj && contentObj.story_list) {
          const stories = contentObj.story_list;
          console.log('提取到的绘本列表:', stories);
          
          // 辅助函数：从各种格式的数据中提取图片URL
          function getImageUrlFromData(data: any): string {
            if (!data) return '';
            
            // 如果是数组，直接返回第一个元素
            if (Array.isArray(data) && data.length > 0) {
              return data[0];
            }
            
            // 如果是字符串，检查是否是JSON数组格式
            if (typeof data === 'string') {
              // 尝试解析JSON数组
              try {
                if (data.startsWith('[') && data.endsWith(']')) {
                  const parsedArray = JSON.parse(data);
                  if (Array.isArray(parsedArray) && parsedArray.length > 0) {
                    return parsedArray[0];
                  }
                }
              } catch (e) {
                // 如果解析失败，直接返回原字符串
                return data;
              }
            }
            
            return data;
          }
          
          // 将原始stories数据转换为符合StoryBook接口的格式
           const formattedStories = stories.map((item: any, index: number) => {
            // 从item.other_list[0].frame_img获取封面图片
            const frameImg = item.other_list && item.other_list[0] && item.other_list[0].frame_img ? 
              item.other_list[0].frame_img : '';
              
            return {
              id: index.toString(), // id使用索引
              title: '', // title为空字符串
              subtitle: '', // subtitle默认为空
              coverImage: getImageUrlFromData(frameImg), // 通过辅助函数获取图片URL
              createdAt: item.create_time || new Date().toISOString(), // 使用create_time或当前时间
              emotion: item.emotion || '', // 使用emotion或空字符串
              first_frame_img: item.first_frame_img,
              other_list: item.other_list,
              storyboard_list: item.storyboard_list
            };
          });
          
          if (formattedStories.length > 0) {
            // 将格式化后的故事列表保存到localStorage，供StoriesListPage使用
            localStorage.setItem('storyBooks', JSON.stringify(formattedStories));
            console.log('格式化后的绘本列表已保存到localStorage，共', formattedStories.length, '个故事');
          }
        } else {
          console.error('绘本列表数据格式不正确，未找到data.data.output.story_list字段');
        }
      } catch (e) {
        console.error('解析SSE响应失败:', e);
        // 解析失败不抛出异常，继续导航
      }
      
      // 无论API调用结果如何，都导航到故事列表页面
      navigate('/stories');
    } catch (error) {
      console.error('获取绘本列表过程中发生错误:', error);
      // 即使发生错误，仍然导航到故事列表页面
      navigate('/stories');
    }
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