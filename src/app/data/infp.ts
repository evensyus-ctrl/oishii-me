import { MBTIResultData } from "../types/mbti";
import ChanYiMoCha from "../../assets/ip-characters/ChanYiMoCha.svg";
import JiuGongGeBianDang from "../../assets/ip-characters/JiuGongGeBianDang.svg";
import NongYuTunGuLaMian from "../../assets/ip-characters/NongYuTunGuLaMian.svg";
import ShuangCuiTianFuLuo from "../../assets/ip-characters/ShuangCuiTianFuLuo.svg";
import YuanQiHouDanShao from "../../assets/ip-characters/YuanQiHouDanShao.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const infpData: MBTIResultData = {
  id: "0000000010",
  mbti: "INFP",
  characterName: "元气厚蛋烧",
  characterImage: YuanQiHouDanShao, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#梦幻软糯", "#理想主义"],
  description: "如果不甜的话，那生活还有什么意义？",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#FFC515",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#FFEFBF",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#FFEFBF",
    headerDecorGradientEnd: "#FFD965",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#FFF7B9",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#FFEFBF",
    foodStripBgEnd: "#FFEFBF",
    foodStripCircleStart: "#FFEAAC",
    foodStripCircleEnd: "#FFDA68",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#FF9615",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#F896D8",
    decorPlusSecondaryColor: "#CA7DF9",
    decorStarColor: "#FC9677",
    decorCircleColor: "#CA7DF9",
    decorSpeedLineColor: "#724CF9",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#FFC515",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#FFC515",
    traitsStripBgEnd: "#FFC515",
    traitsStripCircleStart: "#FFC515",
    traitsStripCircleEnd: "#FF9615",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#FFDD78",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#FFFBF0",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#FFDD78",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#FFE189",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#FFC515",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 9, fullMark: 10 },
    { subject: '抗压韧性', value: 3, fullMark: 10 },
    { subject: '社交热量', value: 3, fullMark: 10 },
    { subject: '逻辑纯度', value: 4, fullMark: 10 },
    { subject: '情感甜度', value: 10, fullMark: 10 },
    { subject: '脑洞余韵', value: 10, fullMark: 10 },
  ],

    traits: [
    ["理想主义者", "梦境设计师", "容易心碎"],
    ["拒绝现实毒打", "艺术感官敏锐", "精神世界富翁"],
    ["缓慢的生长力", "极致的浪漫", "间歇性消失"],
    ["讨厌冲突", "治愈系人格", "软萌外壳"]
  ],


    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "浓郁豚骨拉面", image: NongYuTunGuLaMian },
        { name: "禅意抹茶", image: ChanYiMoCha }
      ]
    },
    repel: {
      title: "相克属性",
      characters: [
        { name: "九宫格便当", image: JiuGongGeBianDang },
        { name: "脆爽天妇罗", image: ShuangCuiTianFuLuo }
      ]
    }
  }
};
