// API服务统一导出
import apiService from './apiService';
import * as apiTypes from './types';

// 导出API服务
export default apiService;

// 导出所有类型
export * from './types';

// 单独导出主要函数
export { analyzeEmotion, generateCharacters, generateStorybook, getStoryList } from './apiService';
