import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { characterList } from '../utils/characterAssets';
import loadingBg from '../../assets/background/image.png';

interface LoadingScreenProps {
  onFinish: () => void;
}

export function LoadingScreen({ onFinish }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onFinish, 500); // Small delay after 100%
          return 100;
        }
        // Random increment for realistic feel
        return prev + Math.random() * 5; 
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onFinish]);

  // Circular layout parameters
  const radius = 140; // Radius of the circle
  const iconSize = 40; // Size of each icon

  return (
    <div 
      className="h-screen w-screen relative overflow-hidden flex flex-col items-center justify-center"
      style={{
        backgroundImage: `url(${loadingBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Central Content */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Rotating Characters Ring */}
        <div className="relative w-[320px] h-[320px] flex items-center justify-center mb-8">
          <motion.div 
            className="absolute inset-0 w-full h-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            {characterList.map((src, index) => {
              const angle = (index / characterList.length) * 2 * Math.PI;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              
              return (
                <motion.div
                  key={index}
                  className="absolute rounded-full shadow-sm bg-white/80 backdrop-blur-sm border border-white/50 overflow-hidden flex items-center justify-center"
                  style={{
                    width: iconSize,
                    height: iconSize,
                    left: `calc(50% + ${x}px - ${iconSize/2}px)`,
                    top: `calc(50% + ${y}px - ${iconSize/2}px)`,
                  }}
                  // Counter-rotate each icon so they stay upright (optional, but looks better)
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <img src={src} alt="character" className="w-full h-full object-contain p-1" />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Center Loading Text/Spinner */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
             <div className="w-24 h-24 bg-white/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center border-4 border-[#FF9D8E]">
                <span className="text-3xl font-black text-[#EB6855] font-['Mochiy_Pop_One']">
                    {Math.min(100, Math.floor(progress))}%
                </span>
             </div>
          </div>
        </div>

        {/* Text */}
        <div className="bg-white/80 backdrop-blur-md px-8 py-4 rounded-full shadow-md border border-white/50">
            <h2 className="text-xl font-['ZCOOL_KuaiLe'] text-[#23425E] tracking-wider mb-1 text-center">
                稍等哦～
            </h2>
            <p className="text-sm font-bold text-[#EB6855] text-center">
                正在努力识别你的日料类型～
            </p>
        </div>

        {/* Progress Bar (Optional, since we have center text) */}
        <div className="w-64 h-3 bg-white/50 rounded-full mt-6 overflow-hidden border border-white/30 backdrop-blur-sm">
            <motion.div 
                className="h-full bg-gradient-to-r from-[#FF9D8E] to-[#EB6855] rounded-full"
                style={{ width: `${Math.min(100, progress)}%` }}
            />
        </div>

      </div>
    </div>
  );
}
