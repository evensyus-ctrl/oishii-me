import { MBTIResultData } from "../types/mbti";
import ChanYiMoCha from "../../assets/ip-characters/ChanYiMoCha.svg";
import HaoHuaCiShenPinPan from "../../assets/ip-characters/HaoHuaCiShenPinPan.svg";
import ShouWoShouSi from "../../assets/ip-characters/ShouWoShouSi.svg";
import ShuangCuiTianFuLuo from "../../assets/ip-characters/ShuangCuiTianFuLuo.svg";
import YuanQiHouDanShao from "../../assets/ip-characters/YuanQiHouDanShao.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const estpData: MBTIResultData = {
  id: "0000000008",
  mbti: "ESTP",
  characterName: "脆爽天妇罗",
  characterImage: ShuangCuiTianFuLuo, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#即兴挑战", "#行动派"],
  description: "生活要咔嚓一声，才算活得清脆！",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#E9C46A",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#F9EED4",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#F9EED4",
    headerDecorGradientEnd: "#FEE29E",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#FFF3D5",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#F9EED4",
    foodStripBgEnd: "#F9EED4",
    foodStripCircleStart: "#F9EED4",
    foodStripCircleEnd: "#FFDB85",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#AE9C27",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#AA767C",
    decorPlusSecondaryColor: "#BFCDE0",
    decorStarColor: "#BFCDE0",
    decorCircleColor: "#63474D",
    decorSpeedLineColor: "#AA767C",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#E9C46A",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#E9C46A",
    traitsStripBgEnd: "#E9C46A",
    traitsStripCircleStart: "#E9C46A",
    traitsStripCircleEnd: "#BD9F54",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#FBE6B4",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#FFFBF0",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#FDDB89",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#FFDD8B",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#E9C46A",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 4, fullMark: 10 },
    { subject: '抗压韧性', value: 9, fullMark: 10 },
    { subject: '社交热量', value: 9, fullMark: 10 },
    { subject: '逻辑纯度', value: 8, fullMark: 10 },
    { subject: '情感甜度', value: 4, fullMark: 10 },
    { subject: '脑洞余韵', value: 5, fullMark: 10 },
  ],

    traits: [
    ["行动派巨头", "危机处理专家", "极致快感"],
    ["拒绝犹豫", "社交狩猎者", "活在刀刃上"],
    ["这种事做了再说", "灵活变通", "魅力四射"],
    ["冒险基因", "现实主义", "咔嚓脆的利落"]
  ],


    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "手握寿司", image: ShouWoShouSi },
        { name: "豪华刺身拼盘", image: HaoHuaCiShenPinPan }
      ]
    },
    repel: {
      title: "相克属性",
      characters: [
        { name: "禅意抹茶", image: ChanYiMoCha },
        { name: "元气厚蛋烧", image: YuanQiHouDanShao }
      ]
    }
  }
};
