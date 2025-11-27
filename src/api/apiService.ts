import type { 
  ApiResponse, 
  EmotionAnalyzeParams, 
  GenerateCharactersParams, 
  GenerateStorybookParams,
  StorybookData,
  StoryListResponse
} from './types';

// API基础URL
const API_BASE_URL = 'https://api.coze.cn/v1';

// 获取API密钥
const getApiKey = (): string => {
  return localStorage.getItem('teen_magic_key') || 'cztei_qgITWeHalOl38ijYAtrpiTvAmbhEUxizqarLFusNrBVLQ37d9jfw4pMHcYWoYEkHZ';
};

// 通用的fetch请求函数
const fetchApi = async <T>(
  endpoint: string, 
  options: RequestInit
): Promise<ApiResponse<T>> => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Authorization': `Bearer ${getApiKey()}`,
        'Content-Type': 'application/json',
        ...options.headers
      }
    });

    if (!response.ok) {
      throw new Error(`API请求失败: ${response.status}`);
    }

    return {
      success: true,
      status: response.status
    };
  } catch (error) {
    console.error('API请求错误:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '未知错误'
    };
  }
};

// 流式响应解析函数
const parseStreamResponse = <T>(rawData: string): T | null => {
  try {
    // 按 "id: " 分割事件（区分 PING 和 Message）
    const events = rawData.split(/(?=id: )/).filter(item => item.trim());
    
    // 过滤出 Message 事件（有效数据在这）
    const messageEvent = events.find(event => event.includes('event: Message'));
    if (!messageEvent) {
      console.error("未找到 Message 事件，无有效数据");
      return null;
    }
    
    // 提取 Message 事件中的 data 字段内容
    const dataMatch = messageEvent.match(/data: ({.*?})(?=\n\n|$)/s);
    if (!dataMatch) {
      console.error("未找到 data 字段");
      return null;
    }
    
    // 解析多层 JSON（data → content）
    const dataObj = JSON.parse(dataMatch[1]); // 第一层：data 对应的 JSON
    const contentObj = JSON.parse(dataObj.content); // 第二层：content 对应的 JSON
    
    return contentObj as T;
  } catch (error) {
    console.error('流式响应解析错误:', error);
    return null;
  }
};

// 情绪分析接口
export const analyzeEmotion = async (params: EmotionAnalyzeParams): Promise<ApiResponse<string>> => {
  try {
    const response = await fetch(`${API_BASE_URL}/workflow/stream_run`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${getApiKey()}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        workflow_id: '7574387091788578867',
        parameters: {
          emotion_content: params.emotionContent,
          emotion_input_type: params.inputType,
          emotion_tag: params.tags,
          user_id: params.userId,
          user_type: params.userType
        }
      })
    });
    
    console.log('情绪分析接口响应:', response);
    
    if (response.ok) {
      console.log('情绪分析接口调用成功，状态码:', response.status);
      return {
        success: true,
        data: params.userId
      };
    } else {
      console.error('情绪分析接口调用失败，状态码:', response.status);
      return {
        success: false,
        error: `情绪分析接口调用失败，状态码: ${response.status}`,
        status: response.status
      };
    }
  } catch (error) {
    console.error('情绪分析失败:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '情绪分析失败'
    };
  }
};

// 角色生成接口
export const generateCharacters = async (params: GenerateCharactersParams): Promise<ApiResponse<void>> => {
  try {
    const response = await fetch(`${API_BASE_URL}/workflow/stream_run`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${getApiKey()}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        workflow_id: '7574474472167522347',
        parameters: {
          task_id: params.emotionId
        }
      })
    });
    
    console.log('角色生成接口响应:', response);
    
    if (response.ok) {
      console.log('角色生成接口调用成功，状态码:', response.status);
      return {
        success: true
      };
    } else {
      console.error('角色生成接口调用失败，状态码:', response.status);
      return {
        success: false,
        error: `角色生成接口调用失败，状态码: ${response.status}`,
        status: response.status
      };
    }
  } catch (error) {
    console.error('角色生成失败:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '角色生成失败'
    };
  }
};

