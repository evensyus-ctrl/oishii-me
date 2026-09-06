import React, { useState } from 'react';
import { motion } from 'motion/react';

interface PostComposerProps {
  photoSrc: string;
  characterName?: string;
  characterImage?: string;
  accentColor?: string;
  onBack: () => void;
  onCancel: () => void;
  onPublish: (details: { message: string; contact: string }) => Promise<void>;
}

export function PostComposer({
  photoSrc,
  characterName,
  characterImage,
  accentColor = '#23425E',
  onBack,
  onCancel,
  onPublish,
}: PostComposerProps) {
  const [message, setMessage] = useState('');
  const [contact, setContact] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isPublishing) return;

    setIsPublishing(true);
    setError('');
    try {
      await onPublish({ message, contact });
    } catch (publishError) {
      console.error('Failed to publish post:', publishError);
      setError('发布失败，请检查网络后重试。');
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[70] overflow-y-auto bg-black/75 px-4 py-6 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => event.stopPropagation()}
      onTouchStart={(event) => event.stopPropagation()}
    >
      <motion.form
        onSubmit={handleSubmit}
        initial={{ y: 24, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 24, opacity: 0, scale: 0.98 }}
        className="mx-auto w-full max-w-sm overflow-hidden rounded-[32px] bg-[#FFFDF8] shadow-2xl"
      >
        <div className="flex items-center justify-between px-5 pb-3 pt-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/40">Post myself</p>
            <h2 className="mt-1 text-xl font-black text-[#20242A]">编辑你的拍立得</h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="关闭发布编辑"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/5 text-xl text-black/60 transition hover:bg-black/10"
          >
            ×
          </button>
        </div>

        <div className="px-5">
          <div className="relative mx-auto w-[72%] rotate-[-1deg] bg-white p-3 pb-11 shadow-[0_12px_35px_rgba(35,31,27,0.18)]">
            <div className="aspect-[3/4] overflow-hidden bg-[#F3F0EA]">
              <img src={photoSrc} alt="待发布照片" className="h-full w-full object-cover" />
            </div>
            {characterImage && (
              <img
                src={characterImage}
                alt={characterName || '人格角色'}
                className="absolute -right-6 -top-6 h-16 w-16 rotate-[8deg] object-contain drop-shadow-md"
              />
            )}
            <p className="absolute bottom-3 left-0 w-full truncate px-4 text-center font-['ZCOOL_KuaiLe'] text-base" style={{ color: accentColor }}>
              {characterName || '神秘食客'}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4 px-5">
          <label className="block">
            <span className="mb-2 flex items-center justify-between text-sm font-bold text-[#20242A]">
              <span>想说的话</span>
              <span className="text-[11px] font-medium text-black/35">{message.length}/180</span>
            </span>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={180}
              rows={3}
              placeholder="写下一句话，让别人更了解你……"
              className="w-full resize-none rounded-2xl border-2 border-black/10 bg-white px-4 py-3 text-sm text-[#20242A] outline-none transition placeholder:text-black/25 focus:border-black/30"
            />
          </label>

          <label className="block">
            <span className="mb-2 flex items-center justify-between text-sm font-bold text-[#20242A]">
              <span>联系方式</span>
              <span className="text-[11px] font-medium text-black/35">选填</span>
            </span>
            <input
              value={contact}
              onChange={(event) => setContact(event.target.value)}
              maxLength={120}
              placeholder="微信、邮箱或社交账号"
              className="h-12 w-full rounded-2xl border-2 border-black/10 bg-white px-4 text-sm text-[#20242A] outline-none transition placeholder:text-black/25 focus:border-black/30"
            />
            <p className="mt-2 text-[11px] leading-relaxed text-black/45">
              填写后会公开显示在拍立得详情中；不填写则不会出现联系方式区域。
            </p>
          </label>

          {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-600">{error}</p>}
        </div>

        <div className="mt-5 flex gap-3 border-t border-black/5 bg-white/60 p-5">
          <button
            type="button"
            onClick={onBack}
            disabled={isPublishing}
            className="h-12 rounded-2xl border-2 border-black/10 px-5 text-sm font-bold text-black/55 transition hover:bg-black/5 disabled:opacity-40"
          >
            重选照片
          </button>
          <button
            type="submit"
            disabled={isPublishing}
            className="h-12 flex-1 rounded-2xl px-5 text-sm font-black text-white shadow-lg transition active:translate-y-0.5 disabled:cursor-wait disabled:opacity-60"
            style={{ backgroundColor: accentColor }}
          >
            {isPublishing ? '发布中…' : '发布到画布'}
          </button>
        </div>
      </motion.form>
    </motion.div>
  );
}
