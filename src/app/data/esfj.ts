import { MBTIResultData } from "../types/mbti";
import BingZhenQiaoMaiMian from "../../assets/ip-characters/BingZhenQiaoMaiMian.svg";
import ChaoChongJieMo from "../../assets/ip-characters/ChaoChongJieMo.svg";
import DaGuoGuanDongZhu from "../../assets/ip-characters/DaGuoGuanDongZhu.svg";
import NongYuTunGuLaMian from "../../assets/ip-characters/NongYuTunGuLaMian.svg";
import NuanXinWeiZengTang from "../../assets/ip-characters/NuanXinWeiZengTang.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const esfjData: MBTIResultData = {
  id: "0000000005",
  mbti: "ESFJ",
  characterName: "大锅关东煮",
  characterImage: DaGuoGuanDongZhu, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#气氛担当", "#和谐大爱"],
  description: "来吧，大家挤在一起才是最温暖的！",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#512E1F",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#F3D5B7",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#F3D5B7",
    headerDecorGradientEnd: "#D19175",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#FFEFDF",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#F3D5B7",
    foodStripBgEnd: "#F3D5B7",
    foodStripCircleStart: "#F3D5B7",
    foodStripCircleEnd: "#E8A587",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#603A2A",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#80DED9",
    decorPlusSecondaryColor: "#66999B",
    decorStarColor: "#66999B",
    decorCircleColor: "#496A81",
    decorSpeedLineColor: "#80DED9",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#512E1F",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#512E1F",
    traitsStripBgEnd: "#512E1F",
    traitsStripCircleStart: "#512E1F",
    traitsStripCircleEnd: "#856D62",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#D4977C",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#FFFBF0",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#D4977C",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#D3957A",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#603A2A",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 6, fullMark: 10 },
    { subject: '抗压韧性', value: 8, fullMark: 10 },
    { subject: '社交热量', value: 10, fullMark: 10 },
    { subject: '逻辑纯度', value: 5, fullMark: 10 },
    { subject: '情感甜度', value: 10, fullMark: 10 },
    { subject: '脑洞余韵', value: 4, fullMark: 10 },
  ],

    traits: [
    ["和谐维护者", "气氛组组长", "照顾所有人"],
    ["传统美德", "社交达人", "拒绝尴尬"],
    ["记忆里的味道", "忠诚的伙伴", "集体利益至上"],
    ["温暖的拥抱", "协调专家", "这种事大家一起做嘛"]
  ],

    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "暖心味噌汤", image: NuanXinWeiZengTang },
        { name: "浓郁豚骨拉面", image: NongYuTunGuLaMian }
      ]
    },
    repel: {
      title: "相克属性",
      characters: [
        { name: "冰镇荞麦面", image: BingZhenQiaoMaiMian },
        { name: "超冲芥末", image: ChaoChongJieMo }
      ]
    }
  }
};
