import { MBTIResultData } from "../types/mbti";
import BingZhenQiaoMaiMian from "../../assets/ip-characters/BingZhenQiaoMaiMian.svg";
import JiPinHaiDan from "../../assets/ip-characters/JiPinHaiDan.svg";
import LiuXinDaFu from "../../assets/ip-characters/LiuXinDaFu.svg";
import NongYuTunGuLaMian from "../../assets/ip-characters/NongYuTunGuLaMian.svg";
import NuanXinWeiZengTang from "../../assets/ip-characters/NuanXinWeiZengTang.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const entjData: MBTIResultData = {
  id: "0000000003",
  mbti: "ENTJ",
  characterName: "极品海胆",
  characterImage: JiPinHaiDan, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#掌控全局", "#稀有高贵"],
  description: "我的刺是保护色，内心是顶级的温柔。",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#FFB040",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#FFE2B9",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#FFE2B9",
    headerDecorGradientEnd: "#FFC36D",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#FFEED7",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#FFE2B9",
    foodStripBgEnd: "#FFE2B9",
    foodStripCircleStart: "#FFE2B9",
    foodStripCircleEnd: "#FFBE61",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#FF9600",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#E876AD",
    decorPlusSecondaryColor: "#D981A3",
    decorStarColor: "#FF8068",
    decorCircleColor: "#FF5500",
    decorSpeedLineColor: "#FF3E4E",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#FFB040",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#FFB040",
    traitsStripBgEnd: "#FFB040",
    traitsStripCircleStart: "#FF8800",
    traitsStripCircleEnd: "#FFB040",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#FFD394",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#FFF4E4",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#FFCD8A",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#FFD9A4",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#FFB040",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 8, fullMark: 10 },
    { subject: '抗压韧性', value: 10, fullMark: 10 },
    { subject: '社交热量', value: 7, fullMark: 10 },
    { subject: '逻辑纯度', value: 10, fullMark: 10 },
    { subject: '情感甜度', value: 2, fullMark: 10 },
    { subject: '脑洞余韵', value: 7, fullMark: 10 },
  ],

    traits: [
    ["结果论者", "掌控局势", "没胜算的事不想做"],
    ["极高自我要求", "魔鬼般的说服力", "效率主义"],
    ["天生领袖感", "价值导向型社交", "进取心爆棚"],
    ["不要在琐事上浪费时间", "战术大师", "稀有物种"]
  ],



    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "冰镇荞麦面", image: BingZhenQiaoMaiMian },
        { name: "浓郁豚骨拉面", image: NongYuTunGuLaMian }
      ]
    },
    repel: {
      title: "相克属性",
      characters: [
        { name: "暖心味噌汤", image: NuanXinWeiZengTang },
        { name: "流心大福", image: LiuXinDaFu }
      ]
    }
  }
};
