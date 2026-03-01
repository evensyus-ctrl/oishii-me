import { MBTIResultData } from "../types/mbti";
import BingZhenQiaoMaiMian from "../../assets/ip-characters/BingZhenQiaoMaiMian.svg";
import ChaoChongJieMo from "../../assets/ip-characters/ChaoChongJieMo.svg";
import DaGuoGuanDongZhu from "../../assets/ip-characters/DaGuoGuanDongZhu.svg";
import HaoHuaCiShenPinPan from "../../assets/ip-characters/HaoHuaCiShenPinPan.svg";
import JingXiDiaoYuShao from "../../assets/ip-characters/JingXiDiaoYuShao.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const intjData: MBTIResultData = {
  id: "0000000011",
  mbti: "INTJ",
  characterName: "超冲芥末",
  characterImage: ChaoChongJieMo, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#人间清醒", "#冷淡风"],
  description: "靠近我会流泪，除非你懂我的深邃。",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#458D45",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#D4F0BE",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#D4F0BE",
    headerDecorGradientEnd: "#88B688",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#BCDAA4",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#BFDDA8",
    foodStripBgEnd: "#BFDDA8",
    foodStripCircleStart: "#D4F0BE",
    foodStripCircleEnd: "#7F966D",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#2FAA68",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#D6ED77",
    decorPlusSecondaryColor: "#2C8680",
    decorStarColor: "#DEEE9B",
    decorCircleColor: "#458D67",
    decorSpeedLineColor: "#458D45",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#2C8680",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#458D45",
    traitsStripBgEnd: "#458D45",
    traitsStripCircleStart: "#458D45",
    traitsStripCircleEnd: "#618D45",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#BDDCA5",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#F5FFEE",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#BDDCA5",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#BDDCA5",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#458D45",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 10, fullMark: 10 },
    { subject: '抗压韧性', value: 7, fullMark: 10 },
    { subject: '社交热量', value: 2, fullMark: 10 },
    { subject: '逻辑纯度', value: 10, fullMark: 10 },
    { subject: '情感甜度', value: 1, fullMark: 10 },
    { subject: '脑洞余韵', value: 8, fullMark: 10 },
  ],

  traits: [
    ["人间清醒", "逻辑怪", "没意义的社交不想去"],
    ["策略大师", "极简主义拥护者", "直击本质"],
    ["高效执行机", "精神洁癖倾向", "这种事还要我教？"],
    ["拒绝平庸", "讨厌被他人打断", "独行侠"]
  ],

    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "冰镇荞麦面", image: BingZhenQiaoMaiMian },
        { name: "惊喜鲷鱼烧", image: JingXiDiaoYuShao }
      ]
    },
    repel: {
      title: "相克属性",
      characters: [
        { name: "大锅关东煮", image: DaGuoGuanDongZhu },
        { name: "豪华刺身拼盘", image: HaoHuaCiShenPinPan }
      ]
    }
  }
};
