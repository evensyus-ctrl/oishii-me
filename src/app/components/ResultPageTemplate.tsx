import React from 'react';
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from 'recharts';
import svgPathsMain from "../../imports/svg-k7b94asz4b";
import svgPathsComp from "../../imports/svg-wdoamat5m7";
import { MBTIResultData } from '../types/mbti';

// Merge SVG paths just in case
const sp = { ...svgPathsMain, ...svgPathsComp } as Record<string, string>;

// --- Shared Components ---

const Marquee = ({ color = "black", bgColor = "#e9d5ff", text = "OISHII MEEEE" }) => {
    return (
        <div className="relative h-[24px] w-full overflow-hidden flex items-center shrink-0" style={{ backgroundColor: bgColor }}>
            <div className="absolute top-0 left-0 w-full h-[2px]" style={{ backgroundColor: color === 'white' ? 'white' : 'black' }} />
            <div className="flex animate-marquee whitespace-nowrap" style={{ animationDuration: '30s' }}>
                {Array(20).fill(text).map((t, i) => (
                    <div key={i} className="flex items-center mx-4">
                        <div className="size-[12px] flex items-center justify-center mr-1.5">
                             <svg className="size-full" viewBox="0 0 12 12" fill="none">
                                <circle cx="6" cy="6" r="5.5" stroke={color} />
                                <path d={sp.pd0b5a80} stroke={color} />
                             </svg>
                        </div>
                        <span className={`font-bold text-[11px] ${color === 'white' ? 'text-white' : 'text-[#140000]'} text-[#000000]`} style={{ fontFamily: "'Noto Sans SC', sans-serif" }}>
                            {t}
                        </span>
                    </div>
                ))}
            </div>
            <div className="absolute bottom-0 left-0 w-full h-[2px]" style={{ backgroundColor: color === 'white' ? 'white' : 'black' }} />
        </div>
    );
};

// --- Concentric Circles Decoration ---

function ConcentricCirclesDecor({ size, gradient1, gradient2, id }: { size: number; gradient1: string; gradient2: string; id: string }) {
    const cx = size / 2;
    const cy = size / 2;
    const outerR = size / 2;
    const count = 15;
    const step = outerR / count;
    const radii = Array.from({ length: count }, (_, i) => outerR - i * step);

    return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" className="block">
            {radii.map((r, i) => (
                <g key={i}>
                    <circle cx={cx} cy={cy} r={r} fill={`url(#${id}_g${i})`} />
                    <circle cx={cx} cy={cy} r={r} stroke="white" strokeOpacity="0.58" strokeWidth="0.5" />
                </g>
            ))}
            <defs>
                {radii.map((r, i) => (
                    <linearGradient key={i} id={`${id}_g${i}`} x1={cx} y1={cy - r} x2={cx} y2={cy + r} gradientUnits="userSpaceOnUse">
                        <stop stopColor={gradient1} />
                        <stop offset="1" stopColor={gradient2} />
                    </linearGradient>
                ))}
            </defs>
        </svg>
    );
}

// --- Header Section ---

