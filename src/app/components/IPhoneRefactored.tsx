import React from 'react';
import svgPaths from "../../imports/svg-k7b94asz4b";
import { FoodPowerRadar } from './FoodPowerRadar';
import { CompatibilitySection } from './CompatibilitySection';

// SVG path key type helper
const sp = svgPaths as Record<string, string>;

// --- Shared Components ---

const Marquee = ({ color = "black", bgColor = "#e9d5ff" }) => {
    return (
        <div className="relative h-[24px] w-full overflow-hidden flex items-center shrink-0" style={{ backgroundColor: bgColor }}>
            <div className="absolute top-0 left-0 w-full h-[2px]" style={{ backgroundColor: color === 'white' ? 'white' : 'black' }} />
            <div className="flex animate-marquee whitespace-nowrap" style={{ animationDuration: '30s' }}>
                {Array(20).fill("OISHII MEEEE").map((text, i) => (
                    <div key={i} className="flex items-center mx-4">
                        <div className="size-[12px] flex items-center justify-center mr-1.5">
                             <svg className="size-full" viewBox="0 0 12 12" fill="none">
                                <circle cx="6" cy="6" r="5.5" stroke={color} />
                                {/* Use a globe-like path if available, or fallback to the existing key if valid. 
                                    If pd0b5a80 is the one from the original file, we use it. */}
                                <path d={sp.pd0b5a80} stroke={color} />
                             </svg>
                        </div>
                        <span className={`font-bold text-[11px] ${color === 'white' ? 'text-white' : 'text-[#140000]'} text-[#000000]`} style={{ fontFamily: "'Noto Sans SC', sans-serif" }}>
                            {text}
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

function Header() {
    return (
        <div className="flex flex-row h-[123px] w-full shrink-0">
            {/* Left Box */}
            <div className="w-[155px] h-full bg-[#9164ff] relative shrink-0 overflow-hidden">
                 {/* NO. Badge */}
                 <div className="absolute left-[14px] top-[14px] flex items-center gap-[6px]">
                    <div className="size-[22px] rounded-full border-[0.5px] border-black flex items-center justify-center shrink-0" />
                    <div className="flex flex-col font-bold text-[#140000] text-[10px] leading-[10px]" style={{ fontFamily: "'Noto Sans SC', sans-serif" }}>
                        <span>NO.</span>
                        <span>0000000001</span>
                    </div>
                 </div>

                 {/* Decorative Arrow */}
                 <div className="absolute left-[38px] top-[71px] w-[108px] h-[44.5px] pointer-events-none opacity-30">
                     <svg className="block w-full h-full" viewBox="0 0 108 45" fill="none" preserveAspectRatio="none">
                         <path d="M87.8623 0.11312C89.1809 -0.296404 90.5817 0.441023 90.9912 1.7596C95.1933 15.2885 104.489 19.3157 107.999 19.744L107.848 22.2244L107.999 24.7059C104.488 25.1341 95.1932 29.1611 90.9912 42.6903C90.5817 44.0088 89.1809 44.7462 87.8623 44.3368C86.5438 43.9272 85.8074 42.5263 86.2168 41.2078C88.6626 33.333 92.7136 28.0742 96.8203 24.7254H2.5C2.24118 24.7254 1.99163 24.6852 1.75684 24.6121C1.65288 24.5798 1.55272 24.539 1.45508 24.494C0.596921 24.0981 0.000257885 23.2324 0 22.2254C0 20.8447 1.11929 19.7244 2.5 19.7244H96.8203C92.7136 16.3757 88.6626 11.1168 86.2168 3.24203C85.8074 1.92354 86.5439 0.52268 87.8623 0.11312Z" fill="white" />
                     </svg>
                 </div>

                 {/* Hashtags */}
                 <div className="absolute left-[14px] top-[59px] flex flex-col items-start font-bold text-white text-[20px] leading-[24px]" style={{ fontFamily: "'Noto Sans SC', sans-serif" }}>
                    <p className="m-0">#审美极佳</p>
                    <p className="m-0">#感性敏锐</p>
                 </div>
            </div>

            {/* Right Box */}
            <div className="flex-1 h-full bg-[#d7b3fd] relative overflow-hidden flex flex-col justify-center pl-4 pr-2">
                 {/* Decorative Ellipses */}
                 <div className="absolute top-0 right-[60px] flex items-center justify-center h-[123px] w-[58px]">
                     <div className="rotate-180">
                         <svg width="58" height="123" viewBox="0 0 58 123" fill="none">
                             <ellipse cx="29" cy="61.5" rx="29" ry="61.5" fill="url(#ell1)" />
                             <defs>
                                 <linearGradient id="ell1" x1="29" y1="0" x2="29" y2="123" gradientUnits="userSpaceOnUse">
                                     <stop stopColor="#D8B4FE" />
                                     <stop offset="1" stopColor="#A1A2FB" />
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
                                 <stop stopColor="#D8B4FE" />
                                 <stop offset="1" stopColor="#A1A2FB" />
                             </linearGradient>
                         </defs>
                     </svg>
                 </div>

                 <p className="font-bold text-[#140000] mb-0 relative z-10 leading-[20px] text-[10px] -top-[10px]" style={{ fontFamily: "'Noto Sans SC', sans-serif" }}>
                    YOUR PERSONALITY TYPE IS
                 </p>
                 <p className="font-black text-[#140000] text-[48px] leading-[54px] relative z-10 whitespace-nowrap tracking-tighter m-[0px] top-[9px]" style={{ fontFamily: "'Noto Sans SC', sans-serif" }}><span className="font-bold italic">流心大福</span></p>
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
             <div className="relative z-10 font-bold text-[#140000] text-[20px] leading-[24px] text-center w-[17px] h-full flex items-center justify-center tracking-widest" style={{ fontFamily: "'Noto Sans SC', sans-serif", writingMode: 'vertical-rl', textOrientation: 'upright', whiteSpace: 'pre-wrap' }}>
                {text}
             </div>
        </div>
    )
}

// --- Triangle Pattern Background (for blue box) ---

function TrianglePatternBg() {
    const trianglePaths = [
        'p1d99960', 'p34030740', 'p1650a200', 'p3cfd3c00', 'p222e95c0', 'p21c95e40',
        'p11bfcdc0', 'p3f23b580', 'p32fa1600', 'p32c10380', 'p22594500', 'p101b3900',
        'p48ee980', 'p248e6e80', 'p24506c80', 'p3b0fcf60', 'p3c791300', 'p3cba8320',
        'peb5ba80', 'p359cb100', 'p5ebc700', 'p102dc080', 'p27de3600', 'p1f3e0e80'
    ];
    return (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 191 220" fill="none" preserveAspectRatio="xMidYMid slice">
            <rect width="191" height="220" fill="#5396FF" />
            {trianglePaths.map((key) => (
                sp[key] && <path key={key} d={sp[key]} stroke="white" strokeLinecap="round" strokeOpacity="0.07" strokeWidth="4" />
            ))}
        </svg>
    );
}

// --- Diagonal Lines Pattern Background (for traits area) ---

function DiagonalLinesBg() {
    // Using the actual Figma diagonal line paths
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

function FoodPowerRow() {
    return (
        <div className="flex flex-row w-full flex-1 min-h-[160px] shrink-0">
             {/* Strip */}
             <VerticalStrip
                text="食力指数"
                gradient1="#a78bfa"
                gradient2="#a78bfa"
                circleGradient1="#A78BFA"
                circleGradient2="#9164FF"
                circleId="fp"
             />
             
             {/* Blue Box (Radar + Triangle Pattern) */}
             <div className="flex-[1.22] bg-[#5396FF] relative overflow-hidden">
                 {/* Triangle Pattern Background */}
                 <TrianglePatternBg />
                 {/* Radar Chart */}
                 <div className="relative z-10 w-full h-full flex flex-col items-center justify-center py-2">
                    <div className="flex-1 w-full min-h-0">
                        <FoodPowerRadar />
                    </div>
                    <p className="text-white leading-[1.4] font-bold text-center max-w-[180px] opacity-95 shrink-0 mb-1 text-[12px] px-[9px] py-[8px]" style={{ fontFamily: "'Noto Sans SC', sans-serif" }}>
                        对美有极强的感知力，你像糯米一样温和，内心却藏着细腻的流光。
                    </p>
                 </div>
             </div>

             {/* White Box (Swirl Decor) */}
             <div className="flex-1 bg-slate-50 relative overflow-hidden flex items-center justify-center isolate">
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
                              background: 'repeating-conic-gradient(from 0deg, transparent 0deg, transparent 10deg, #6366f1 10deg, #6366f1 20deg)'
                          }}>
                     </div>
                 </div>

                 {/* 3. Pop Manga Decorative Elements */}
                 {/* Top Right: Floating Plus Signs (Pop Style) */}
                 <div className="absolute top-[12%] right-[15%] flex flex-col gap-3 z-30 animate-[bounce_3s_infinite] pointer-events-none">
                      <div className="text-indigo-400 font-black text-2xl opacity-90 rotate-12 drop-shadow-sm">+</div>
                      <div className="text-pink-400 font-black text-xl opacity-90 -rotate-12 ml-5 drop-shadow-sm animate-[pulse_3s_ease-in-out_infinite]">+</div>
                 </div>

                 {/* Bottom Left: Classic Manga Sparkle (Four-pointed Star) */}
                 <div className="absolute bottom-[18%] left-[10%] z-30 animate-[pulse_3s_ease-in-out_infinite] pointer-events-none hover:scale-110 transition-transform">
                     <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="drop-shadow-[2px_2px_0px_rgba(0,0,0,0.1)] transform -rotate-12">
                         <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="#F472B6" />
                     </svg>
                 </div>

                 {/* Top Left: Memphis/Tech Circle */}
                 <div className="absolute top-[15%] left-[8%] z-30 pointer-events-none">
                     <div className="w-10 h-10 rounded-full border-[3px] border-blue-300/80 border-dashed animate-[spin_12s_linear_infinite]"></div>
                 </div>

                 {/* Bottom Right: Speed/Action Lines - Flashing */}
                 <div className="absolute bottom-[25%] right-[8%] z-30 opacity-70 pointer-events-none animate-[pulse_1s_steps(2)_infinite]">
                     <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" className="text-purple-400" strokeWidth="4" strokeLinecap="round">
                         <path d="M40 10L10 20" />
                         <path d="M45 20L15 30" />
                         <path d="M40 35L20 40" />
                     </svg>
                 </div>

                 {/* Floating Geometric Particles */}
                 
                 
                 
                 

                 {/* Integrated Figma Container - Scaled for visibility */}
                 <div className="relative flex items-center justify-center transform scale-90 sm:scale-110 z-20 transition-transform duration-700 hover:scale-100 sm:hover:scale-125">
                     {/* Sticker Rim Effect (White Glow for separation) - Breathing */}
                     <div className="absolute inset-0 bg-white/60 blur-xl rounded-full scale-110 -z-10 mix-blend-overlay animate-[pulse_3s_ease-in-out_infinite]"></div>
                     <div className="flex h-[226.386px] items-center justify-center relative shrink-0 w-[190.361px]">
                         <div className="flex-none rotate-[22.94deg] w-[125.069px] h-[192.894px] relative">
                             <div className="bg-clip-padding border-0 border-transparent border-solid overflow-visible relative rounded-[inherit] size-full">
                                 {/* Group 2 */}
                                 <div className="absolute contents inset-[9.95%_-8.79%_9.95%_-12.24%]">
                                     {/* Background Swirl Vector */}
                                     <div className="absolute inset-[9.95%_0]">
                                         <svg className="absolute block inset-0 w-full h-full" fill="none" viewBox="0 0 125.069 154.498" preserveAspectRatio="none">
                                             <path d="M63.3429 0.00592093C97.5073 0.540321 125.069 34.9185 125.069 77.2486C125.069 119.912 97.0725 154.497 62.536 154.498L61.7265 154.491C27.562 153.957 0 119.578 0 77.2486C0.000164793 34.5853 27.9981 0 62.5351 0L63.3429 0.00592093ZM62.5351 0.866147C49.5075 0.86632 37.5854 9.25539 28.8764 23.0874C20.1744 36.9082 14.7635 56.0546 14.7634 77.2486C14.7634 98.4428 20.1744 117.59 28.8764 131.411C37.4492 145.026 49.1352 153.368 61.9244 153.625C62.1278 153.628 62.3313 153.631 62.5351 153.631C62.7382 153.631 62.9415 153.629 63.1441 153.626C75.934 153.369 87.6211 145.027 96.1951 131.411C104.896 117.59 110.307 98.4428 110.307 77.2486C110.307 56.0547 104.896 36.9081 96.1951 23.0874C87.486 9.2553 75.5628 0.866277 62.5351 0.866147ZM62.5342 2.91478L63.0807 2.92156C86.2023 3.43571 104.856 36.5166 104.856 77.2495C104.855 118.303 85.9076 151.583 62.5342 151.583L61.987 151.577C38.8657 151.063 20.2125 117.982 20.2123 77.2495C20.2124 36.1962 39.1608 2.9151 62.5342 2.91478ZM77.2528 3.60161C96.9201 13.5073 111.173 42.7339 111.173 77.2486L111.17 78.2475C110.898 112.329 96.7287 141.088 77.2495 150.897C86.5545 147.361 94.9028 140.548 101.588 131.362C111.642 117.547 117.888 98.4168 117.888 77.2486C117.888 56.0806 111.642 36.9515 101.588 23.1356C94.9037 13.9512 86.5566 7.13845 77.2528 3.60161ZM47.8115 3.60331C38.5104 7.14085 30.1664 13.9534 23.4841 23.1356C13.4295 36.9515 7.18385 56.0804 7.18378 77.2486C7.18381 98.4168 13.4295 117.547 23.4841 131.362C30.1675 140.546 38.5137 147.358 47.8166 150.896C28.1496 140.99 13.8972 111.763 13.8972 77.2486C13.8973 42.7369 28.1469 13.5115 47.8115 3.60331ZM62.5342 4.214C53.7444 4.21418 45.3845 11.8884 39.1458 25.2367C32.956 38.4805 29.0921 56.8683 29.0921 77.2486C29.0921 97.6286 32.956 116.017 39.1458 129.26C45.3845 142.609 53.7443 150.283 62.5342 150.283C71.3243 150.283 79.6848 142.609 85.9236 129.26C92.113 116.017 95.9769 97.6286 95.9769 77.2486C95.9769 56.8683 92.113 38.4805 85.9236 25.2367C79.6848 11.8882 71.3242 4.214 62.5342 4.214ZM43.0477 4.76803C18.6129 14.8535 0.866277 43.3836 0.866147 77.2486C0.866147 111.121 18.621 139.658 43.0646 149.737C21.613 138.854 6.31769 110.506 6.31763 77.2486C6.31774 43.9999 21.6047 15.6577 43.0477 4.76803ZM82.0251 4.76888C103.467 15.6593 118.754 44.0008 118.754 77.2486L118.75 78.2475C118.446 111.066 103.249 138.952 82.0192 149.731C106.456 139.646 124.203 111.115 124.203 77.2486C124.203 43.3849 106.458 14.8554 82.0251 4.76888ZM72.0645 5.74668C86.6181 14.61 97.2752 43.2663 97.2761 77.2486C97.2761 111.231 86.6181 139.887 72.0645 148.75C79.5566 145.609 86.3269 138.834 91.7076 129.383C99.2795 116.084 103.989 97.6537 103.99 77.2495C103.99 56.8451 99.2795 38.4146 91.7076 25.1157C86.3269 15.6651 79.5569 8.88831 72.0645 5.74668ZM53.0016 5.74752C45.5104 8.8897 38.741 15.6664 33.361 25.1157C25.7895 38.4146 21.0785 56.8453 21.0785 77.2495C21.0785 97.6537 25.7894 116.084 33.361 129.383C38.7409 138.832 45.5106 145.607 53.0016 148.749C38.4492 139.884 27.7928 111.229 27.7928 77.2486C27.7929 43.2682 38.4491 14.6126 53.0016 5.74752ZM62.5342 5.83042C78.233 5.83042 90.9601 37.8059 90.9601 77.2495L90.9506 79.0925C90.5617 117.684 77.9876 148.669 62.5342 148.669L62.1672 148.663C46.8824 148.176 34.505 117.378 34.1189 79.0925L34.1096 77.2495C34.1096 37.8063 46.8358 5.83094 62.5342 5.83042ZM62.5342 7.56272C59.2428 7.56284 55.9294 9.232 52.7318 12.6302C49.531 16.0318 46.5689 21.0476 44.045 27.3894C39.0007 40.0633 35.8419 57.6909 35.8419 77.2495C35.8419 96.8084 39.0007 114.435 44.045 127.11C46.569 133.452 49.531 138.467 52.7318 141.869C55.9294 145.267 59.2429 146.936 62.5342 146.937C65.8258 146.937 69.1399 145.267 72.3376 141.869C75.5384 138.467 78.5004 133.452 81.0245 127.11C86.0687 114.435 89.2278 96.8084 89.2278 77.2495C89.2278 57.6909 86.0687 40.0633 81.0245 27.3894C78.5004 21.0477 75.5384 16.0318 72.3376 12.6302C69.1399 9.23191 65.8259 7.56272 62.5342 7.56272ZM62.5335 11.6608C74.7435 11.6608 84.6421 41.0258 84.6422 77.2495L84.6346 78.9429C84.3318 114.384 74.5526 142.838 62.5335 142.838C50.3237 142.837 40.4256 113.472 40.4256 77.2495C40.4256 41.0267 50.3237 11.6621 62.5335 11.6608ZM62.5335 13.8262C60.4186 13.8266 58.0679 15.0956 55.622 18.1646C53.1933 21.2123 50.9099 25.756 48.9525 31.5627C45.0452 43.1547 42.591 59.3078 42.591 77.2495C42.591 95.1913 45.0452 111.344 48.9525 122.937C50.9099 128.743 53.1932 133.287 55.622 136.334C58.0679 139.404 60.4186 140.673 62.5335 140.673C64.6484 140.673 66.9996 139.404 69.4457 136.334C71.8745 133.287 74.1578 128.743 76.1152 122.937C80.0225 111.344 82.4768 95.1913 82.4768 77.2495C82.4768 59.3078 80.0225 43.1547 76.1152 31.5627C74.1578 25.7557 71.8745 21.2123 69.4457 18.1646C66.9996 15.0952 64.6485 13.8262 62.5335 13.8262ZM62.7271 17.7865C70.8022 18.1936 77.3171 44.3333 77.3171 76.5195L77.3121 78.0361C77.1097 109.775 70.5717 135.258 62.536 135.258L62.3448 135.253C54.2697 134.846 47.7548 108.706 47.7548 76.5195C47.7548 44.0799 54.3729 17.7822 62.536 17.7814L62.7271 17.7865ZM62.536 20.3798C61.9725 20.3801 60.7003 20.8943 59.0155 23.726C57.4312 26.3892 55.9132 30.4156 54.6036 35.6194C51.9946 45.9873 50.3533 60.449 50.3533 76.5195C50.3533 92.5902 51.9947 107.051 54.6036 117.419C55.9131 122.623 57.4312 126.651 59.0155 129.314C60.7002 132.145 61.9725 132.66 62.536 132.66C63.0994 132.66 64.3715 132.145 66.0563 129.314C67.6408 126.651 69.1579 122.624 70.4675 117.419C73.0764 107.051 74.7187 92.5902 74.7187 76.5195C74.7187 60.449 73.0765 45.9873 70.4675 35.6194C69.158 30.4159 67.6407 26.3891 66.0563 23.726C64.3716 20.8942 63.0994 20.3799 62.536 20.3798Z" fill="#E0EDFF" />
                                         </svg>
                                     </div>

                                     {/* Group 1 -> Group -> Character (Counter-Rotated) */}
                                     <div className="absolute contents inset-[10.36%_-8.79%_15.67%_-12.24%]">
                                         {/* Svg Body */}
                                         <div className="absolute flex inset-[12.55%_-8.79%_15.67%_-10.81%] items-center justify-center">
                                             <div className="flex-none h-[99.425px] rotate-[-22.94deg] w-[120.354px]">
                                                 <div className="relative size-full">
                                                     <svg className="absolute block inset-0 w-full h-full" fill="none" viewBox="0 0 120.354 99.425" preserveAspectRatio="none">
                                                         <g>
                                                             <path clipRule="evenodd" d="M43.0444 15.6778C43.0153 15.5447 42.9968 15.4115 42.9915 15.3051C42.8962 13.1488 43.6528 9.74149 45.142 8.06441C46.5492 6.49381 50.4746 5.45545 52.0644 7.23902C52.3077 7.50522 52.5616 7.74491 52.8129 8.01111C53.0642 8.2507 53.3155 8.49036 53.5562 8.75656C53.7546 8.96952 53.9371 9.26213 54.1196 9.52833C54.347 9.8744 54.5719 10.1941 54.8285 10.4337C54.8999 10.5135 55.0428 10.753 55.1962 10.9926C55.4501 11.4185 55.741 11.8978 55.8072 11.7647C56.0849 11.2323 56.3071 10.6466 56.532 10.0609C56.8097 9.34218 57.09 8.59668 57.4815 7.93117C58.9125 5.45548 60.2774 3.19284 62.8988 2.36761C65.5995 1.48914 69.1678 2.04809 69.882 5.61522C70.1571 7.02609 70.3343 8.27714 70.3343 9.82112C70.3343 10.0075 70.329 10.2207 70.3237 10.407C70.292 11.6582 70.2682 12.6429 71.5458 11.5249C73.7545 9.60819 76.9312 7.58501 79.579 9.15561C81.7983 10.46 82.5734 13.6013 82.6527 16.2367C104.025 24.0365 118.37 43.0969 118.37 59.3619C118.37 80.392 96.4736 97.4288 64.3325 97.4288C32.1941 97.4288 1.98391 80.392 1.98391 59.3619C1.98391 42.6975 19.6852 23.0782 43.0444 15.6778Z" fill="#F1E5FF" fillRule="evenodd" />
                                                             <path d="M43.0444 15.6774L43.6395 17.5673C44.6287 17.2479 45.2107 16.2363 44.9753 15.2247L43.0444 15.6774ZM82.6527 16.2363L80.6714 16.3162C80.6952 17.1148 81.2137 17.8337 81.9781 18.1266L82.6527 16.2363ZM41.0102 15.3846C41.0208 15.6508 41.0578 15.8904 41.1134 16.13L44.9753 15.2247C44.9726 15.1981 44.9727 15.1981 44.9727 15.1981L41.0102 15.3846ZM43.6659 6.73296C42.629 7.90426 41.9625 9.50139 41.5604 10.9655C41.1504 12.4829 40.952 14.0802 41.0102 15.3846L44.9727 15.1981C44.9356 14.3728 45.0678 13.2017 45.3853 12.0304C45.7106 10.8591 46.1682 9.92743 46.6179 9.42164L43.6659 6.73296ZM53.5402 5.88093C52.0563 4.23047 49.7894 4.1508 48.1944 4.417C46.5439 4.70983 44.7504 5.53505 43.6659 6.73296L46.6179 9.42164C46.938 9.04896 47.8135 8.54311 48.8742 8.35677C49.9904 8.17042 50.4825 8.43651 50.5883 8.56961L53.5402 5.88093ZM54.2015 6.57308C53.9423 6.30688 53.7333 6.12051 53.5402 5.88093L50.5883 8.56961C50.8819 8.88906 51.1807 9.18206 51.4267 9.42164L54.2015 6.57308ZM55.0321 7.42512C54.7411 7.10567 54.4449 6.81267 54.2015 6.57308L51.4267 9.42164C51.686 9.68785 51.8897 9.87419 52.0801 10.0872L55.0321 7.42512ZM55.7648 8.41006C55.5982 8.17047 55.3389 7.77118 55.0321 7.42512L52.0801 10.0872C52.17 10.1936 52.2758 10.3533 52.4769 10.6461L55.7648 8.41006ZM56.1959 8.99563C56.1245 8.94239 56.0214 8.78274 55.7648 8.41006L52.4769 10.6461C52.67 10.9389 53.0165 11.4712 53.4582 11.8972L56.1959 8.99563ZM56.889 9.95392C56.8175 9.84744 56.7277 9.68765 56.6457 9.55455C56.6086 9.50131 56.4314 9.23521 56.1959 8.99563L53.4582 11.8972C53.4238 11.8439 53.3947 11.8175 53.3762 11.7909C53.355 11.7909 53.3419 11.7642 53.3287 11.7376C53.3101 11.7376 53.2969 11.711 53.2943 11.711C53.289 11.6843 53.2943 11.711 53.3181 11.7376C53.3392 11.7642 53.363 11.8173 53.3948 11.8705C53.4292 11.9238 53.4636 11.9771 53.5006 12.0304L56.889 9.95392ZM54.0402 10.8589C54.1592 10.6193 54.3867 10.3001 54.7835 10.0605C55.2014 9.82092 55.6378 9.76745 55.9923 9.82069C56.5742 9.87393 56.9339 10.1934 56.9789 10.2201C57.1535 10.3532 57.2276 10.4865 57.1773 10.4332C57.1218 10.3534 57.0318 10.1935 56.889 9.95392L53.5006 12.0304C53.6143 12.2167 53.7968 12.5363 53.9661 12.7758C54.027 12.8557 54.2042 13.0952 54.4581 13.3081C54.5454 13.388 54.9395 13.7076 55.5506 13.7874C55.9209 13.814 56.3705 13.7605 56.799 13.521C57.209 13.2548 57.4445 12.9355 57.5715 12.6959L54.0402 10.8589ZM54.6803 9.34171C54.4502 9.95397 54.265 10.433 54.0402 10.8589L57.5715 12.6959C57.9074 12.0304 58.1666 11.3383 58.3835 10.7793L54.6803 9.34171ZM55.7675 6.91916C55.2834 7.74439 54.9501 8.64958 54.6803 9.34171L58.3835 10.7793C58.6718 10.0339 58.8966 9.44812 59.1929 8.94234L55.7675 6.91916ZM62.2983 0.450597C58.8385 1.56865 57.1297 4.57657 55.7675 6.91916L59.1929 8.94234C60.6927 6.36016 61.7164 4.81615 63.4992 4.25713L62.2983 0.450597ZM71.8261 5.24207C71.3261 2.71313 69.7417 1.14273 67.8055 0.450597C65.983 -0.214912 63.9568 -0.0818106 62.2983 0.450597L63.4992 4.25713C64.5441 3.91106 65.6497 3.91101 66.4644 4.20383C67.1654 4.44342 67.7235 4.94935 67.9351 6.01416L71.8261 5.24207ZM72.3181 9.82069C72.3181 8.11699 72.1197 6.70619 71.8261 5.24207L67.9351 6.01416C68.197 7.31856 68.3504 8.46305 68.3504 9.82069H72.3181ZM72.3075 10.4599C72.3128 10.2735 72.3181 10.0337 72.3181 9.82069H68.3504C68.3504 9.98041 68.3451 10.1669 68.3398 10.3533L72.3075 10.4599ZM70.247 10.0072C70.1359 10.1137 70.0777 10.1401 70.0671 10.1668C70.0459 10.1668 70.1412 10.1137 70.329 10.0605C70.5353 10.0073 70.9162 9.9541 71.3526 10.1404C71.7917 10.3268 72.043 10.646 72.1647 10.8589C72.2731 11.0453 72.3022 11.205 72.3048 11.205C72.3101 11.2316 72.3075 11.2316 72.3022 11.1517C72.2943 10.992 72.2996 10.8059 72.3075 10.4599L68.3398 10.3533C68.3345 10.6461 68.3239 11.0188 68.3398 11.3649C68.3557 11.6311 68.3953 12.2698 68.7233 12.8555C68.919 13.1749 69.2656 13.6008 69.8264 13.8404C70.3819 14.0534 70.9109 14.0268 71.2918 13.9203C71.9504 13.7606 72.4874 13.3348 72.8418 13.042L70.247 10.0072ZM80.5815 7.42512C78.55 6.2272 76.4101 6.49315 74.6775 7.15865C72.9661 7.85078 71.4188 8.99564 70.247 10.0072L72.8418 13.042C73.8787 12.1369 75.0241 11.3115 76.1192 10.8856C77.1878 10.4596 77.9601 10.5129 78.5765 10.8589L80.5815 7.42512ZM84.6365 16.183C84.5915 14.7189 84.3534 13.0418 83.7741 11.4978C83.1975 9.9538 82.2162 8.38345 80.5815 7.42512L78.5765 10.8589C79.161 11.205 79.6769 11.8705 80.0631 12.9087C80.444 13.9203 80.6344 15.1449 80.6714 16.3162L84.6365 16.183ZM81.9781 18.1266C102.785 25.7134 116.386 44.1612 116.386 59.3615H120.354C120.354 42.0582 105.266 22.3591 83.3298 14.373L81.9781 18.1266ZM116.386 59.3615C116.386 69.1045 111.321 78.0756 102.243 84.6508C93.1512 91.2527 80.071 95.4319 64.3324 95.4319V99.4249C80.7349 99.4249 94.6722 95.0859 104.565 87.8984C114.471 80.7109 120.354 70.6219 120.354 59.3615H116.386ZM64.3324 95.4319C48.5833 95.4319 33.3525 91.2526 22.116 84.5709C10.8133 77.8359 3.96771 68.8383 3.96771 59.3615H0C0 70.8881 8.25808 80.9506 20.0951 88.005C32.0008 95.086 47.9432 99.4249 64.3324 99.4249V95.4319ZM3.96771 59.3615C3.96771 51.6948 8.06234 43.0964 15.2042 35.4031C22.317 27.7365 32.2892 21.1611 43.6395 17.5673L42.4492 13.7608C30.4403 17.5675 19.8809 24.5154 12.3052 32.6878C4.75598 40.807 0 50.3372 0 59.3615H3.96771Z" fill="#1A1A1A" />
                                                         </g>
                                                     </svg>
                                                 </div>
                                             </div>
                                         </div>

                                         {/* Eyes */}
                                         <div className="absolute contents inset-[53.84%_53.36%_36.48%_20.49%]">
                                             <div className="absolute flex inset-[53.84%_53.36%_41.83%_39.96%] items-center justify-center">
                                                 <div className="flex-none rotate-[-22.94deg] size-[6.375px]">
                                                     <div className="relative size-full">
                                                         <svg className="absolute block inset-0 w-full h-full" fill="none" viewBox="0 0 6.37478 6.37478" preserveAspectRatio="none">
                                                             <path d="M3.18739 0C4.94775 0 6.37478 1.42703 6.37478 3.18739C6.37478 4.94775 4.94775 6.37478 3.18739 6.37478C1.42704 6.37478 3.26873e-08 4.94774 0 3.18739C0 1.42704 1.42704 8.85153e-06 3.18739 0Z" fill="#1A1A1A" />
                                                         </svg>
                                                     </div>
                                                 </div>
                                             </div>
                                             <div className="absolute flex inset-[59.18%_72.83%_36.48%_20.49%] items-center justify-center">
                                                 <div className="flex-none rotate-[-22.94deg] size-[6.375px]">
                                                     <div className="relative size-full">
                                                         <svg className="absolute block inset-0 w-full h-full" fill="none" viewBox="0 0 6.37478 6.37478" preserveAspectRatio="none">
                                                             <path d="M3.18739 0C1.42703 0 0 1.42703 0 3.18739C3.2688e-08 4.94775 1.42703 6.37478 3.18739 6.37478C4.94774 6.37478 6.37478 4.94774 6.37478 3.18739C6.37478 1.42704 4.94774 8.85153e-06 3.18739 0Z" fill="#1A1A1A" />
                                                         </svg>
                                                     </div>
                                                 </div>
                                             </div>
                                         </div>

                                         {/* Mouth */}
                                         <div className="absolute flex inset-[56.6%_55.21%_32.62%_28.16%] items-center justify-center">
                                             <div className="flex-none rotate-[-22.94deg] size-[15.871px]">
                                                 <div className="relative size-full">
                                                     <div className="absolute inset-[28.37%_-4.41%]">
                                                         <svg className="absolute block inset-0 w-full h-full" fill="none" viewBox="0 0 17.2712 6.86542" preserveAspectRatio="none">
                                                             <path d="M13.8981 0.569081C14.6796 -0.198183 15.9356 -0.186301 16.7034 0.594912C17.4707 1.37642 17.4588 2.63246 16.6776 3.4002L16.3547 3.71793L16.3495 3.72051L14.9649 2.30237L14.8074 2.14221L16.3495 3.72051C11.9051 8.05966 4.75845 7.88735 0.530333 3.33563C-0.21533 2.53288 -0.169055 1.27602 0.633659 0.530333C1.4364 -0.21533 2.69327 -0.169055 3.43895 0.633659C6.14947 3.55166 10.729 3.66291 13.5778 0.881641V0.884224L13.8981 0.569081Z" fill="#1A1A1A" />
                                                         </svg>
                                                     </div>
                                                 </div>
                                             </div>
                                         </div>

                                         {/* Detail Fill */}
                                         <div className="absolute flex inset-[22.98%_24.65%_46.48%_19.61%] items-center justify-center">
                                             <div className="flex-none h-[38.884px] rotate-[-22.94deg] w-[59.251px]">
                                                 <div className="relative size-full">
                                                     <svg className="absolute block inset-0 w-full h-full" fill="none" viewBox="0 0 59.2511 38.8835" preserveAspectRatio="none">
                                                         <path d="M0.7339 11.9589C-2.75331 5.81311 7.03081 2.55224 12.3587 1.69517C15.2655 0.420018 25.7295 -1.37774 44.3312 1.69517C67.5832 5.54154 58.8627 11.9591 50.1447 17.0806C43.1679 21.1987 41.4243 25.6302 41.4243 27.3444C41.4243 31.1908 39.6807 38.8835 32.7063 38.8835C23.9859 38.8835 23.9859 32.4868 23.9859 27.3444C23.9859 22.2229 5.09291 19.6517 0.7339 11.9589Z" fill="#4D49FC" fillOpacity="0.9" />
                                                     </svg>
                                                 </div>
                                             </div>
                                         </div>

                                         {/* Detail Outline */}
                                         <div className="absolute flex inset-[22.61%_22.71%_45.22%_18.25%] items-center justify-center">
                                             <div className="flex-none h-[40.735px] rotate-[-22.94deg] w-[62.954px]">
                                                 <div className="relative size-full">
                                                     <svg className="absolute block inset-0 w-full h-full" fill="none" viewBox="0 0 62.9543 40.7351" preserveAspectRatio="none">
                                                         <path d="M41.5216 28.0292C41.5216 25.7092 43.7352 20.9944 51.055 16.8156L51.0573 16.8136C53.2322 15.5779 55.3143 14.3146 56.8849 13.0652C58.5236 11.7615 59.2772 10.7248 59.3801 9.97976C59.4474 9.49207 59.2806 8.69631 57.2745 7.67212C55.2282 6.62758 51.6544 5.5785 45.8883 4.65596C36.6853 3.18564 29.5417 2.88891 24.3797 3.10038C19.1579 3.31433 16.0948 4.04293 14.9623 4.52336L14.7373 4.61835L14.4892 4.65794C11.9478 5.05334 8.4491 5.99495 6.06664 7.45046C4.88434 8.17284 4.11669 8.93716 3.77548 9.70269C3.46165 10.4076 3.43311 11.2788 4.10942 12.4319V12.4339C4.99916 13.9523 6.70552 15.327 8.99088 16.6276C11.2632 17.9206 13.9321 19.0441 16.5832 20.1366C19.1706 21.2028 21.812 22.267 23.7837 23.3882C25.6352 24.4411 27.6054 25.9281 27.6054 28.0292C27.6054 30.6101 27.6341 33.0632 28.5539 34.8928C28.9864 35.753 29.5936 36.4171 30.4601 36.8818C31.3375 37.3523 32.625 37.6952 34.5647 37.6952C37.1246 37.6952 38.8084 36.391 39.9494 34.3624C41.1101 32.2986 41.5216 29.7456 41.5216 28.0292ZM45.0836 28.0292C45.0835 30.0418 44.6218 33.0815 43.1612 35.6785C41.6805 38.311 38.9955 40.7351 34.5647 40.7351C32.1345 40.7351 30.144 40.3045 28.5631 39.4566C26.9713 38.6028 25.9395 37.4032 25.2794 36.0902C24.0145 33.5731 24.0434 30.4334 24.0434 28.0292C24.0434 27.6479 23.6438 26.9615 21.8079 25.9175C20.0923 24.942 17.7271 23.9834 15.0342 22.8737C12.4053 21.7903 9.51977 20.5836 7.01279 19.1569C4.51891 17.7376 2.21811 16.0036 0.923131 13.7935C-0.147509 11.9683 -0.260576 10.2093 0.447739 8.62011C1.12934 7.09163 2.49362 5.89495 3.99347 4.97855C6.8908 3.20854 10.8202 2.16647 13.608 1.70906C15.4629 0.985096 19.0204 0.277005 24.2081 0.064422C29.3381 -0.145771 36.183 0.122893 44.7984 1.40032L46.5446 1.66948L48.6687 2.02968C53.428 2.89457 56.8318 3.90352 59.1042 5.06365C61.7408 6.40987 63.2134 8.17977 62.9166 10.334C62.6551 12.231 61.0418 13.9144 59.3129 15.2897C57.5161 16.7191 55.2264 18.0927 53.0331 19.339L53.0354 19.341C46.3685 23.147 45.0836 27.0257 45.0836 28.0292Z" fill="#1A1A1A" />
                                                     </svg>
                                                 </div>
                                             </div>
                                         </div>

                                         {/* Topping */}
                                         <div className="absolute flex inset-[17.11%_40.38%_60.93%_15.55%] items-center justify-center">
                                             <div className="flex-none h-[25.164px] rotate-[-22.94deg] w-[49.19px]">
                                                 <div className="relative size-full">
                                                     <svg className="absolute block inset-0 w-full h-full" fill="none" viewBox="0 0 49.1899 25.1644" preserveAspectRatio="none">
                                                         <g>
                                                             <path d="M20.0687 22.6348C19.6132 22.6052 19.1724 22.5462 18.7554 22.4279C16.6109 21.8363 14.5315 19.3813 14.0908 17.2812C12.8633 11.395 20.4887 6.51427 25.2982 10.3891C25.5053 10.5666 25.6769 10.7146 25.81 10.8625C26.3838 11.6907 26.789 12.4598 27.0582 13.1993C28.6288 17.4883 24.7244 22.901 20.0687 22.6348Z" fill="#443DEB" />
                                                             <path d="M16.4892 8.66829C19.3219 6.89762 23.2818 6.48515 26.4114 9.00625C26.4251 9.01728 26.4385 9.02948 26.4518 9.04091C26.636 9.19879 26.9027 9.42632 27.1278 9.6764L25.8106 10.8607L25.8164 10.8549L27.1278 9.6764L27.2693 9.8526L27.7228 10.543C28.1451 11.2306 28.4775 11.9086 28.7251 12.5881L28.8985 13.1225C29.6574 15.7967 28.8524 18.601 27.33 20.676C25.703 22.8934 23.0328 24.5805 19.967 24.4052H19.9526C19.4251 24.3709 18.8502 24.3006 18.2714 24.1365V24.1337C16.7741 23.7171 15.4439 22.7114 14.4556 21.5975C13.586 20.6171 12.8571 19.4155 12.4885 18.1774L12.3528 17.6459V17.6431C11.5517 13.8008 13.6675 10.4322 16.4892 8.66829ZM24.1699 11.7591C22.4921 10.4185 20.2421 10.5102 18.3725 11.6782C16.4872 12.8567 15.4035 14.8725 15.8277 16.9151L15.8941 17.178C16.0848 17.8089 16.5044 18.5604 17.1102 19.2433C17.7181 19.9285 18.3907 20.4077 18.9791 20.6356L19.2275 20.7165L19.2391 20.7194L18.8145 22.2041V22.2185L19.2391 20.7194C19.4938 20.7916 19.8007 20.8389 20.1837 20.8638H20.1808C21.7668 20.95 23.3734 20.0669 24.4674 18.5761C25.4297 17.2645 25.8251 15.7143 25.5506 14.3703L25.3917 13.8099V13.807L26.7407 13.316L27.0584 13.1976L25.3917 13.807C25.1957 13.2685 24.8913 12.6739 24.4356 11.9988C24.3872 11.9528 24.311 11.8802 24.1699 11.7591Z" fill="#1A1A1A" />
                                                             <path d="M30.5924 17.9612C30.1782 17.9317 29.7789 17.8727 29.4003 17.7543C27.4629 17.2515 25.5787 15.0033 25.1794 13.1103C24.0672 7.78606 30.9709 3.37885 35.3249 6.86916C35.5112 7.01705 35.6651 7.16502 35.7864 7.31292C36.3069 8.05239 36.6738 8.76217 36.9163 9.4129C38.3391 13.2877 34.8044 18.1979 30.5924 17.9612Z" fill="#443DEB" />
                                                             <path d="M27.2616 5.17779C29.868 3.54989 33.5261 3.16071 36.427 5.48108C36.5581 5.58514 36.6887 5.69264 36.8112 5.81038L37.1607 6.18589L37.2387 6.28988C37.8403 7.14447 38.2797 7.98897 38.579 8.79138L38.5819 8.80004C39.5456 11.4248 38.7926 14.24 37.2993 16.2785C35.8031 18.3205 33.3385 19.8929 30.4939 19.7333L30.4679 19.7304L29.6909 19.6408C29.4233 19.5961 29.1474 19.5338 28.8705 19.4473V19.4444C27.4874 19.0609 26.2751 18.1366 25.384 17.1307C24.4699 16.0986 23.7207 14.7932 23.4429 13.4766V13.4737L23.3331 12.8094C22.9459 9.52684 24.8263 6.69904 27.2616 5.17779ZM34.2144 8.2541C32.7623 7.09041 30.7958 7.15482 29.142 8.18767C27.4792 9.22628 26.552 10.9829 26.9178 12.7429L27.0565 13.208C27.2467 13.6987 27.5828 14.2585 28.0415 14.7765C28.6583 15.4728 29.3283 15.9013 29.8468 16.0359L29.9306 16.059L30.2772 16.1399C30.4003 16.1604 30.5379 16.1744 30.6932 16.1861C32.0598 16.2627 33.4684 15.5005 34.4368 14.1785C35.4053 12.8559 35.7082 11.2818 35.2542 10.0335L35.0925 9.6435C34.9214 9.26509 34.6893 8.85381 34.3877 8.41586C34.3563 8.38191 34.3071 8.32671 34.223 8.25988L35.494 6.65673L34.2144 8.2541ZM34.223 8.25988L34.2144 8.2541L35.3264 6.86759L34.223 8.25988Z" fill="#1A1A1A" />
                                                             <path d="M21.2041 9.70904C21.0947 10.0936 20.9438 10.4189 20.7693 10.7442C19.8849 12.3119 17.4328 13.5841 15.5634 13.6137C9.88425 13.7911 6.43542 5.92296 10.958 2.69886C11.0852 2.61013 11.2035 2.52152 11.3159 2.46236C12.0998 2.13699 12.8274 1.93006 13.4988 1.84132C17.7227 1.16101 22.4287 5.71589 21.2041 9.70904Z" fill="#443DEB" />
                                                             <path d="M13.267 0.0834844C16.0645 -0.346419 18.8192 0.934427 20.6502 2.76696C22.485 4.60346 23.7692 7.39306 22.9004 10.2281L22.8975 10.2252C22.7414 10.7625 22.5352 11.2028 22.3313 11.5829L20.7138 10.7134L20.7686 10.7452L22.3313 11.5829L22.314 11.6175C21.6515 12.7911 20.5103 13.7036 19.3792 14.3154C18.2425 14.9302 16.8931 15.3588 15.6154 15.3842L15.6183 15.3871C15.6097 15.3874 15.6009 15.384 15.5923 15.3842L15.5894 15.3871L15.5866 15.3842C11.8671 15.4858 9.02437 12.9741 7.80477 10.1299C6.5789 7.27047 6.78382 3.4947 9.92786 1.25335L9.94231 1.2418V1.24469C9.98617 1.21408 10.247 1.01933 10.4882 0.892282C10.5359 0.867197 10.5858 0.843605 10.6356 0.822956L11.3144 2.46366L11.3202 2.47233L10.6356 0.822956C11.5106 0.459797 12.3732 0.208884 13.215 0.0921501V0.0892615H13.2208C13.2358 0.0871905 13.252 0.082579 13.267 0.0805958V0.0834844ZM13.5068 1.8975L13.7812 3.59309C13.7651 3.59568 13.7483 3.5996 13.7321 3.60175L13.3508 3.6653C12.9822 3.74321 12.5699 3.87304 12.1087 4.05815C12.0988 4.06507 12.0869 4.07219 12.0741 4.08125C12.0509 4.0976 12.0173 4.11892 11.9845 4.14191L11.9874 4.1448C10.6096 5.12742 10.2789 6.89597 11.066 8.73184C11.8565 10.5753 13.5644 11.9007 15.5086 11.8399H15.5346C16.1191 11.8307 16.9219 11.6125 17.6923 11.1958C18.4692 10.7755 18.99 10.2706 19.2146 9.8786C19.3481 9.6274 19.4378 9.43334 19.4977 9.22289L19.5063 9.18823C19.8612 8.03057 19.4048 6.54592 18.1372 5.27712C16.8767 4.01587 15.1897 3.36659 13.7812 3.59309L13.5039 1.88884L13.5068 1.8975Z" fill="#1A1A1A" />
                                                             <path d="M3.69971 20.8895C3.37139 20.6529 3.0845 20.357 2.83603 20.0612C1.55822 18.4639 1.46061 15.506 2.40121 13.7313C4.93317 8.96908 13.0171 9.50179 14.3866 14.7668C14.4546 15.033 14.4901 15.2696 14.5019 15.4767C14.4428 16.3936 14.2801 17.1921 14.0405 17.8724C12.6917 21.7176 6.9386 23.4333 3.69971 20.8895Z" fill="#443DEB" />
                                                             <path d="M8.9665 8.71895C11.8237 8.94222 14.7845 10.5465 15.9048 13.6757L16.1041 14.3199V14.3285C16.1978 14.695 16.2527 15.0457 16.2717 15.3771C16.2757 15.4483 16.2762 15.5196 16.2717 15.5908C16.2034 16.6487 16.0142 17.61 15.7142 18.4621C14.8039 21.0553 12.4876 22.7711 10.0786 23.4795C7.68766 24.1826 4.83556 24 2.66076 22.327V22.3299L2.60299 22.2865V22.2836C2.13933 21.9393 1.76389 21.5455 1.47645 21.2033L2.83408 20.0623L2.8023 20.0854L1.47645 21.2033L1.45046 21.1715L1.12116 20.7151C0.411748 19.6169 0.0850501 18.2887 0.0148413 17.064C-0.0656038 15.6581 0.177668 14.1371 0.832304 12.9016V12.8987L1.16738 12.3297C2.93345 9.59861 6.12064 8.49686 8.9665 8.71895ZM8.69208 12.2574C6.71198 12.1027 4.82851 12.9495 3.96928 14.5625C3.68371 15.1013 3.50662 15.9463 3.55911 16.8618C3.6113 17.7722 3.87561 18.5087 4.20903 18.9358C4.30246 19.0462 4.39172 19.1435 4.47767 19.2275L4.73764 19.45L4.79541 19.4933C5.85245 20.3235 7.46462 20.5476 9.07626 20.0739C10.6901 19.5993 11.9274 18.5374 12.3663 17.2864V17.2835C12.5346 16.8057 12.6593 16.2146 12.7159 15.5013C12.7071 15.4252 12.6974 15.3266 12.6667 15.2067V15.2038C12.2184 13.4997 10.6576 12.4114 8.69208 12.2574Z" fill="#1A1A1A" />
                                                             <path d="M35.8578 22.6048C35.3816 22.3977 34.9615 22.1315 34.5977 21.8357C32.539 20.1793 32.3172 16.423 33.9115 14.3525C37.1799 10.0932 44.5895 10.3887 46.9824 15.2397C47.2634 15.8017 47.3936 16.3045 47.4172 16.689C47.3285 17.9313 47.0238 18.9075 46.592 19.7357C44.7137 23.226 39.5108 24.2908 35.8578 22.6048Z" fill="#443DEB" />
                                                             <path d="M40.8766 9.60917C43.9353 9.78581 47.0388 11.3407 48.5746 14.4533H48.5717C48.8445 15.0002 49.0327 15.5478 49.1264 16.068L49.1899 16.5793L49.187 16.8161L49.135 17.3592C48.9859 18.5963 48.6426 19.6399 48.1645 20.5568L48.1558 20.577C46.9207 22.8721 44.66 24.256 42.3151 24.8348C39.9697 25.4135 37.3395 25.2438 35.1139 24.2166V24.2137C34.4947 23.9402 33.9524 23.5938 33.4848 23.2143V23.2172C31.9751 22.0019 31.2572 20.1363 31.1162 18.3933C30.9751 16.6477 31.3846 14.7248 32.5056 13.269C34.5531 10.6029 37.8285 9.43347 40.8766 9.60917ZM40.6744 13.1505C38.6039 13.031 36.5398 13.8416 35.319 15.4325V15.4354C34.8457 16.0501 34.5687 17.0431 34.6547 18.1073C34.7302 19.0399 35.0635 19.7975 35.5126 20.268L35.7119 20.4528L35.7176 20.4586C35.8422 20.5599 35.9752 20.6547 36.1163 20.7417L36.5669 20.9785L36.6015 20.993C38.0287 21.6517 39.8272 21.7932 41.4659 21.3887C43.0991 20.9855 44.3763 20.096 45.0217 18.9074C45.3206 18.3321 45.5444 17.6389 45.6283 16.715C45.6059 16.5803 45.5498 16.3443 45.3943 16.0333L45.3914 16.0247C44.5344 14.2873 42.735 13.2699 40.6744 13.1505Z" fill="#1A1A1A" />
                                                         </g>
                                                     </svg>
                                                 </div>
                                             </div>
                                         </div>
                                     </div>
                                 </div>
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
        </div>
    )
}

// --- Traits Section ---

function TraitsRow() {
    return (
        <div className="flex flex-row w-full flex-1 min-h-[160px] shrink-0">
             {/* Strip */}
             <VerticalStrip
                text="内外特质"
                gradient1="#8b5cf6"
                gradient2="#8b5cf6"
                circleGradient1="#8B5CF6"
                circleGradient2="#5373FF"
                circleId="tr"
             />
             
             {/* Content Box */}
             <div className="flex-1 bg-[#c9acfe] relative overflow-hidden" style={{ padding: '20px 14px' }}>
                 {/* Background Diagonal Lines Pattern */}
                 <div className="absolute inset-0 pointer-events-none">
                     <DiagonalLinesBg />
                     <div className="absolute inset-0 flex flex-col justify-center gap-[12px] overflow-hidden py-4">
                        {[
                          ["审美极佳", "艺术天赋", "追求完美", "独具匠心", "品味超群"],
                          ["感性敏锐", "内心柔软", "治愈系", "共情力强", "温柔"],
                          ["浪漫主义", "情感丰富", "独特品味", "天马行空", "有灵气"],
                          ["软糯可爱", "心思细腻", "温柔体贴", "善解人意", "暖心"]
                        ].map((row, i) => (
                          <div 
                            key={i} 
                            className="flex gap-[18px] shrink-0 w-max"
                            style={{ 
                                animation: `marquee ${25 + i * 5}s linear infinite`,
                                animationDirection: i % 2 ? 'reverse' : 'normal'
                            }}
                          >
                             {/* Duplicate content 4 times to ensure smooth loop for marquee (translateX -50%) */}
                             {(() => {
                               const customRows = [
                                   ["感官艺术家", "审美极佳", "拒绝压迫感"],
                                   ["随遇而安", "触觉敏感者", "极致温柔"],
                                   ["这种事看心情吧", "隐秘的叛逆", "艺术直觉"],
                                   ["柔软的力量", "自我空间", "自由主义者"]
                               ];
                               const currentRow = customRows[i] || row;
                               return [...currentRow, ...currentRow, ...currentRow, ...currentRow].map((text, j) => (
                                <div key={j} className="bg-white rounded-[28px] px-[20px] py-[10px] shadow-[0px_2px_8px_rgba(0,0,0,0.05)] flex items-center justify-center">
                                    <span className="text-[#9164ff] font-bold text-[18px] leading-[1.2]" style={{ fontFamily: "'Noto Sans SC', sans-serif" }}>
                                        {text}
                                    </span>
                                </div>
                             ))})()}
                          </div>
                        ))}
                     </div>
                 </div>
                 
                 {/* NOTE: Removed large white pills to match the Figma design draft which shows only the pattern. 
                     The pattern is implemented in DiagonalLinesBg. */}
             </div>
        </div>
    )
}

// --- Compatibility Section ---
// Replaced by CompatibilitySection component


// --- Main Page ---

export default function IPhoneRefactored({ nickname = "IP名字" }: { nickname?: string }) {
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
    
    <div className="w-full h-full flex flex-col bg-white relative overflow-hidden">
        {/* Scrollable Area - Content fills remaining space above Footer */}
        <div className="flex-1 flex flex-col overflow-y-auto scrollbar-hide pb-[120px]">
            <Header />
            <Marquee />
            <FoodPowerRow />
            <TraitsRow />
            {/* Gap before Compatibility Row to show background? Using same purple as traits row background */}
            
            <CompatibilitySection nickname={nickname} />
            {/* The space below CompatibilityRow is handled by pb-[120px] of container if we want scroll, 
                but if we want full screen fit, the CompatibilityRow should sit at the bottom of the flex container.
                However, with fixed footer, we need padding.
                If we want 'adaptive fill', the FoodPower and TraitsRow are now flex-1 so they will expand.
            */}
        </div>

        {/* Footer Area (Fixed) */}
        <div className="fixed bottom-0 left-0 w-full z-50">
             {/* Bottom Marquee */}
             <Marquee color="white" bgColor="#e9d5ff" />
             
             {/* Button Bar */}
             <div className="h-[96px] bg-white flex items-center px-[13px] gap-[8px] shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
                  {/* Refresh */}
                  <div className="h-[56px] w-[90px] bg-[#d8b4fe] rounded-[16px] flex items-center justify-center cursor-pointer active:scale-95 transition-transform shrink-0">
                     <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                         <path d={sp.p19e1e300} stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                         <path d="M26.25 3.75V10H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                     </svg>
                  </div>
                  {/* Save */}
                  <div className="h-[56px] flex-1 bg-[#9164ff] rounded-[16px] flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform">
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