// 综合生成绘本接口 - 依次调用情绪分析、角色生成和绘本生成
export const generateFullStorybook = async (params: EmotionAnalyzeParams): Promise<ApiResponse<StorybookData>> => {
  try {
    // 第一步：调用情绪分析接口
    console.log('开始情绪分析...');
    const emotionResponse = await analyzeEmotion(params);
    
    if (!emotionResponse.success) {
      console.error('情绪分析失败:', emotionResponse.error);
      return {
        success: false,
        error: `情绪分析失败: ${emotionResponse.error}`
      };
    }
    
    const emotionId = emotionResponse.data || '';
    console.log('情绪分析成功，获取到情绪ID:', emotionId);
    
    if (!emotionId) {
      return {
        success: false,
        error: '情绪分析未能返回有效的情绪ID'
      };
    }
    
    // 第二步：调用角色生成接口
    console.log('开始角色生成...');
    const characterResponse = await generateCharacters({ emotionId });
    
    if (!characterResponse.success) {
      console.error('角色生成失败:', characterResponse.error);
      return {
        success: false,
        error: `角色生成失败: ${characterResponse.error}`
      };
    }
    
    console.log('角色生成成功');
    
    // 第三步：调用绘本生成接口
    console.log('开始绘本生成...');
    const storybookResponse = await generateStorybook({ emotionId });
    
    if (!storybookResponse.success) {
      console.error('绘本生成失败:', storybookResponse.error);
      return {
        success: false,
        error: `绘本生成失败: ${storybookResponse.error}`
      };
    }
    
    console.log('绘本生成成功');
    return storybookResponse;
    
  } catch (error) {
    console.error('综合生成绘本过程中发生错误:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '综合生成绘本失败'
    };
  }
};

// 绘本生成接口
export const generateStorybook = async (params: GenerateStorybookParams): Promise<ApiResponse<StorybookData>> => {
  try {
    const response = await fetch(`${API_BASE_URL}/workflow/stream_run`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${getApiKey()}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        workflow_id: '7574405562458423302',
        parameters: {
          task_id: params.emotionId
        }
      })
    });
    
    console.log('绘本生成接口响应:', response);
    
    const rawData = await response.text();
    console.log('绘本生成接口返回文本:', rawData);
    
    // 解析流式响应
    const parsedData = parseStreamResponse<any>(rawData);
    
    if (!parsedData) {
      return {
        success: false,
        error: '无法解析绘本数据'
      };
    }
    
    // 提取绘本页面和其他数据
    return {
      success: true,
      data: {
        pages: parsedData.storyboard_list || [],
        otherData: parsedData.other_list || null
      }
    };
  } catch (error) {
    console.error('绘本生成失败:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '绘本生成失败'
    };
  }
};

// 获取绘本列表接口
export const getStoryList = async (): Promise<ApiResponse<StoryListResponse>> => {
  try {
    const response = await fetch(`${API_BASE_URL}/workflow/stream_run`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${getApiKey()}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        workflow_id: '7574848546776760358',
        parameters: {}
      })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const rawData = await response.text();
    console.log('绘本列表接口原始响应文本:', rawData);
    
    // 解析流式响应
    const parsedData = parseStreamResponse<any>(rawData);
    
    if (!parsedData) {
      return {
        success: false,
        error: '无法解析绘本列表数据'
      };
    }
    
    // 提取绘本列表数据
    return {
      success: true,
      data: {
        stories: parsedData.storyboard_list || [],
        hasMore: false,
        total: (parsedData.storyboard_list || []).length
      }
    };
  } catch (error) {
    console.error('获取绘本列表失败:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '获取绘本列表失败'
    };
  }
};

// 导出默认的API服务对象
export default {
  analyzeEmotion,
  generateCharacters,
  generateStorybook,
  getStoryList,
  generateFullStorybook
};