function Header({ data }: { data: MBTIResultData }) {
    return (
        <div className="flex flex-row h-[123px] w-full shrink-0">
            {/* Left Box */}
            <div className="w-[40%] min-w-[140px] max-w-[180px] h-full relative shrink-0 overflow-hidden" style={{ backgroundColor: data.theme.headerLeftBg }}>
                 {/* NO. Badge */}
                 <div className="absolute left-[14px] top-[14px] flex items-center gap-[6px]">
                    <div className="size-[22px] rounded-full border-[0.5px] border-black flex items-center justify-center shrink-0" />
                    <div className="flex flex-col font-bold text-[#140000] text-[10px] leading-[10px]" style={{ fontFamily: "'Noto Sans SC', sans-serif" }}>
                        <span>NO.</span>
                        <span>{data.id}</span>
                    </div>
                 </div>

                 {/* Decorative Arrow */}
                 <div className="absolute left-[38px] top-[71px] w-[108px] h-[44.5px] pointer-events-none opacity-30">
                     <svg className="block w-full h-full" viewBox="0 0 108 45" fill="none" preserveAspectRatio="none">
                         <path d="M87.8623 0.11312C89.1809 -0.296404 90.5817 0.441023 90.9912 1.7596C95.1933 15.2885 104.489 19.3157 107.999 19.744L107.848 22.2244L107.999 24.7059C104.488 25.1341 95.1932 29.1611 90.9912 42.6903C90.5817 44.0088 89.1809 44.7462 87.8623 44.3368C86.5438 43.9272 85.8074 42.5263 86.2168 41.2078C88.6626 33.333 92.7136 28.0742 96.8203 24.7254H2.5C2.24118 24.7254 1.99163 24.6852 1.75684 24.6121C1.65288 24.5798 1.55272 24.539 1.45508 24.494C0.596921 24.0981 0.000257885 23.2324 0 22.2254C0 20.8447 1.11929 19.7244 2.5 19.7244H96.8203C92.7136 16.3757 88.6626 11.1168 86.2168 3.24203C85.8074 1.92354 86.5439 0.52268 87.8623 0.11312Z" fill="white" />
                     </svg>
                 </div>

                 {/* Hashtags */}
                 <div className="absolute left-[14px] top-[59px] flex flex-col items-start font-bold text-white text-[16px] sm:text-[20px] leading-[1.4] w-[calc(100%-28px)] break-words" style={{ fontFamily: "'Noto Sans SC', sans-serif" }}>
                    {data.hashtags.map((tag, i) => (
                        <p key={i} className="m-0 max-w-full">{tag}</p>
                    ))}
                 </div>
            </div>

            {/* Right Box */}
            <div className="flex-1 h-full relative overflow-hidden flex flex-col justify-center pl-2 sm:pl-4 pr-2" style={{ backgroundColor: data.theme.headerRightBg }}>
                 {/* Decorative Ellipses */}
                 <div className="absolute top-0 right-[60px] flex items-center justify-center h-[123px] w-[58px]">
                     <div className="rotate-180">
                         <svg width="58" height="123" viewBox="0 0 58 123" fill="none">
                             <ellipse cx="29" cy="61.5" rx="29" ry="61.5" fill="url(#ell1)" />
                             <defs>
                                 <linearGradient id="ell1" x1="29" y1="0" x2="29" y2="123" gradientUnits="userSpaceOnUse">
                                     <stop stopColor={data.theme.headerDecorGradientStart} />
                                     <stop offset="1" stopColor={data.theme.headerDecorGradientEnd} />
                                 </linearGradient>
                             </defs>
                         </svg>
                     </div>
                 </div>
                 <div className="absolute top-0 right-0 flex items-center justify-center h-[123px] w-[58px]">
                     <svg width="58" height="123" viewBox="0 0 58 123" fill="none">
                         <ellipse cx="29" cy="61.5" rx="29" ry="61.5" fill="url(#ell2)" />
                         <defs>
                             <linearGradient id="ell2" x1="29" y1="0" x2="29" y2="123" gradientUnits="userSpaceOnUse">
                                 <stop stopColor={data.theme.headerDecorGradientStart} />
                                 <stop offset="1" stopColor={data.theme.headerDecorGradientEnd} />
                             </linearGradient>
                         </defs>
                     </svg>
                 </div>

                 <p className="font-bold text-[#000000] mb-0 relative z-10 leading-[20px] text-[10px] -top-[10px]" style={{ fontFamily: "'Noto Sans SC', sans-serif" }}>
                    YOUR PERSONALITY TYPE IS
                 </p>
                 
                 {/* Character Name Container */}
                 <div className="relative w-full flex items-end justify-start h-[60px] z-10">
                    <span 
                        className={`font-black text-[#000000] tracking-tighter origin-bottom-left leading-none ${
                            data.characterName.length > 5 ? 'text-[32px] sm:text-[40px]' : (data.characterName.length === 5 ? 'text-[36px] sm:text-[48px]' : 'text-[42px] sm:text-[56px]')
                        }`}
                        style={{ 
                            fontFamily: "'Noto Sans SC', sans-serif",
                            whiteSpace: 'nowrap',
                            maxWidth: '100%',
                            display: 'block',
                            textShadow: '2px 2px 0px rgba(255,255,255,0.5)'
                        }}
                    >
                        {data.characterName}
                    </span>
                 </div>
            </div>
        </div>
    )
}

