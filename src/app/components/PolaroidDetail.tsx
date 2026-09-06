import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { CanvasItem } from '../../services/mockBackend';
import { MBTIResultData } from '../types/mbti';

interface PolaroidDetailProps {
  item: CanvasItem;
  personality?: MBTIResultData;
  onClose: () => void;
}

export function PolaroidDetail({ item, personality, onClose }: PolaroidDetailProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const accentColor = personality?.theme.headerLeftBg || '#23425E';
  const polaroidBg = personality?.theme.headerRightBg || '#FFFFFF';
  const textColor = personality?.theme.textMain || '#23425E';

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/75 p-5 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        event.stopPropagation();
        if (event.target === event.currentTarget) onClose();
      }}
      onTouchStart={(event) => event.stopPropagation()}
    >
      <motion.article
        initial={{ y: 28, opacity: 0, rotate: item.rotation * 0.15, scale: 0.94 }}
        animate={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
        exit={{ y: 28, opacity: 0, scale: 0.94 }}
        className="relative my-auto w-full max-w-sm overflow-visible rounded-md border-4 p-4 pb-6 shadow-[0_28px_80px_rgba(0,0,0,0.4)]"
        style={{
          backgroundColor: polaroidBg,
          borderColor: accentColor,
          backgroundImage: `repeating-linear-gradient(45deg, ${accentColor}10 0, ${accentColor}10 1px, transparent 0, transparent 50%)`,
          backgroundSize: '10px 10px',
        }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="关闭拍立得预览"
          className="absolute -right-3 -top-3 z-30 flex h-11 w-11 items-center justify-center rounded-full border-4 border-white bg-[#20242A] text-2xl text-white shadow-lg"
        >
          ×
        </button>

        {personality?.characterImage && (
          <img
            src={personality.characterImage}
            alt={personality.characterName}
            className="absolute -left-7 -top-8 z-20 h-20 w-20 -rotate-[10deg] object-contain drop-shadow-lg"
          />
        )}

        <div className="aspect-[3/4] overflow-hidden bg-[#F1EEE8]">
          <img src={item.photoUrl} alt={item.nickname || '画布照片'} className="h-full w-full object-cover" />
        </div>

        <div className="px-2 pb-1 pt-5 text-center">
          <p className="font-['ZCOOL_KuaiLe'] text-2xl leading-tight" style={{ color: textColor }}>
            {item.nickname || personality?.characterName || '神秘食客'}
          </p>
          {personality?.characterName && (
            <p className="mt-1 text-xs font-bold tracking-wide text-black/35">{personality.characterName} · {item.mbti}</p>
          )}
        </div>

        {item.message && (
          <blockquote className="mt-4 rounded-2xl bg-white/75 px-4 py-3 text-sm leading-relaxed text-[#34302C] shadow-sm backdrop-blur-sm">
            “{item.message}”
          </blockquote>
        )}

        {item.contact && (
          <div className="mt-3 rounded-2xl border-2 bg-white/70 px-4 py-3 backdrop-blur-sm" style={{ borderColor: `${accentColor}55` }}>
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-black/35">Contact</p>
            <p className="mt-1 break-words select-text text-sm font-bold" style={{ color: accentColor }}>{item.contact}</p>
          </div>
        )}
      </motion.article>
    </motion.div>
  );
}
