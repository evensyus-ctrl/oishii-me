import { MBTIResultData } from "../types/mbti";
import BingZhenQiaoMaiMian from "../../assets/ip-characters/BingZhenQiaoMaiMian.svg";
import ChanYiMoCha from "../../assets/ip-characters/ChanYiMoCha.svg";
import JingXiDiaoYuShao from "../../assets/ip-characters/JingXiDiaoYuShao.svg";
import JiuGongGeBianDang from "../../assets/ip-characters/JiuGongGeBianDang.svg";
import ShuangCuiTianFuLuo from "../../assets/ip-characters/ShuangCuiTianFuLuo.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const infjData: MBTIResultData = {
  id: "0000000009",
  mbti: "INFJ",
  characterName: "禅意抹茶",
  characterImage: ChanYiMoCha, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#深沉内省", "#疗愈"],
  description: "在苦涩中读懂你，是我的超能力。",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#78B136",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#C1E797",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#C1E797",
    headerDecorGradientEnd: "#78B136",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#D9F9B4",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#C1E797",
    foodStripBgEnd: "#C1E797",
    foodStripCircleStart: "#C1E797",
    foodStripCircleEnd: "#78B136",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#436C7A",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#D6ED77",
    decorPlusSecondaryColor: "#2C8680",
    decorStarColor: "#DEEE9B",
    decorCircleColor: "#458D67",
    decorSpeedLineColor: "#458D45",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#78B136",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#78B136",
    traitsStripBgEnd: "#78B136",
    traitsStripCircleStart: "#437A64",
    traitsStripCircleEnd: "#78B136",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#93CB52",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#F2FCFF",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#8CC050",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#78B136",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#436C7A",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 10, fullMark: 10 },
    { subject: '抗压韧性', value: 6, fullMark: 10 },
    { subject: '社交热量', value: 3, fullMark: 10 },
    { subject: '逻辑纯度', value: 7, fullMark: 10 },
    { subject: '情感甜度', value: 9, fullMark: 10 },
    { subject: '脑洞余韵', value: 10, fullMark: 10 },
  ],

    traits: [
    ["深度内省者", "灵魂捕手", "精神洁癖"],
    ["洞察人性", "没什么物欲", "悲悯的旁观者"],
    ["读心术专家", "复杂的简单人", "完美主义倾向"],
    ["社交礼貌疏离感", "意义追求者", "禅意导师"]
  ],


    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "惊喜鲷鱼烧", image: JingXiDiaoYuShao },
        { name: "冰镇荞麦面", image: BingZhenQiaoMaiMian }
      ]
    },
    repel: {
      title: "相克属性",
      characters: [
        { name: "脆爽天妇罗", image: ShuangCuiTianFuLuo },
        { name: "九宫格便当", image: JiuGongGeBianDang }
      ]
    }
  }
};