// --- Vertical Strip with Concentric Circles ---

function VerticalStrip({ text, gradient1 = "#A78BFA", gradient2 = "#9164FF", circleGradient1 = "#A78BFA", circleGradient2 = "#9164FF", circleId = "strip" }: {
    text: string;
    gradient1?: string;
    gradient2?: string;
    circleGradient1?: string;
    circleGradient2?: string;
    circleId?: string;
}) {
    return (
        <div className="w-[46px] relative overflow-hidden flex flex-col items-center shrink-0" style={{ background: `linear-gradient(180deg, ${gradient1} 0%, ${gradient2} 100%)` }}>
             {/* Concentric Circles Decoration - top */}
             <div className="absolute left-[-65px] top-0 w-[111px] h-[111px] pointer-events-none">
                 <ConcentricCirclesDecor size={111} gradient1={circleGradient1} gradient2={circleGradient2} id={`${circleId}_top`} />
             </div>
             {/* Concentric Circles Decoration - bottom */}
             <div className="absolute left-[-65px] bottom-0 w-[111px] h-[111px] pointer-events-none">
                 <ConcentricCirclesDecor size={111} gradient1={circleGradient1} gradient2={circleGradient2} id={`${circleId}_bot`} />
             </div>
             {/* Text */}
             <div className="relative z-10 font-bold text-[#000000] text-[20px] leading-[24px] text-center w-[17px] h-full flex items-center justify-center tracking-widest" style={{ fontFamily: "'Noto Sans SC', sans-serif", writingMode: 'vertical-rl', textOrientation: 'upright', whiteSpace: 'pre-wrap' }}>
                {text}
             </div>
        </div>
    )
}

// --- Triangle Pattern Background (for blue box) ---

function TrianglePatternBg({ color = "#5396FF" }: { color?: string }) {
    const trianglePaths = [
        'p1d99960', 'p34030740', 'p1650a200', 'p3cfd3c00', 'p222e95c0', 'p21c95e40',
        'p11bfcdc0', 'p3f23b580', 'p32fa1600', 'p32c10380', 'p22594500', 'p101b3900',
        'p48ee980', 'p248e6e80', 'p24506c80', 'p3b0fcf60', 'p3c791300', 'p3cba8320',
        'peb5ba80', 'p359cb100', 'p5ebc700', 'p102dc080', 'p27de3600', 'p1f3e0e80'
    ];
    return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 191 220" fill="none" preserveAspectRatio="xMidYMid slice">
            <rect width="191" height="220" fill={color} />
            {trianglePaths.map((key) => (
                sp[key] && <path key={key} d={sp[key]} stroke="white" strokeLinecap="round" strokeOpacity="0.07" strokeWidth="4" />
            ))}
        </svg>
    );
}

// --- Diagonal Lines Pattern Background (for traits area) ---

