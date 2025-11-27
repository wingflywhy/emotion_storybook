import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import Footer from "./Footer";

const RootLayout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showMagicKeyModal, setShowMagicKeyModal] = useState(false);
  const [magicKeyInput, setMagicKeyInput] = useState('');

  // 处理保存魔法钥匙
  const handleSaveMagicKey = () => {
    if (magicKeyInput.trim()) {
      try {
        localStorage.setItem('teen_magic_key', magicKeyInput.trim());
        setShowMagicKeyModal(false);
        setMagicKeyInput('');
        // 可以在这里添加成功提示
        alert('魔法钥匙已保存成功！');
      } catch (error) {
        console.error('保存魔法钥匙失败:', error);
        alert('保存失败，请稍后再试');
      }
    }
  };

  return (
    <div className="min-h-screen bg-black relative">
      {/* 导航栏 */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-effect">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-full bg-gradient-custom flex items-center justify-center">
              <span className="text-white font-bold">ES</span>
            </div>
            <span className="text-white font-bold text-xl">Emotion Storybook</span>
          </div>

          {/* 桌面导航 */}
            <nav className="hidden md:flex items-center space-x-6">
                <NavLink to="/" className="text-chalk-white hover:text-chalk-yellow" end>首页</NavLink>
                <NavLink to="/about" className="text-chalk-white hover:text-chalk-yellow" end>关于平台</NavLink>
                <NavLink to="/stories" className="text-chalk-white hover:text-chalk-yellow" end>我的绘本</NavLink>
                <a href="https://hfjhqar9aa.feishu.cn/docx/IKyydZphco5Il2xatNvcjQsTnAd" target="_blank" className="text-chalk-white hover:text-chalk-yellow">使用帮助</a>
                <button 
                  id="magic-key-btn" 
                  className="text-chalk-purple hover:text-chalk-yellow transition-colors"
                  onClick={() => setShowMagicKeyModal(true)}
                >
                  <i className="fa fa-key mr-1"></i>魔法钥匙
                </button>
              </nav>

          {/* 移动端菜单按钮 */}
          <div className="md:hidden">
            <button
              id="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-chalk-white text-2xl"
            >
              <i className="fa fa-bars"></i>
            </button>
          </div>
        </div>

        {/* 移动端导航菜单 */}
        <div id="mobile-menu" className={`md:hidden ${isMenuOpen ? "block" : "hidden"} mt-4 pb-4 bg-black/90 backdrop-blur-md border-t border-primary-cyan/20`}>
            <div className="container mx-auto px-4">
                <NavLink to="/" className="block w-full text-left px-4 py-2 text-chalk-white hover:bg-greenboard hover:text-chalk-yellow" onClick={() => setIsMenuOpen(false)} end>首页</NavLink>
                <NavLink to="/about" className="block w-full text-left px-4 py-2 text-chalk-white hover:bg-greenboard hover:text-chalk-yellow" onClick={() => setIsMenuOpen(false)} end>关于平台</NavLink>
                <NavLink to="/stories" className="block w-full text-left px-4 py-2 text-chalk-white hover:bg-greenboard hover:text-chalk-yellow" onClick={() => setIsMenuOpen(false)} end>我的绘本</NavLink>
                <a href="https://hfjhqar9aa.feishu.cn/docx/IKyydZphco5Il2xatNvcjQsTnAd" target="_blank" className="block w-full text-left px-4 py-2 text-chalk-white hover:bg-greenboard hover:text-chalk-yellow">使用帮助</a>
              </div>
          </div>
      </header>

      {/* 魔法钥匙弹窗 */}
        {showMagicKeyModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 p-4">
            <div className="bg-greenboard rounded-lg p-6 w-full max-w-md border border-primary-cyan/30 shadow-lg">
              <h3 className="text-xl font-bold text-chalk-yellow mb-4">输入魔法钥匙</h3>
              <p className="text-chalk-white mb-4">请输入您的魔法钥匙字符串</p>
              <input
                type="text"
                value={magicKeyInput}
                onChange={(e) => setMagicKeyInput(e.target.value)}
                placeholder="请输入魔法钥匙"
                className="w-full px-4 py-2 bg-black/50 border border-primary-cyan/30 rounded-md text-chalk-white mb-4 focus:outline-none focus:ring-2 focus:ring-primary-cyan"
                onKeyPress={(e) => e.key === 'Enter' && handleSaveMagicKey()}
              />
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowMagicKeyModal(false);
                    setMagicKeyInput('');
                  }}
                  className="px-4 py-2 bg-gray-700 rounded-md text-chalk-white hover:bg-gray-600 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleSaveMagicKey}
                  className="px-4 py-2 bg-primary-cyan rounded-md text-black font-medium hover:bg-primary-cyan/80 transition-colors"
                >
                  确认
                </button>
              </div>
            </div>
          </div>
        )}

      {/* 主要内容区域 */}
      <main className="container mx-auto px-4 pt-24 pb-16">
        <Outlet />
      </main>

      {/* 页脚 */}
      <Footer />
    </div>
  );
};

export default RootLayout;