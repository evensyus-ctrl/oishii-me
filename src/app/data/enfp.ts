import { MBTIResultData } from "../types/mbti";
import ChanYiMoCha from "../../assets/ip-characters/ChanYiMoCha.svg";
import ChaoChongJieMo from "../../assets/ip-characters/ChaoChongJieMo.svg";
import JingXiDiaoYuShao from "../../assets/ip-characters/JingXiDiaoYuShao.svg";
import ShouWoShouSi from "../../assets/ip-characters/ShouWoShouSi.svg";
import ShouZuoFanTuan from "../../assets/ip-characters/ShouZuoFanTuan.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const enfpData: MBTIResultData = {
  id: "0000000002",
  mbti: "ENFP",
  characterName: "惊喜鲷鱼烧",
  characterImage: JingXiDiaoYuShao, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#快乐喷泉", "#生活家"],
  description: "肚子里藏着红豆沙，也藏着星辰大海。",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#EB6855",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#F6C8C1",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#F6C8C1",
    headerDecorGradientEnd: "#F8A296",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#FFE9E6",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#F6C8C1",
    foodStripBgEnd: "#F6C8C1",
    foodStripCircleStart: "#F6C8C1",
    foodStripCircleEnd: "#FF9D8E",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#EB5555",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#4F000B",
    decorPlusSecondaryColor: "#720026",
    decorStarColor: "#B85462",
    decorCircleColor: "#9D44B5",
    decorSpeedLineColor: "#9D44B5",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#EB6855",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#EB6855",
    traitsStripBgEnd: "#EB6855",
    traitsStripCircleStart: "#EB6855",
    traitsStripCircleEnd: "#FA2E2E",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#FAB6AC",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574D57",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#FFF0ED",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#FAB6AC",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#F9B3A9",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#EB6855",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 7, fullMark: 10 },
    { subject: '抗压韧性', value: 5, fullMark: 10 },
    { subject: '社交热量', value: 10, fullMark: 10 },
    { subject: '逻辑纯度', value: 4, fullMark: 10 },
    { subject: '情感甜度', value: 9, fullMark: 10 },
    { subject: '脑洞余韵', value: 10, fullMark: 10 },
  ],

    traits: [
    ["好奇心炸弹", "快乐源泉", "自由灵魂"],
    ["没长大的孩子", "灵感跳跃者", "讨厌枯燥"],
    ["随时准备出发", "社交万能胶", "生活艺术派"],
    ["这种事很有趣吧！", "情感充沛", "脑洞无限大"]
  ],

 

    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "禅意抹茶", image: ChanYiMoCha },
        { name: "超冲芥末", image: ChaoChongJieMo }
      ]
    },
    repel: {
      title: "相克属性",
      characters: [
        { name: "手作饭团", image: ShouZuoFanTuan },
        { name: "手握寿司", image: ShouWoShouSi }
      ]
    }
  }
};