function DiagonalLinesBg() {
    const linePaths = [
        'p24f52b5c', 'p20f01e00', 'p3e4ae80', 'p131e7d00', 'p21a15ec0',
        'p24ff6b00', 'p358a680', 'p21db2700', 'p1007d000', 'p270f5b1d', 'p1f5cdfb0', 'p177f7420',
        'p2e592400', 'p26825a80', 'p37b60d00', 'p23e06e80', 'p54a7380',
        'p33ee6c0', 'p159bc100', 'p30b17fc0', 'p6cbb380', 'p2cf54700', 'p253d2980', 'p1a7c5e80',
        'p1f9c4480', 'p369b9280', 'p29c63400', 'p3fc1ff80', 'p3a698080', 'p3d570880', 'p31400580',
        'p28f42740', 'p3035db00', 'p293257c0', 'pe8ac9c0', 'p23452680',
        'p3f487720', 'pe10bc0', 'p1b17b060', 'p3f579e80', 'p3f6d4ac0', 'p12e76800', 'p1d15a680',
        'p1ce66c00', 'p36a62480', 'p2a837500', 'p3d474350', 'p19638570',
        'p9d8b200', 'p8791fc0', 'p3600b200', 'p31705288', 'p78aa100', 'p148dcd00', 'p1ef42bc0',
        'p15e47700', 'p2497240', 'p33342a00', 'p38da6700', 'p3427f680',
        'p3b8eeb0', 'p1aad0200', 'p1319bae0', 'p356f5880', 'p3fec5cc0', 'p19d04100', 'p387da000',
        'p3718db00', 'p1ff3fc80', 'p21e50c00', 'p348be900', 'pa1e7440',
        'p2f766fdc', 'p18dcbcc0', 'p3fa22a40', 'p28a27880', 'p19e59680', 'pa4e4f80', 'p1a85500',
        'p238c2e00', 'p1b24dd00', 'p29c24980', 'p39753e80', 'pbb7a200',
        'p12022598', 'p2c956a80', 'pa39b560', 'pa51fc80', 'p31d06180', 'p1e1a4880', 'p3c52a880',
        'p2e7ad200', 'p27d54600', 'p4672500', 'p1622cad2', 'p32a18800',
        'pa615340', 'p2719b792', 'p10faa0e0', 'p15196f00', 'p3c35d700', 'p3633bc80', 'p3adbee40',
        'p2826e00', 'p2211b050', 'pfd785e0', 'p3b361a00', 'p2b1a480',
        'p6173500', 'p181200', 'pb57a780', 'p2876c4c0', 'p232df00', 'pa1777c0', 'p229a3680',
        'p20139520', 'p1fe84ce0', 'p3242c180', 'pe3132e0', 'p3784a800',
        'p179a1700', 'p343a4800', 'p3c8bf0c0', 'p14199680', 'p2ebedfc0', 'p28934600', 'p4f9a900',
        'p39782d40', 'p2d2b9fc0', 'p3051a300', 'p2422d400', 'p61b5080',
        'p17cf3580', 'p33718dc0', 'p5b87100', 'p286a9780', 'p3f946680', 'p268865d0', 'p3b4311a0', 'p3d8a3c00', 'p20023d00',
        'p37e0f080', 'pf475600', 'p3494e500'
    ];
    return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 336.668 246.456" fill="none" preserveAspectRatio="xMidYMid slice">
            {linePaths.map((key) => (
                sp[key] ? <path key={key} d={sp[key]} stroke="white" strokeLinecap="round" strokeOpacity="0.17" strokeWidth="4" /> : null
            ))}
        </svg>
    );
}

// --- Food Power Section ---

