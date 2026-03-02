import { MBTIResultData } from "../types/mbti";
import BingZhenQiaoMaiMian from "../../assets/ip-characters/BingZhenQiaoMaiMian.svg";
import JiPinHaiDan from "../../assets/ip-characters/JiPinHaiDan.svg";
import JiuGongGeBianDang from "../../assets/ip-characters/JiuGongGeBianDang.svg";
import ShouZuoFanTuan from "../../assets/ip-characters/ShouZuoFanTuan.svg";
import YuanQiHouDanShao from "../../assets/ip-characters/YuanQiHouDanShao.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const estjData: MBTIResultData = {
  id: "0000000007",
  mbti: "ESTJ",
  characterName: "九宫格便当",
  characterImage: JiuGongGeBianDang, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#秩序狂人", "#高效干练"],
  description: "让一切各就各位，是我对世界的敬意。",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#AF6B58",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#EEE0DC",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#EEE0DC",
    headerDecorGradientEnd: "#D7A192",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#F7EEEB",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#EEE0DC",
    foodStripBgEnd: "#EEE0DC",
    foodStripCircleStart: "#EEE0DC",
    foodStripCircleEnd: "#D7A293",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#89412D",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#B2DBBF",
    decorPlusSecondaryColor: "#70C1B3",
    decorStarColor: "#70C1B3",
    decorCircleColor: "#247BA0",
    decorSpeedLineColor: "#B2DBBF",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#89412D",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#AF6B58",
    traitsStripBgEnd: "#AF6B58",
    traitsStripCircleStart: "#AF6B58",
    traitsStripCircleEnd: "#9A3316",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#B18D82",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#FBF6F4",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#B18D82",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#D9A799",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#AF6B58",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 6, fullMark: 10 },
    { subject: '抗压韧性', value: 10, fullMark: 10 },
    { subject: '社交热量', value: 8, fullMark: 10 },
    { subject: '逻辑纯度', value: 10, fullMark: 10 },
    { subject: '情感甜度', value: 3, fullMark: 10 },
    { subject: '脑洞余韵', value: 2, fullMark: 10 },
  ],

    traits: [
    ["秩序狂人", "流程控制专家", "没耐心的领导"],
    ["结果导向", "规则即生命", "拒绝混乱"],
    ["高压执行者", "职业素养天花板", "计划控"],
    ["没什么废话", "实战派", "管理大师"]
  ],

    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "手作饭团", image: ShouZuoFanTuan },
        { name: "极品海胆", image: JiPinHaiDan }
      ]
    },
    repel: {
      title: "死党属性",
      characters: [
        { name: "元气厚蛋烧", image: YuanQiHouDanShao },
        { name: "冰镇荞麦面", image: BingZhenQiaoMaiMian }
      ]
    }
  }
};
