import { MBTIResultData } from "../types/mbti";
import ChaoChongJieMo from "../../assets/ip-characters/ChaoChongJieMo.svg";
import NongYuTunGuLaMian from "../../assets/ip-characters/NongYuTunGuLaMian.svg";
import NuanXinWeiZengTang from "../../assets/ip-characters/NuanXinWeiZengTang.svg";
import ShouWoShouSi from "../../assets/ip-characters/ShouWoShouSi.svg";
import YuanQiHouDanShao from "../../assets/ip-characters/YuanQiHouDanShao.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const enfjData: MBTIResultData = {
  id: "0000000001",
  mbti: "ENFJ",
  characterName: "浓郁豚骨拉面",
  characterImage: NongYuTunGuLaMian, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#使命必达", "#情感导师"],
  description: "只要你需要，我永远为你热气腾腾。",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#DF8414",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#FFDDAE",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#EEB269",
    headerDecorGradientEnd: "#FFDDAE",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#FFE5C6",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#FFDDAE",
    foodStripBgEnd: "#FFDDAE",
    foodStripCircleStart: "#FFDDAE",
    foodStripCircleEnd: "#F0B66E",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#9F331D",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#EABFCB",
    decorPlusSecondaryColor: "#C191A1",
    decorStarColor: "#EABFCB",
    decorCircleColor: "#C191A1",
    decorSpeedLineColor: "#5F0A87",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#DF8414",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#DF8414",
    traitsStripBgEnd: "#DF8414",
    traitsStripCircleStart: "#DF8414",
    traitsStripCircleEnd: "#D95D20",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#F8BA6E",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#FFF9F1",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#F8BA6E",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#FFD598",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#DF8414",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 8, fullMark: 10 },
    { subject: '抗压韧性', value: 7, fullMark: 10 },
    { subject: '社交热量', value: 10, fullMark: 10 },
    { subject: '逻辑纯度', value: 5, fullMark: 10 },
    { subject: '情感甜度', value: 10, fullMark: 10 },
    { subject: '脑洞余韵', value: 7, fullMark: 10 },
  ],

    traits: [
    ["人类高质量向导", "情感联结者", "责任感爆棚"],
    ["使命必达", "暖场达人", "拒绝冷场"],
    ["正能量发射器", "社交共情大师", "无法坐视不管"],
    ["精神领袖", "极度利他主义", "热气腾腾"]
  ],

    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "元气厚蛋烧", image: YuanQiHouDanShao },
        { name: "暖心味噌汤", image: NuanXinWeiZengTang }
      ]
    },
    repel: {
      title: "相克属性",
      characters: [
        { name: "手握寿司", image: ShouWoShouSi },
        { name: "超冲芥末", image: ChaoChongJieMo }
      ]
    }
  }
};