function FoodPowerRow({ data }: { data: MBTIResultData }) {
    return (
        <div className="flex flex-row w-full flex-1 min-h-[160px] shrink-0">
             {/* Strip */}
             <VerticalStrip
                text="食力指数"
                gradient1={data.theme.foodStripBgStart}
                gradient2={data.theme.foodStripBgEnd}
                circleGradient1={data.theme.foodStripCircleStart}
                circleGradient2={data.theme.foodStripCircleEnd}
                circleId="fp"
             />
             
             {/* Blue Box (Radar + Triangle Pattern) */}
             <div className="flex-[1.22] relative overflow-hidden" style={{ backgroundColor: data.theme.radarBoxBg }}>
                 {/* Triangle Pattern Background */}
                 <TrianglePatternBg color={data.theme.radarBoxBg} />
                 {/* Radar Chart */}
                 <div className="relative z-10 w-full h-full flex flex-col items-center justify-center py-2">
                    <div className="flex-1 w-full min-h-0">
                        <div className="w-full h-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="65%" data={data.radarData}>
                                <PolarGrid stroke="rgba(255, 255, 255, 0.3)" />
                                <PolarAngleAxis 
                                    dataKey="subject" 
                                    tick={{ fill: 'white', fontSize: 10, fontWeight: 'bold' }} 
                                />
                                <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
                                <Radar
                                    name="Mike"
                                    dataKey="value"
                                    stroke="#ffffff"
                                    strokeWidth={2}
                                    fill="#ffffff"
                                    fillOpacity={0.4}
                                />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <p className="text-white leading-[1.4] font-bold text-center max-w-[180px] opacity-95 shrink-0 mb-1 text-[14px] px-[9px] py-[8px]" style={{ fontFamily: "'Noto Sans SC', sans-serif" }}>
                        {data.description}
                    </p>
                 </div>
             </div>

             {/* White Box (Swirl Decor) */}
             <div className="flex-1 relative overflow-hidden flex items-center justify-center isolate" style={{ backgroundColor: data.theme.characterBoxBg }}>
                 {/* 1. Manga Halftone Texture (Comic Book Dots) */}
                 <div className="absolute inset-0 z-0 opacity-[0.08]" 
                      style={{ 
                          backgroundImage: 'radial-gradient(#4f46e5 1.5px, transparent 1.5px)', 
                          backgroundSize: '20px 20px' 
                      }}>
                 </div>

                 {/* 2. Rotating Sunburst / Speed Lines (Focus Effect) */}
                 <div className="absolute inset-0 z-0 opacity-[0.07] overflow-hidden pointer-events-none">
                     <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vh] h-[200vh] rounded-full animate-[spin_60s_linear_infinite]"
                          style={{
                              background: `repeating-conic-gradient(from 0deg, transparent 0deg, transparent 10deg, ${data.theme.characterSunburstColor} 10deg, ${data.theme.characterSunburstColor} 20deg)`
                          }}>
                     </div>
                 </div>

                 {/* 3. Pop Manga Decorative Elements */}
                 {/* Top Right: Floating Plus Signs (Pop Style) */}
                 <div className="absolute top-[12%] right-[15%] flex flex-col gap-3 z-30 pointer-events-none">
                      <div className="flex items-center justify-center size-8 animate-[spin_8s_linear_infinite]">
                          <div className="font-black text-2xl opacity-90 drop-shadow-sm leading-none flex items-center justify-center" style={{ color: data.theme.decorPlusColor }}>+</div>
                      </div>
                      <div className="flex items-center justify-center size-6 ml-5 animate-[spin_6s_linear_infinite]">
                          <div className="font-black text-xl opacity-90 drop-shadow-sm leading-none flex items-center justify-center" style={{ color: data.theme.decorPlusSecondaryColor }}>+</div>
                      </div>
                 </div>

                 {/* Bottom Left: Classic Manga Sparkle (Four-pointed Star) */}
                 <div className="absolute bottom-[18%] left-[10%] z-30 animate-[spin_12s_linear_infinite] pointer-events-none hover:scale-110 transition-transform">
                     <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="drop-shadow-[2px_2px_0px_rgba(0,0,0,0.1)]">
                         <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill={data.theme.decorStarColor} />
                     </svg>
                 </div>

                 {/* Top Left: Memphis/Tech Circle */}
                 <div className="absolute top-[15%] left-[8%] z-30 pointer-events-none">
                     <div className="w-10 h-10 rounded-full border-[3px] border-dashed animate-[spin_12s_linear_infinite]" style={{ borderColor: data.theme.decorCircleColor }}></div>
                 </div>

                 {/* Bottom Right: Speed/Action Lines - Flashing */}
                 <div className="absolute bottom-[25%] right-[8%] z-30 opacity-70 pointer-events-none animate-[pulse_1s_steps(2)_infinite]">
                     <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke={data.theme.decorSpeedLineColor} strokeWidth="4" strokeLinecap="round">
                         <path d="M40 10L10 20" />
                         <path d="M45 20L15 30" />
                         <path d="M40 35L20 40" />
                     </svg>
                 </div>

                 {/* Integrated Figma Container - Scaled for visibility */}
                 <div className="relative flex items-center justify-center transform scale-90 sm:scale-110 z-20 transition-transform duration-700 hover:scale-100 sm:hover:scale-125">
                     {/* Sticker Rim Effect (White Glow for separation) - Breathing */}
                     <div className="absolute inset-0 bg-white/60 blur-xl rounded-full scale-110 -z-10 mix-blend-overlay animate-[pulse_3s_ease-in-out_infinite]"></div>
                     
                     {/* Character Image */}
                    <div className="flex items-center justify-center relative shrink-0 w-[140px] h-[166px] sm:w-[190px] sm:h-[226px]">
                        {/* If SVG component is used, we might need a dynamic loader or just use img tag if provided */}
                        {data.characterImage && (
                            <img src={data.characterImage} alt={data.characterName} className="w-[65%] h-[65%] object-contain" />
                        )}
                    </div>
                 </div>
             </div>
        </div>
    )
}

// --- Traits Section ---

