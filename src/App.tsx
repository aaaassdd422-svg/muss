/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Instagram, 
  Facebook, 
  Video, 
  CheckCircle2, 
  Settings, 
  Edit3, 
  Save, 
  Globe, 
  Users, 
  FileText, 
  Sparkles, 
  Heart,
  Share2,
  Play,
  Pause
} from 'lucide-react';

// Custom TikTok icon since Lucide doesn't have official TikTok
const TikTokIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
  </svg>
);

interface SocialHandles {
  instagram: string;
  tiktok: string;
  facebook: string;
  website: string;
}

const DEFAULT_HANDLES: SocialHandles = {
  instagram: 'auiq.etc',
  tiktok: 'alayen.tech',
  facebook: 'alayen.engineering.college',
  website: 'teeng.alayen.edu.iq'
};

// 3D Tilt Button component with interactive touch/mouse tracking
function TiltButton({ 
  href, 
  onClick, 
  icon, 
  title, 
  subtitle 
}: { 
  href: string; 
  onClick: () => void; 
  icon: React.ReactNode; 
  title: string; 
  subtitle: string 
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [transformStyle, setTransformStyle] = useState('');
  const [glossStyle, setGlossStyle] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const dx = (x - xc) / (xc / 12);
    const dy = (y - yc) / (yc / 12);

    setTransformStyle(`perspective(800px) rotateX(${-dy}deg) rotateY(${dx}deg) scale3d(1.03, 1.03, 1.03)`);
    setGlossStyle({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.35
    });
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLAnchorElement>) => {
    if (!ref.current || !e.touches[0]) return;
    const rect = ref.current.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const dx = (x - xc) / (xc / 12);
    const dy = (y - yc) / (yc / 12);

    setTransformStyle(`perspective(800px) rotateX(${-dy}deg) rotateY(${dx}deg) scale3d(1.03, 1.03, 1.03)`);
    setGlossStyle({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.4
    });
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlossStyle(prev => ({ ...prev, opacity: 0 }));
  };

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseLeave}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transformStyle,
        transition: 'transform 0.1s ease-out, box-shadow 0.2s ease-out',
        transformStyle: 'preserve-3d'
      }}
      className="group relative w-full overflow-hidden rounded-2xl p-4 bg-gradient-to-r from-red-950/85 via-zinc-900/95 to-red-900/85 shadow-[0_15px_35px_-5px_rgba(220,38,38,0.4)] border border-red-500/40 backdrop-blur-md cursor-pointer"
    >
      {/* Interactive 3D light reflection following hand/pointer */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${glossStyle.x}% ${glossStyle.y}%, rgba(255,255,255,0.4), transparent 65%)`,
          opacity: glossStyle.opacity
        }}
      />
      <div className="relative flex items-center justify-between text-white" style={{ transform: 'translateZ(25px)' }}>
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-red-600/30 backdrop-blur-md shadow-inner border border-red-400/40 text-red-300">
            {icon}
          </div>
          <div className="text-right">
            <div className="font-bold text-base text-white tracking-wide">{title}</div>
            <div className="text-xs text-red-200/80 dir-ltr text-right">{subtitle}</div>
          </div>
        </div>
        <div className="w-8 h-8 rounded-full bg-red-600/30 border border-red-400/30 flex items-center justify-center group-hover:bg-red-600 transition">
          <span className="text-sm font-bold text-white">←</span>
        </div>
      </div>
    </a>
  );
}

export default function App() {
  const [handles, setHandles] = useState<SocialHandles>(() => {
    const saved = localStorage.getItem('alayen_social_handles');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return DEFAULT_HANDLES;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempHandles, setTempHandles] = useState<SocialHandles>(handles);
  const [soundEnabled] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(9151);

  const videoRef = useRef<HTMLVideoElement>(null);

  // Web Audio API sound generator for clicks
  const playClickSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(580, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) {
      // ignore
    }
  };

  const playSuccessSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const now = ctx.currentTime;
      
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc1.type = 'triangle';
      osc2.type = 'sine';
      
      osc1.frequency.setValueAtTime(440, now);
      osc1.frequency.setValueAtTime(659.25, now + 0.1);
      
      osc2.frequency.setValueAtTime(880, now + 0.1);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now + 0.1);
      osc1.stop(now + 0.35);
      osc2.stop(now + 0.35);
    } catch (e) {
      // ignore
    }
  };

  const handleSaveHandles = (e: React.FormEvent) => {
    e.preventDefault();
    playSuccessSound();
    setHandles(tempHandles);
    localStorage.setItem('alayen_social_handles', JSON.stringify(tempHandles));
    setIsEditing(false);
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        setIsMuted(true);
      });
    }
  }, []);

  const toggleVideoPlay = () => {
    playClickSound();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    }
  };

  const handleLike = () => {
    playSuccessSound();
    if (!liked) {
      setLiked(true);
      setLikeCount(prev => prev + 1);
    } else {
      setLiked(false);
      setLikeCount(prev => prev - 1);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-sans bg-slate-950 text-white flex flex-col items-center justify-start select-none">
      
      {/* Permanent Fixed Background Video (44s drone campus view) with only 5% blur/overlay */}
      <div className="fixed inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.95] contrast-[1.02] scale-105"
          src="/assets/aistudio/video_2026-11-27_20-30-02_b0c50209.mp4"
        />
        {/* Light 5% dimming overlay so the video in the background is fully clear & vivid */}
        <div className="absolute inset-0 bg-slate-950/15 backdrop-blur-[0.5px]" />
      </div>

      {/* Main Container */}
      <main className="relative z-10 w-full max-w-md px-4 py-6 flex flex-col items-center gap-6 pb-12">

        {/* 3D Profile Section */}
        <div className="flex flex-col items-center text-center group">
          <div className="relative mb-4">
            {/* 3D Glow Ring */}
            <div className="absolute -inset-2 bg-gradient-to-r from-red-600 via-amber-500 to-red-700 rounded-full blur-md opacity-75 group-hover:opacity-100 transition duration-500 animate-spin-slow"></div>
            
            {/* 3D Profile Image Card with Perspective Tilt */}
            <div className="relative w-32 h-32 rounded-full p-1.5 bg-gradient-to-br from-red-500 via-slate-900 to-red-900 shadow-2xl transform transition-transform duration-500 hover:scale-105 hover:rotate-3">
              <img 
                src="/assets/aistudio/photo_2026-11-27_20-31-11_8038105a.jpg" 
                alt="شعار الكلية التقنية الهندسية" 
                className="w-full h-full object-cover rounded-full shadow-inner border-2 border-red-500/40"
              />
              <div className="absolute bottom-1 right-1 bg-red-600 text-white p-1.5 rounded-full shadow-lg border-2 border-slate-900">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* College Name & Badge */}
          <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2 drop-shadow-md">
            الكلية التقنية الهندسية
            <span className="inline-block px-2 py-0.5 text-xs font-bold bg-red-600/90 text-white rounded-full border border-red-400/40 shadow-md">
              جامعة العين
            </span>
          </h1>
          
          <p className="text-sm font-medium text-red-200 mt-1 drop-shadow-lg">
            Al-Ayen Iraqi University • تأسست عام 2021
          </p>

          <div className="mt-2.5 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900/80 border border-white/20 text-xs text-slate-200 backdrop-blur-md shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>الصفحة الرسمية الموثقة</span>
          </div>
        </div>



        {/* 3D Interactive Social Buttons with Unified 3D Color and Motion */}
        <div className="w-full flex flex-col gap-4 mt-2">

          {/* Instagram Button */}
          <TiltButton
            href={`https://instagram.com/${handles.instagram}`}
            onClick={playClickSound}
            icon={<Instagram className="w-6 h-6" />}
            title="إنستغرام الرسمي"
            subtitle={`@${handles.instagram}`}
          />

          {/* TikTok Button */}
          <TiltButton
            href={`https://tiktok.com/@${handles.tiktok}`}
            onClick={playClickSound}
            icon={<TikTokIcon className="w-6 h-6" />}
            title="تيك توك الرسمي"
            subtitle={`@${handles.tiktok}`}
          />

          {/* Facebook Button */}
          <TiltButton
            href={`https://facebook.com/${handles.facebook}`}
            onClick={playClickSound}
            icon={<Facebook className="w-6 h-6" />}
            title="فيسبوك الكلية"
            subtitle={handles.facebook}
          />

          {/* Official Website Button */}
          <TiltButton
            href={`https://${handles.website}`}
            onClick={playClickSound}
            icon={<Globe className="w-6 h-6" />}
            title="الموقع الإلكتروني الرسمي"
            subtitle={handles.website}
          />

        </div>

        {/* Like & Share Footer Card */}
        <div className="w-full flex items-center justify-center gap-4 bg-slate-900/70 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-slate-200 shadow-xl">
          <button 
            onClick={handleLike}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-white/20 text-white transition active:scale-95 shadow"
          >
            <Heart className={`w-5 h-5 ${liked ? 'text-red-500 fill-red-500' : 'text-slate-300'}`} />
            <span className="font-bold text-sm">{likeCount}</span>
          </button>

          <button 
            onClick={() => {
              playClickSound();
              if (navigator.share) {
                navigator.share({
                  title: 'الكلية التقنية الهندسية - جامعة العين',
                  url: window.location.href
                }).catch(() => {});
              } else {
                navigator.clipboard.writeText(window.location.href);
                alert('تم نسخ رابط الموقع بنجاح!');
              }
            }}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-white/20 text-white transition active:scale-95 shadow"
          >
            <Share2 className="w-4 h-4 text-slate-300" />
            <span className="text-sm font-medium">مشاركة</span>
          </button>
        </div>

        {/* Footer info */}
        <footer className="text-center text-xs text-slate-400 pt-2 pb-6 space-y-1">
          <p>© 2021 - {new Date().getFullYear()} الكلية التقنية الهندسية • جامعة العين العراقية</p>
          <a 
            href="https://t.me/mka353" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-slate-400 hover:text-white transition inline-block font-medium underline decoration-slate-600 underline-offset-4"
          >
            تصميم وبرمجة: المهندس مصطفى (mka353)
          </a>
          <p className="text-slate-500">جميع الحقوق محفوظة</p>
        </footer>

      </main>

      {/* Settings / Handles Customization Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-lg animate-fadeIn">
          <div className="w-full max-w-sm bg-slate-900 border border-red-500/40 rounded-3xl p-6 shadow-2xl relative text-right">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-red-500" />
                تخصيص حسابات التواصل
              </h3>
              <button 
                onClick={() => setIsEditing(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveHandles} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">يوزر إنستغرام</label>
                <input
                  type="text"
                  value={tempHandles.instagram}
                  onChange={(e) => setTempHandles({ ...tempHandles, instagram: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">يوزر تيك توك</label>
                <input
                  type="text"
                  value={tempHandles.tiktok}
                  onChange={(e) => setTempHandles({ ...tempHandles, tiktok: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">رابط أو اسم فيسبوك</label>
                <input
                  type="text"
                  value={tempHandles.facebook}
                  onChange={(e) => setTempHandles({ ...tempHandles, facebook: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">الموقع الإلكتروني</label>
                <input
                  type="text"
                  value={tempHandles.website}
                  onChange={(e) => setTempHandles({ ...tempHandles, website: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-red-500"
                  required
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-red-950/50"
                >
                  <Save className="w-4 h-4" />
                  حفظ التغييرات
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-3 rounded-xl transition"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
