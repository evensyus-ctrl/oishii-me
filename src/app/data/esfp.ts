import { MBTIResultData } from "../types/mbti";
import ChanYiMoCha from "../../assets/ip-characters/ChanYiMoCha.svg";
import ChaoChongJieMo from "../../assets/ip-characters/ChaoChongJieMo.svg";
import HaoHuaCiShenPinPan from "../../assets/ip-characters/HaoHuaCiShenPinPan.svg";
import LiuXinDaFu from "../../assets/ip-characters/LiuXinDaFu.svg";
import ShuangCuiTianFuLuo from "../../assets/ip-characters/ShuangCuiTianFuLuo.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const esfpData: MBTIResultData = {
  id: "0000000006",
  mbti: "ESFP",
  characterName: "豪华刺身拼盘",
  characterImage: HaoHuaCiShenPinPan, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#表现欲", "#派对中心"],
  description: "天生主角，每一秒都要活得鲜活华丽。",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#FF6978",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#FFD5D2",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#FFD5D2",
    headerDecorGradientEnd: "#FFABB3",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#FFEEED",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#FFD5D2",
    foodStripBgEnd: "#FFD5D2",
    foodStripCircleStart: "#FFD5D2",
    foodStripCircleEnd: "#FFAAB2",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#FF6978",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#D6ED77",
    decorPlusSecondaryColor: "#94E8B4",
    decorStarColor: "#DEEE9B",
    decorCircleColor: "#94E8B4",
    decorSpeedLineColor: "#445552",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#FF6978",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#FF6978",
    traitsStripBgEnd: "#FF6978",
    traitsStripCircleStart: "#FF6978",
    traitsStripCircleEnd: "#FFD5D2",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#FFAFB7",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#FFF3F4",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#FFAFB7",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#FFC2BE",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#FF6978",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 5, fullMark: 10 },
    { subject: '抗压韧性', value: 7, fullMark: 10 },
    { subject: '社交热量', value: 10, fullMark: 10 },
    { subject: '逻辑纯度', value: 5, fullMark: 10 },
    { subject: '情感甜度', value: 9, fullMark: 10 },
    { subject: '脑洞余韵', value: 7, fullMark: 10 },
  ],

    traits: [
    ["派对中心", "感官盛宴", "拒绝忧郁"],
    ["快乐至上", "表现欲爆棚", "这种事一定要精彩"],
    ["社交聚光灯", "生活玩家", "每一秒都要鲜活"],
    ["豪爽大气", "审美前卫", "魅力发射机"]
  ],

    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "流心大福", image: LiuXinDaFu },
        { name: "脆爽天妇罗", image: ShuangCuiTianFuLuo }
      ]
    },
    repel: {
      title: "死党属性",
      characters: [
        { name: "超冲芥末", image: ChaoChongJieMo },
        { name: "禅意抹茶", image: ChanYiMoCha }
      ]
    }
  }
};