function TraitsRow({ data }: { data: MBTIResultData }) {
    return (
        <div className="flex flex-row w-full flex-1 min-h-[160px] shrink-0">
             {/* Strip */}
             <VerticalStrip
                text="内外特质"
                gradient1={data.theme.traitsStripBgStart}
                gradient2={data.theme.traitsStripBgEnd}
                circleGradient1={data.theme.traitsStripCircleStart}
                circleGradient2={data.theme.traitsStripCircleEnd}
                circleId="tr"
             />
             
             {/* Content Box */}
             <div className="flex-1 relative overflow-hidden flex flex-col justify-center" style={{ backgroundColor: data.theme.traitsBoxBg }}>
                 {/* Background Diagonal Lines Pattern */}
                 <div className="absolute inset-0 pointer-events-none">
                     <DiagonalLinesBg />
                 </div>
                 
                 {/* Content Container - z-10 to sit above bg pattern */}
                 <div className="relative z-10 flex flex-col justify-between gap-[10px] sm:gap-[12px] py-[16px] sm:py-4 w-full h-full overflow-hidden">
                    {data.traits.map((row, i) => (
                      <div 
                        key={i} 
                        className="flex-1 flex gap-[1.5vh] sm:gap-[18px] shrink-0 w-max items-stretch"
                        style={{ 
                            animation: `marquee ${25 + i * 5}s linear infinite`,
                            animationDirection: i % 2 ? 'reverse' : 'normal'
                        }}
                      >
                         {/* Duplicate content 4 times to ensure smooth loop for marquee (translateX -50%) */}
                         {[...row, ...row, ...row, ...row].map((text, j) => (
                            <div key={j} className="bg-white rounded-[16px] sm:rounded-[28px] px-[12px] sm:px-[20px] shadow-[0px_2px_8px_rgba(0,0,0,0.05)] flex items-center justify-center h-full">
                                <span className="font-bold text-[14px] sm:text-[18px] leading-[1.2]" style={{ fontFamily: "'Noto Sans SC', sans-serif", color: data.theme.traitsTagText }}>
                                    {text}
                                </span>
                            </div>
                         ))}
                      </div>
                    ))}
                 </div>
             </div>
        </div>
    )
}

// --- Generic Compatibility Section ---

function GenericCompatibilitySection({ data }: { data: MBTIResultData }) {
  return (
    <div className="flex w-full shrink-0 h-auto min-h-[103px] gap-[1px]" style={{ backgroundColor: data.theme.traitsBoxBg }}>
        {/* Attract Section */}
        <div className="flex-1 relative flex items-center p-2 rounded-tr-[16px]" style={{ backgroundColor: data.theme.compatibilityBg }}>
             <div className="flex flex-row items-center w-full h-full gap-2">
                 {/* Title */}
                 <div className="shrink-0 w-[2.5rem] flex flex-col justify-center">
                    <p className="whitespace-pre-wrap font-['Noto_Sans_SC',sans-serif] text-[14px] sm:text-[16px] font-bold leading-[1.2] text-[#000000]">
                        {data.compatibility.attract.title}
                    </p>
                 </div>
                 {/* Characters */}
                 <div className="flex-1 flex flex-row gap-2 justify-start overflow-x-auto scrollbar-hide">
                    {data.compatibility.attract.characters.map((char, index) => (
                        <div key={index} className="flex flex-col items-center w-[50px] shrink-0 gap-1">
                             <div className="w-[45px] h-[45px] flex items-center justify-center">
                                 {char.image ? <img src={char.image} alt={char.name} className="w-full h-full object-contain" /> : <div className="text-[10px]">No Img</div>}
                             </div>
                             <p className="text-[10px] text-center font-medium leading-tight opacity-80 whitespace-nowrap overflow-hidden text-ellipsis w-full">{char.name}</p>
                        </div>
                    ))}
                 </div>
             </div>
        </div>

        {/* Repel Section */}
        <div className="flex-1 relative flex items-center p-2 rounded-tl-[16px]" style={{ backgroundColor: data.theme.compatibilityBg }}>
             <div className="flex flex-row items-center w-full h-full gap-2">
                 {/* Title */}
                 <div className="shrink-0 w-[2.5rem] flex flex-col justify-center">
                    <p className="whitespace-pre-wrap font-['Noto_Sans_SC',sans-serif] text-[14px] sm:text-[16px] font-bold leading-[1.2] text-[#000000]">
                        {data.compatibility.repel.title}
                    </p>
                 </div>
                 {/* Characters */}
                 <div className="flex-1 flex flex-row gap-2 justify-start overflow-x-auto scrollbar-hide">
                    {data.compatibility.repel.characters.map((char, index) => (
                        <div key={index} className="flex flex-col items-center w-[50px] shrink-0 gap-1">
                             <div className="w-[45px] h-[45px] flex items-center justify-center">
                                 {char.image ? <img src={char.image} alt={char.name} className="w-full h-full object-contain" /> : <div className="text-[10px]">No Img</div>}
                             </div>
                             <p className="text-[10px] text-center font-medium leading-tight opacity-80 whitespace-nowrap overflow-hidden text-ellipsis w-full">{char.name}</p>
                        </div>
                    ))}
                 </div>
             </div>
        </div>
    </div>
  );
}

