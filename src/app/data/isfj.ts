import { MBTIResultData } from "../types/mbti";
import BaoJiangZhangYuShao from "../../assets/ip-characters/BaoJiangZhangYuShao.svg";
import DaGuoGuanDongZhu from "../../assets/ip-characters/DaGuoGuanDongZhu.svg";
import JiPinHaiDan from "../../assets/ip-characters/JiPinHaiDan.svg";
import NuanXinWeiZengTang from "../../assets/ip-characters/NuanXinWeiZengTang.svg";
import ShouZuoFanTuan from "../../assets/ip-characters/ShouZuoFanTuan.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const isfjData: MBTIResultData = {
  id: "0000000013",
  mbti: "ISFJ",
  characterName: "暖心味噌汤",
  characterImage: NuanXinWeiZengTang, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#温柔守护", "#体贴入微"],
  description: "我会默默陪着你，直到你胃里暖洋洋。",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#DC3412",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#FFCABF",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#FFCABF",
    headerDecorGradientEnd: "#FF947E",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#FFD5C8",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#FFCABF",
    foodStripBgEnd: "#FFCABF",
    foodStripCircleStart: "#FFCABF",
    foodStripCircleEnd: "#EF9A88",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#603A2A",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#D6ED77",
    decorPlusSecondaryColor: "#9A9B73",
    decorStarColor: "#E7F9A9",
    decorCircleColor: "#C6B38E",
    decorSpeedLineColor: "#C6B38E",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#DC3412",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#DC3412",
    traitsStripBgEnd: "#DC3412",
    traitsStripCircleStart: "#DC3412",
    traitsStripCircleEnd: "#CD8B70",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#F37B62",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#FFF4F2",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#F37B62",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#FF9580",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#DC3412",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 7, fullMark: 10 },
    { subject: '抗压韧性', value: 9, fullMark: 10 },
    { subject: '社交热量', value: 5, fullMark: 10 },
    { subject: '逻辑纯度', value: 6, fullMark: 10 },
    { subject: '情感甜度', value: 10, fullMark: 10 },
    { subject: '脑洞余韵', value: 3, fullMark: 10 },
  ],

    traits: [
    ["守护者人格", "温柔的盾牌", "细致入微"],
    ["讨厌麻烦别人", "默默付出型", "传统美学"],
    ["情绪容器", "记忆力超群", "服务型人格"],
    ["拒绝激进", "避风港", "暖心细节控"]
  ],


    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "手作饭团", image: ShouZuoFanTuan },
        { name: "大锅关东煮", image: DaGuoGuanDongZhu }
      ]
    },
    repel: {
      title: "相克属性",
      characters: [
        { name: "爆浆章鱼烧", image: BaoJiangZhangYuShao },
        { name: "极品海胆", image: JiPinHaiDan }
      ]
    }
  }
};
