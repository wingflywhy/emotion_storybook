// 接口基础响应类型
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  status?: number;
}

// 情绪分析参数
export interface EmotionAnalyzeParams {
  emotionContent: string;
  inputType: string;
  tags: string[];
  userId: string;
  userType: string;
}

// 角色生成参数
export interface GenerateCharactersParams {
  emotionId: string;
}

// 绘本生成参数
export interface GenerateStorybookParams {
  emotionId: string;
}

// 绘本页面数据类型
export interface StoryPage {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
}

// 绘本数据类型
export interface StorybookData {
  pages: StoryPage[];
  otherData: any;
}

// 绘本列表项类型
export interface StoryItem {
  id: string;
  title: string;
  createTime: string;
  emotionTag: string[];
}

// 绘本列表响应类型
export interface StoryListResponse {
  stories: StoryItem[];
  hasMore: boolean;
  total: number;
}
