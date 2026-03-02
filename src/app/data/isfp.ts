import { MBTIResultData } from "../types/mbti";
import BaoJiangZhangYuShao from "../../assets/ip-characters/BaoJiangZhangYuShao.svg";
import HaoHuaCiShenPinPan from "../../assets/ip-characters/HaoHuaCiShenPinPan.svg";
import JiPinHaiDan from "../../assets/ip-characters/JiPinHaiDan.svg";
import LiuXinDaFu from "../../assets/ip-characters/LiuXinDaFu.svg";
import ShouWoShouSi from "../../assets/ip-characters/ShouWoShouSi.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const isfpData: MBTIResultData = {
  id: "0000000001",
  mbti: "ISFP",
  characterName: "流心大福",
  characterImage: LiuXinDaFu, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#审美极佳", "#感性敏锐"],
  description: "世界是彩色的，而我是软绵绵的。",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#9164ff",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#d7b3fd",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#D8B4FE",
    headerDecorGradientEnd: "#A1A2FB",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#D8B4FE",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#A78BFA",
    foodStripBgEnd: "#9164FF",
    foodStripCircleStart: "#A78BFA",
    foodStripCircleEnd: "#9164FF",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#5396FF",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#818cf8",
    decorPlusSecondaryColor: "#f472b6",
    decorStarColor: "#F472B6",
    decorCircleColor: "#93c5fd",
    decorSpeedLineColor: "#c084fc",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#6366f1",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#8b5cf6",
    traitsStripBgEnd: "#8b5cf6",
    traitsStripCircleStart: "#8B5CF6",
    traitsStripCircleEnd: "#5373FF",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#c9acfe",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#fdf2f8",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#e9d5ff",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#d8b4fe",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#9164ff",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 8, fullMark: 10 },
    { subject: '抗压韧性', value: 4, fullMark: 10 },
    { subject: '社交热量', value: 4, fullMark: 10 },
    { subject: '逻辑纯度', value: 4, fullMark: 10 },
    { subject: '情感甜度', value: 9, fullMark: 10 },
    { subject: '脑洞余韵', value: 8, fullMark: 10 },
  ],

    traits: [
    ["感官艺术家", "审美极佳", "拒绝压迫感"],
    ["随遇而安", "触觉敏感者", "极致温柔"],
    ["这种事看心情吧", "隐秘的叛逆", "艺术直觉"],
    ["柔软的力量", "自我空间", "自由主义者"]
  ],

    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "豪华刺身拼盘", image: HaoHuaCiShenPinPan },
        { name: "手握寿司", image: ShouWoShouSi }
      ]
    },
    repel: {
      title: "死党属性",
      characters: [
        { name: "极品海胆", image: JiPinHaiDan },
        { name: "爆浆章鱼烧", image: BaoJiangZhangYuShao }
      ]
    }
  }
};
