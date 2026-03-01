import React, { useState } from 'react';
import { motion } from 'motion/react';
import BackgroundImage from '../../assets/background/image.png';

// Import ALL 16 IP Characters
import BaoJiangZhangYuShao from '../../assets/ip-characters/BaoJiangZhangYuShao.svg';
import BingZhenQiaoMaiMian from '../../assets/ip-characters/BingZhenQiaoMaiMian.svg';
import ChanYiMoCha from '../../assets/ip-characters/ChanYiMoCha.svg';
import ChaoChongJieMo from '../../assets/ip-characters/ChaoChongJieMo.svg';
import DaGuoGuanDongZhu from '../../assets/ip-characters/DaGuoGuanDongZhu.svg';
import HaoHuaCiShenPinPan from '../../assets/ip-characters/HaoHuaCiShenPinPan.svg';
import JiPinHaiDan from '../../assets/ip-characters/JiPinHaiDan.svg';
import JingXiDiaoYuShao from '../../assets/ip-characters/JingXiDiaoYuShao.svg';
import JiuGongGeBianDang from '../../assets/ip-characters/JiuGongGeBianDang.svg';
import LiuXinDaFu from '../../assets/ip-characters/LiuXinDaFu.svg';
import NongYuTunGuLaMian from '../../assets/ip-characters/NongYuTunGuLaMian.svg';
import NuanXinWeiZengTang from '../../assets/ip-characters/NuanXinWeiZengTang.svg';
import ShouWoShouSi from '../../assets/ip-characters/ShouWoShouSi.svg';
import ShouZuoFanTuan from '../../assets/ip-characters/ShouZuoFanTuan.svg';
import ShuangCuiTianFuLuo from '../../assets/ip-characters/ShuangCuiTianFuLuo.svg';
import YuanQiHouDanShao from '../../assets/ip-characters/YuanQiHouDanShao.svg';

const CHARACTERS = [
  BaoJiangZhangYuShao, BingZhenQiaoMaiMian, ChanYiMoCha, ChaoChongJieMo,
  DaGuoGuanDongZhu, HaoHuaCiShenPinPan, JiPinHaiDan, JingXiDiaoYuShao,
  JiuGongGeBianDang, LiuXinDaFu, NongYuTunGuLaMian, NuanXinWeiZengTang,
  ShouWoShouSi, ShouZuoFanTuan, ShuangCuiTianFuLuo, YuanQiHouDanShao
];

