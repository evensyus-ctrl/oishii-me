import React from 'react';

export function ResultPlaceholder({ mbti, resultId, onRestart }: { mbti: string, resultId: string, onRestart: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#FFF7ED] p-6 text-center font-['Noto_Sans_SC',sans-serif]">
      <div className="text-6xl mb-6 animate-bounce">
        🚧
      </div>
      <h1 className="text-3xl font-bold text-[#881337] mb-2">
        {mbti}
      </h1>
      <p className="text-[#9F1239] mb-8 font-medium">
        哇！你是 {mbti} 类型的食客！
        <br/>
        对应的结果 ID 是: {resultId}
      </p>
      <div className="bg-white/50 p-6 rounded-2xl mb-8 max-w-sm">
        <p className="text-sm text-[#9F1239]/80">
          目前只有 ISFP ("流心大福") 有专属结果页哦。
          <br/>
          其他类型的页面正在紧锣密鼓地制作中...
        </p>
      </div>
      <button 
        onClick={onRestart}
        className="px-8 py-3 bg-[#FB7185] text-white rounded-xl font-bold shadow-md hover:bg-[#F43F5E] transition-colors"
      >
        重新测试
      </button>
    </div>
  );
}
