import { MBTIResultData } from "../types/mbti";
import BaoJiangZhangYuShao from "../../assets/ip-characters/BaoJiangZhangYuShao.svg";
import ChanYiMoCha from "../../assets/ip-characters/ChanYiMoCha.svg";
import ChaoChongJieMo from "../../assets/ip-characters/ChaoChongJieMo.svg";
import NuanXinWeiZengTang from "../../assets/ip-characters/NuanXinWeiZengTang.svg";
import ShouZuoFanTuan from "../../assets/ip-characters/ShouZuoFanTuan.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const entpData: MBTIResultData = {
  id: "0000000004",
  mbti: "ENTP",
  characterName: "爆浆章鱼烧",
  characterImage: BaoJiangZhangYuShao, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#脑洞大开", "#烟火气"],
  description: "拒绝无聊！我的脑子里有蹦迪的章鱼。",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#FF7445",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#FFC6B2",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#FFC6B2",
    headerDecorGradientEnd: "#FF9572",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#FFDDD1",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#FFC6B2",
    foodStripBgEnd: "#FFC6B2",
    foodStripCircleStart: "#FFC6B2",
    foodStripCircleEnd: "#FFA485",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#FF6145",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#E876AD",
    decorPlusSecondaryColor: "#D981A3",
    decorStarColor: "#FF8068",
    decorCircleColor: "#FF3E4E",
    decorSpeedLineColor: "#FF3E4E",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#FF7445",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#FF7445",
    traitsStripBgEnd: "#FF7445",
    traitsStripCircleStart: "#FF3D1A",
    traitsStripCircleEnd: "#FF7445",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#FFBEA7",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#FFF3EF",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#FFB9A1",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#FFC6B2",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#FF7445",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 7, fullMark: 10 },
    { subject: '抗压韧性', value: 6, fullMark: 10 },
    { subject: '社交热量', value: 9, fullMark: 10 },
    { subject: '逻辑纯度', value: 9, fullMark: 10 },
    { subject: '情感甜度', value: 4, fullMark: 10 },
    { subject: '脑洞余韵', value: 10, fullMark: 10 },
  ],

    traits: [
    ["脑洞黑洞", "拒绝被定义", "杠精转世 (褒义)"],
    ["跨界达人", "没兴趣按常理出牌", "快乐杠杆"],
    ["灵感推土机", "规则破坏者", "三分钟热度专家"],
    ["社交牛杂症", "玩梗大师", "思想探险家"]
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
        { name: "暖心味噌汤", image: NuanXinWeiZengTang },
        { name: "手作饭团", image: ShouZuoFanTuan }
      ]
    }
  }
};
