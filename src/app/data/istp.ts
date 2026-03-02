import { MBTIResultData } from "../types/mbti";
import JingXiDiaoYuShao from "../../assets/ip-characters/JingXiDiaoYuShao.svg";
import LiuXinDaFu from "../../assets/ip-characters/LiuXinDaFu.svg";
import NongYuTunGuLaMian from "../../assets/ip-characters/NongYuTunGuLaMian.svg";
import ShouWoShouSi from "../../assets/ip-characters/ShouWoShouSi.svg";
import ShuangCuiTianFuLuo from "../../assets/ip-characters/ShuangCuiTianFuLuo.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const istpData: MBTIResultData = {
  id: "0000000016",
  mbti: "ISTP",
  characterName: "手握寿司",
  characterImage: ShouWoShouSi, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#精准利落", "#独行侠"],
  description: "不多废话，用实力让你闭嘴惊艳。",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#047195",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#E5F4FF",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#E5F4FF",
    headerDecorGradientEnd: "#8BC8DC",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#F0F9FF",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#E5F4FF",
    foodStripBgEnd: "#E5F4FF",
    foodStripCircleStart: "#E5F4FF",
    foodStripCircleEnd: "#91CBDF",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#0D99FF",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#C6EBBE",
    decorPlusSecondaryColor: "#020887",
    decorStarColor: "#C6EBBE",
    decorCircleColor: "#458D67",
    decorSpeedLineColor: "#A9DBB8",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#047195",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#047195",
    traitsStripBgEnd: "#047195",
    traitsStripCircleStart: "#047195",
    traitsStripCircleEnd: "#0D99FF",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#92CCDF",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#F9FCFF",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#92CCDF",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#90CADE",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#047195",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 5, fullMark: 10 },
    { subject: '抗压韧性', value: 8, fullMark: 10 },
    { subject: '社交热量', value: 3, fullMark: 10 },
    { subject: '逻辑纯度', value: 10, fullMark: 10 },
    { subject: '情感甜度', value: 3, fullMark: 10 },
    { subject: '脑洞余韵', value: 6, fullMark: 10 },
  ],

    traits: [
    ["精准主义", "冷静操作员", "拒绝多余废话"],
    ["技术流", "极简行动派", "没什么社交欲"],
    ["活在当下", "动手能力极强", "这种事我自己来"],
    ["低调的强者", "实用主义", "利落身手"]
  ],


    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "脆爽天妇罗", image: ShuangCuiTianFuLuo },
        { name: "流心大福", image: LiuXinDaFu }
      ]
    },
    repel: {
      title: "死党属性",
      characters: [
        { name: "浓郁豚骨拉面", image: NongYuTunGuLaMian },
        { name: "惊喜鲷鱼烧", image: JingXiDiaoYuShao }
      ]
    }
  }
};