// --- Main Page ---

export default function ResultPageTemplate({ data, onRestart, onSave }: { data: MBTIResultData; onRestart?: () => void; onSave?: () => void }) {
  return (
    <>
    <style>{`
      @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .animate-marquee {
        animation: marquee 10s linear infinite;
      }
      /* Hide scrollbar for Chrome, Safari and Opera */
      .scrollbar-hide::-webkit-scrollbar {
        display: none;
      }
      /* Hide scrollbar for IE, Edge and Firefox */
      .scrollbar-hide {
        -ms-overflow-style: none;  /* IE and Edge */
        scrollbar-width: none;  /* Firefox */
      }
    `}</style>
    
    <div className="w-full h-full flex flex-col relative overflow-hidden" style={{ backgroundColor: data.theme.backgroundMain }}>
        {/* Scrollable Area - Content fills remaining space above Footer */}
        <div className="flex-1 flex flex-col overflow-y-auto scrollbar-hide pb-[120px]">
            <Header data={data} />
            <Marquee color="black" bgColor={data.theme.headerMarqueeBg} />
            <FoodPowerRow data={data} />
            <TraitsRow data={data} />
            
            <GenericCompatibilitySection data={data} />
        </div>

        {/* Footer Area (Fixed) */}
        <div className="fixed bottom-0 left-0 w-full z-50">
             {/* Bottom Marquee */}
             <Marquee color="white" bgColor={data.theme.footerMarqueeBg} />
             
             {/* Button Bar */}
             <div className="h-[96px] bg-white flex items-center px-[13px] gap-[8px] shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
                  {/* Refresh */}
                  <div 
                    onClick={onRestart}
                    className="h-[56px] w-[90px] rounded-[16px] flex items-center justify-center cursor-pointer active:scale-95 transition-transform shrink-0" 
                    style={{ backgroundColor: data.theme.refreshBtnBg }}
                  >
                     <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                         <path d={sp.p19e1e300} stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                         <path d="M26.25 3.75V10H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                     </svg>
                  </div>
                  {/* Save */}
                  <div 
                    onClick={onSave}
                    className="h-[56px] flex-1 rounded-[16px] flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform" 
                    style={{ backgroundColor: data.theme.saveBtnBg }}
                  >
                      <span className="font-bold text-white text-[20px] leading-[22px]" style={{ fontFamily: "'Noto Sans SC', sans-serif" }}>保存结果</span>
                      <svg className="m-[0px] mx-[-1px] my-[0px] mx-[-1px] my-[0px] mx-[-2px] my-[0px] mx-[-2px] my-[0px] mx-[-2px] my-[0px] mx-[-3px] my-[0px] mx-[-3px] my-[0px] mx-[-3px] my-[0px] mx-[-4px] my-[0px] mx-[-4px] my-[0px] mx-[-4px] my-[0px] mx-[-4px] my-[0px] mx-[-5px] my-[0px] mx-[-5px] my-[0px] mx-[-5px] my-[0px] mx-[-5px] my-[0px] mx-[-6px] my-[0px] mx-[-6px] my-[0px] mx-[-6px] my-[0px]" width="32" height="32" viewBox="0 0 32 32" fill="none">
                         <path d={sp.p26f31180} stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                         <path d={sp.pdbcea00} stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                  </div>
             </div>
        </div>
    </div>
    </>
  );
}
