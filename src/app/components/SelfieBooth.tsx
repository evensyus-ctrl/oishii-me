import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { motion } from 'motion/react';

interface SelfieBoothProps {
  mbti: string;
  characterName?: string; // Add character name prop
  characterImage?: string; // Add character image prop
  labelColor?: string; // Add label color prop
  labelTextColor?: string; // Add label text color prop
  onCapture: (imageSrc: string) => void;
  onCancel: () => void;
}

export function SelfieBooth({ mbti, characterName, characterImage, labelColor = '#FFFFFF', labelTextColor = '#23425E', onCapture, onCancel }: SelfieBoothProps) {
  const webcamRef = useRef<Webcam>(null);
  const [imgSrc, setImgSrc] = useState<string | null>(null);

  // Helper function to compress image
  const compressImage = (base64Str: string, maxWidth = 800, quality = 0.6): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64Str;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Resize if too large
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          // Compress to JPEG with lower quality
          const compressedBase64 = canvas.toDataURL('image/jpeg', quality);
          resolve(compressedBase64);
        } else {
          resolve(base64Str); // Fallback to original if context fails
        }
      };
      img.onerror = () => resolve(base64Str); // Fallback on error
    });
  };

  const capture = useCallback(async () => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      if (imageSrc) {
          // Compress before setting state
          const compressed = await compressImage(imageSrc, 600, 0.7);
          setImgSrc(compressed);
      }
    }
  }, [webcamRef]);

  // Handle file upload as fallback or alternative
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
          const reader = new FileReader();
          reader.onloadend = async () => {
              const rawBase64 = reader.result as string;
              if (rawBase64) {
                  // Compress uploaded file too
                  const compressed = await compressImage(rawBase64, 600, 0.7);
                  setImgSrc(compressed);
              }
          };
          reader.readAsDataURL(file);
      }
  };

  const handleConfirm = () => {
    if (imgSrc) onCapture(imgSrc);
  };

  const handleRetake = () => {
    setImgSrc(null);
  };

  // Check if camera is supported
  const [cameraError, setCameraError] = useState(false);

  const handleUserMediaError = useCallback(() => {
      setCameraError(true);
  }, []);

  // Find character data to get character name and image
  // This is a bit of a hack since SelfieBooth currently only receives mbti string.
  // Ideally, SelfieBooth should receive the full ResultData object.
  // We can try to dynamically import or just use a lookup if available, 
  // but for now, let's assume we might need to pass more props or just use the mbti string to find the image.
  // Since we can't easily import all data files here without circular deps or massive imports, 
  // we might need to rely on the parent component to pass the character info.
  // However, the prompt implies "for all types", so we should make it generic.
  
  // Let's assume the parent passes characterName and characterImage and labelColor as props?
  // Or we can try to look it up from a central registry if we had one.
  // For now, I will update the props interface to include these new requirements.
  
  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4">
      {/* Classic Viewfinder Frame */}
      <div className="relative w-full max-w-sm aspect-[3/4] overflow-hidden rounded-3xl shadow-[0_0_0_12px_rgba(20,20,20,0.8),0_20px_50px_rgba(0,0,0,0.5)] bg-black ring-1 ring-white/10">
        
        {/* Camera Feed or Captured Image - Full Cover */}
        <div className="absolute inset-0 z-0">
             {imgSrc ? (
                <img src={imgSrc} alt="Selfie" className="w-full h-full object-cover" />
             ) : (
                !cameraError ? (
                    <Webcam
                        audio={false}
                        ref={webcamRef}
                        screenshotFormat="image/jpeg"
                        videoConstraints={{ facingMode: "user", aspectRatio: 3/4 }}
                        onUserMediaError={handleUserMediaError}
                        className="w-full h-full object-cover transform scale-x-[-1]"
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#1a1a1a] text-white p-6 text-center">
                        <div className="text-4xl mb-4 opacity-50">📷</div>
                        <p className="text-sm font-bold mb-2 tracking-widest text-[#888]">无法直接预览</p>
                        <p className="text-xs opacity-50 font-mono">请点击下方快门按钮<br/>调用系统相机拍摄</p>
                    </div>
                )
             )}
        </div>

        {/* Viewfinder UI Overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-6">
            
            {/* Top Info Bar - Only show if NO camera error */}
            {!cameraError && (
                <div className="flex justify-between items-center text-white/90 text-xs font-mono tracking-widest drop-shadow-md">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
                        <span>REC</span>
                    </div>
                    <div className="flex gap-3">
                        <span>HD</span>
                        <span>60FPS</span>
                        <span>100%</span>
                    </div>
                </div>
            )}

            {/* Character Label (Moved to Top Center) - Always Show */}
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white/90 shadow-lg absolute left-1/2 -translate-x-1/2 top-6 min-w-max max-w-[90%]">
                {characterImage && (
                    <div className="w-5 h-5 shrink-0">
                        <img src={characterImage} alt="IP" className="w-full h-full object-contain drop-shadow-[0_0_2px_rgba(255,255,255,0.5)]" />
                    </div>
                )}
                <span className="font-['ZCOOL_KuaiLe'] text-sm tracking-wide whitespace-nowrap overflow-visible">
                    我是 {characterName || mbti} !
                </span>
            </div>

            {/* Focus Corners - Only show if NO camera error */}
            {!cameraError && (
                <div className="absolute inset-8 border border-white/20 rounded-xl opacity-50">
                    <div className="absolute -top-[1px] -left-[1px] w-6 h-6 border-t-2 border-l-2 border-white"></div>
                    <div className="absolute -top-[1px] -right-[1px] w-6 h-6 border-t-2 border-r-2 border-white"></div>
                    <div className="absolute -bottom-[1px] -left-[1px] w-6 h-6 border-b-2 border-l-2 border-white"></div>
                    <div className="absolute -bottom-[1px] -right-[1px] w-6 h-6 border-b-2 border-r-2 border-white"></div>
                    
                    {/* Center Crosshair */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 opacity-60">
                        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white"></div>
                        <div className="absolute left-1/2 top-0 h-full w-[1px] bg-white"></div>
                    </div>
                </div>
            )}

            {/* Bottom Info - Only show if NO camera error */}
            {!cameraError && (
                <div className="flex flex-col items-center gap-2 mt-auto">
                    <div className="text-[10px] text-white/50 font-mono">
                        {new Date().toLocaleDateString().replace(/\//g, '.')} • ISO 400 • F/2.8
                    </div>
                </div>
            )}
        </div>

        {/* Cinematic Grain Overlay */}
        <div 
            className="absolute inset-0 pointer-events-none opacity-10 mix-blend-overlay z-20"
            style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
        />
      </div>

      {/* Controls Area (Below Frame) */}
      <div className="mt-8 w-full max-w-sm flex justify-between items-center px-4">
            {imgSrc ? (
                <>
                    <button onClick={handleRetake} className="text-white/80 font-['Mochiy_Pop_One'] text-sm hover:text-white transition-colors flex flex-col items-center gap-1">
                        <span className="text-2xl">↺</span>
                        <span>重拍</span>
                    </button>
                    <button onClick={handleConfirm} className="bg-[#DFF883] text-[#23425E] font-bold px-8 py-3 rounded-full shadow-[0_4px_0_#b8d655] active:translate-y-[2px] active:shadow-none transition-all flex items-center gap-2">
                        <span>✨ 放置照片！</span>
                    </button>
                </>
            ) : (
                <>
                    <button onClick={onCancel} className="text-white/60 hover:text-white transition-colors w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                    
                    {/* Shutter Button */}
                    <button 
                        onClick={!cameraError ? capture : undefined} 
                        className="w-20 h-20 rounded-full bg-[#ff453a] border-4 border-white/20 shadow-[0_0_0_4px_rgba(255,255,255,0.8)] flex items-center justify-center active:scale-95 transition-transform relative overflow-hidden"
                    >
                        <div className="w-16 h-16 rounded-full border border-black/10 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
                        
                        {/* Fallback Input Overlay if Camera Error */}
                        {cameraError && (
                            <input 
                                type="file" 
                                accept="image/*" 
                                capture="user"
                                onChange={handleFileUpload} 
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                            />
                        )}
                        
                        {cameraError && (
                             <span className="text-3xl text-white drop-shadow-md absolute z-10 pointer-events-none opacity-0">📸</span>
                        )}
                    </button>
                    
                    {/* Gallery Button */}
                    <div className="relative w-12 h-12">
                        <input 
                            type="file" 
                            accept="image/*" 
                            onChange={handleFileUpload} 
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                        />
                        <button className="w-full h-full rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/80 hover:text-white border border-white/20">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                        </button>
                    </div>
                </>
            )}
      </div>
    </div>
  );
}