interface WelcomeScreenProps {
  onStart: (nickname: string) => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [nickname, setNickname] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nickname.trim()) {
      onStart(nickname);
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-white font-['Noto_Sans_SC',sans-serif] overflow-hidden relative">
      
      {/* --- Main Content --- */}
      <div className="flex-1 flex flex-col w-full relative z-20">
          
          {/* Hand-drawn Texture Background for Entire Screen */}
          <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
               style={{
                   backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
               }}
          />
          <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.4]"
               style={{
                   backgroundImage: `radial-gradient(#E5E7EB 1px, transparent 1px)`,
                   backgroundSize: '20px 20px'
               }}
          />

          {/* Top Hero Section */}
          <div className="w-full flex flex-col items-center pt-24 pb-8 px-6 shrink-0 z-30 relative">
              
              {/* Floating Decor Elements (SVG Shapes instead of Emojis for consistency) */}
              <motion.div 
                className="absolute top-[10%] left-[8%] opacity-30 pointer-events-none"
                animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                  <svg width="60" height="36" viewBox="0 0 60 36" fill="currentColor" className="text-blue-200 drop-shadow-sm">
                      <path d="M48 36H12C5.37 36 0 30.63 0 24C0 17.37 5.37 12 12 12C12.57 12 13.12 12.06 13.66 12.16C15.42 5.25 21.68 0 29.25 0C38.03 0 45.31 7.07 45.71 16.03C46.45 15.91 47.21 15.84 48 15.84C54.63 15.84 60 21.21 60 27.84C60 34.47 54.63 36 48 36Z" />
                  </svg>
              </motion.div>
              
              <motion.div 
                className="absolute top-[18%] right-[12%] opacity-40 pointer-events-none"
                animate={{ scale: [1, 1.2, 1], rotate: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-yellow-400 drop-shadow-sm">
                      <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                  </svg>
              </motion.div>

              <motion.div 
                className="absolute top-[35%] left-[15%] opacity-20 pointer-events-none"
                animate={{ scale: [0, 1, 0], opacity: [0, 0.4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              >
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-pink-300">
                       <circle cx="12" cy="12" r="10" />
                   </svg>
              </motion.div>

              {/* More Pink Dots */}
              <motion.div 
                className="absolute top-[12%] right-[25%] opacity-20 pointer-events-none"
                animate={{ scale: [0, 1.2, 0], opacity: [0, 0.5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-pink-400">
                       <circle cx="12" cy="12" r="10" />
                   </svg>
              </motion.div>

              <motion.div 
                className="absolute top-[45%] right-[10%] opacity-20 pointer-events-none"
                animate={{ scale: [0, 0.8, 0], opacity: [0, 0.3, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 3 }}
              >
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-pink-200">
                       <circle cx="12" cy="12" r="10" />
                   </svg>
              </motion.div>

              <motion.div 
                className="absolute top-[25%] left-[80%] opacity-20 pointer-events-none"
                animate={{ scale: [0, 1.5, 0], opacity: [0, 0.4, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              >
                   <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-pink-300">
                       <circle cx="12" cy="12" r="10" />
                   </svg>
              </motion.div>

              {/* Title Group */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                className="text-center mb-12 relative z-20"
              >
                  {/* Huge Title - Updated Style with Layered Shadows */}
                  <div className="relative inline-block transform -rotate-3 hover:rotate-0 transition-transform duration-300 origin-center">
                      <motion.h1 
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                          className="text-[90px] font-black tracking-wide leading-[0.9] mb-4 text-[#23425E] drop-shadow-[4px_4px_0_#FFF] filter select-none font-['Mochiy_Pop_One'] relative"
                          style={{ 
                              WebkitTextStroke: '4px #23425E',
                              textShadow: '6px 6px 0px rgba(35,66,94,0.2)'
                          }}>
                        {/* Inner texture layer: Polka Dots */}
                        <span className="absolute inset-0 text-[#23425E] pointer-events-none mix-blend-screen opacity-30" 
                              style={{ 
                                  backgroundImage: 'radial-gradient(#FFF 20%, transparent 20%)',
                                  backgroundSize: '10px 10px',
                                  WebkitTextStroke: '0',
                                  WebkitBackgroundClip: 'text',
                                  backgroundClip: 'text',
                                  color: 'transparent'
                              }}>
                            OiShii Me!
                        </span>
                        {/* Inner texture layer: Stripes */}
                        <span className="absolute inset-0 text-[#23425E] pointer-events-none mix-blend-overlay opacity-20" 
                              style={{ 
                                  backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, #000 5px, #000 6px)',
                                  WebkitTextStroke: '0',
                                  WebkitBackgroundClip: 'text',
                                  backgroundClip: 'text',
                                  color: 'transparent'
                              }}>
                            OiShii Me!
                        </span>
                        OiShii Me!
                      </motion.h1>
                      {/* Decorative underline/sparkle - Hand-drawn wave */}
                      <svg className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[160px] h-[12px] text-[#FCD34D] drop-shadow-sm" viewBox="0 0 100 10" preserveAspectRatio="none">
                          <path d="M0 5 Q 25 10 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                      </svg>
                  </div>
                  
                  {/* Subtitle - Pill Style with Cute Font */}
                  <div className="inline-block px-8 py-3 bg-white/90 backdrop-blur-md rounded-full border-2 border-blue-100 shadow-[0_4px_12px_rgba(0,0,0,0.05)] mt-6 transform hover:scale-105 transition-transform cursor-default rotate-2">
                      <h2 className="text-[#23425E] text-[22px] font-bold tracking-wide font-['ZCOOL_KuaiLe']">
                        测测你是哪种日料？
                      </h2>
                  </div>
              </motion.div>

              {/* Primary CTA / Form */}
              <motion.form 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                onSubmit={handleSubmit}
                className="w-full max-w-[360px] flex flex-col items-center gap-6"
              >
                  {/* Nickname Input - Rounded & Cute with Inner Shadow */}
                  <div className="w-full relative group transform transition-transform hover:scale-[1.02]">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 rounded-full blur-md opacity-30 group-hover:opacity-60 transition-opacity duration-500" />
                      <input
                        type="text"
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        placeholder="为自己设计一个昵称吧～"
                        className="w-full px-8 py-5 rounded-full bg-[#F9FAFB] border-[3px] border-white text-center text-[#23425E] text-xl font-black placeholder-gray-400 focus:bg-white focus:border-[#23425E] focus:ring-4 focus:ring-[#23425E]/10 outline-none transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),0_8px_16px_rgba(0,0,0,0.05)] relative z-10"
                      />
                  </div>

                  {/* Main Action Button - Juicy & Pop Style */}
                  <div className="relative w-full group">
                      {/* Pulse Ring when ready */}
                      {nickname.trim() && (
                          <div className="absolute inset-0 rounded-full border-[2px] border-[#23425E] opacity-0 animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite]" />
                      )}
                      
                      <button
                        type="submit"
                        disabled={!nickname.trim()}
                        className={`
                            w-full py-5 rounded-full font-black text-white text-[22px] tracking-wide transition-all duration-200
                            flex items-center justify-center relative overflow-hidden
                            ${nickname.trim() 
                                ? 'bg-[#23425E] shadow-[0_8px_0_#16293A,0_15px_20px_rgba(35,66,94,0.3)] active:shadow-none active:translate-y-[8px] hover:brightness-110' 
                                : 'bg-[#94A3B8] shadow-[0_8px_0_#64748B] cursor-not-allowed opacity-80'}
                        `}
                      >
                        <span className="relative z-10 drop-shadow-md flex items-center gap-2">
                            开始测试！
                            {nickname.trim() && (
                                <motion.span 
                                    animate={{ x: [0, 4, 0] }} 
                                    transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                                    className="inline-block font-bold"
                                >➜</motion.span>
                            )}
                        </span>
                        
                        {/* Shine Effect */}
                        {nickname.trim() && (
                            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-150%] group-hover:animate-[shimmer_0.8s_infinite]" />
                        )}
                      </button>
                  </div>
              </motion.form>
          </div>

          {/* Bottom Illustration Area (Lime Green Field) */}
          <div className="flex-1 w-full relative mt-[-20px] overflow-hidden rounded-t-[60px] shadow-[inset_0_10px_20px_rgba(0,0,0,0.05)] -z-10">
              
              {/* Background Image Replacement */}
              <div className="absolute inset-0 z-0">
                  <img src={BackgroundImage} alt="Background" className="w-full h-full object-cover" />
              </div>

              {/* Texture Overlay */}
              <div className="absolute inset-0 opacity-[0.1] pointer-events-none mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

              {/* --- Background Decorations (Clouds & Sparkles) - Keeping these as they add life over the static image --- */}
              
              {/* Sparkles */}
              <div className="absolute left-[20%] top-[20%] text-white text-2xl opacity-80 animate-pulse">✨</div>
              <div className="absolute right-[25%] top-[30%] text-white text-xl opacity-70 animate-pulse" style={{ animationDelay: '1s' }}>✨</div>
              <div className="absolute left-[50%] top-[10%] text-white text-lg opacity-60 animate-pulse" style={{ animationDelay: '0.5s' }}>✦</div>

              {/* --- Rotating Carousel Container --- */}
              {/* Center point at bottom center of screen - Increased size and radius for better spacing */}
              <div className="absolute bottom-[-620px] left-1/2 w-[800px] h-[800px] -translate-x-1/2 z-10">
                  
                  {/* Rotating Ring */}
                  <div className="w-full h-full relative animate-[spin_50s_linear_infinite]">
                      {CHARACTERS.map((charImg, index) => {
                          // Distribute 16 items around the circle
                          const angle = (index / 16) * 360;
                          // Radius is approx 400px (half of 800px)
                          return (
                              <div 
                                key={index}
                                className="absolute top-0 left-1/2 w-[110px] h-[110px] -ml-[55px] origin-[50%_400px]"
                                style={{ 
                                    transform: `rotate(${angle}deg)`,
                                }}
                              >
                                  {/* User wants bottoms facing center. 
                                      With origin at bottom (450px), rotate(0) puts element at top.
                                      The element's "bottom" is towards the center.
                                      BUT, the image itself is upright.
                                      So at 0deg (top), it looks upright (bottom to center).
                                      At 180deg (bottom), it looks upside down (bottom to center).
                                      This is "bottoms facing center".
                                  */}
                                  
                                  <div className="w-full h-full">
                                      <img 
                                        src={charImg} 
                                        alt="character" 
                                        className="w-full h-full object-contain drop-shadow-lg hover:scale-115 transition-transform cursor-pointer filter saturate-110" 
                                      />
                                      {/* Shadow under character - needs to be below the character relative to center */}
                                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-[12px] bg-[#65A30D] rounded-full opacity-30 blur-[3px] -z-10" />
                                  </div>
                              </div>
                          );
                      })}
                  </div>
              </div>

              {/* Center Decor in the middle of the ring - Enriched */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[240px] h-[120px] bg-gradient-to-t from-[#D9F99D] to-[#ECFCCB] rounded-t-full blur-[1px] opacity-90 z-0 shadow-inner" />
              
          </div>
      </div>
    </div>
  );
}
