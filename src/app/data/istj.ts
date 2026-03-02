import { MBTIResultData } from "../types/mbti";
import BaoJiangZhangYuShao from "../../assets/ip-characters/BaoJiangZhangYuShao.svg";
import JingXiDiaoYuShao from "../../assets/ip-characters/JingXiDiaoYuShao.svg";
import JiuGongGeBianDang from "../../assets/ip-characters/JiuGongGeBianDang.svg";
import NuanXinWeiZengTang from "../../assets/ip-characters/NuanXinWeiZengTang.svg";
import ShouZuoFanTuan from "../../assets/ip-characters/ShouZuoFanTuan.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const istjData: MBTIResultData = {
  id: "0000000015",
  mbti: "ISTJ",
  characterName: "手作饭团",
  characterImage: ShouZuoFanTuan, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  // Label color for the food tag
  labelColor: "#424241", 
  labelTextColor: "#FFFFFF",
  
  hashtags: ["#务实可靠", "#规矩方正"],
  description: "生活不需要花哨，扎实才最安心。",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#424241",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#F5F5F5",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#F5F5F5",
    headerDecorGradientEnd: "#D9D9D9",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#FFFFFF",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#F5F5F5",
    foodStripBgEnd: "#F5F5F5",
    foodStripCircleStart: "#F5F5F5",
    foodStripCircleEnd: "#C7C7C6",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#68655F",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#D6ED77",
    decorPlusSecondaryColor: "#2C8680",
    decorStarColor: "#DEEE9B",
    decorCircleColor: "#EB8258",
    decorSpeedLineColor: "#458D45",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#424241",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#717171",
    traitsStripBgEnd: "#717171",
    traitsStripCircleStart: "#424241",
    traitsStripCircleEnd: "#7B7B7B",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#574D57",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#FCFEFF",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#8C8C8C",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#939393",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#424241",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 6, fullMark: 10 },
    { subject: '抗压韧性', value: 10, fullMark: 10 },
    { subject: '社交热量', value: 4, fullMark: 10 },
    { subject: '逻辑纯度', value: 9, fullMark: 10 },
    { subject: '情感甜度', value: 5, fullMark: 10 },
    { subject: '脑洞余韵', value: 2, fullMark: 10 },
  ],

  traits: [
    ["执行机器", "规则守护者", "拒绝变动"],
    ["务实主义", "时间管理严苛", "靠谱代名词"],
    ["讨厌意外惊喜", "细节强迫症", "稳定的情绪内核"],
    ["传统的拥趸", "默默做事的人", "诚信至上"]
  ],

    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "暖心味噌汤", image: NuanXinWeiZengTang },
        { name: "九宫格便当", image: JiuGongGeBianDang }
      ]
    },
    repel: {
      title: "死党属性",
      characters: [
        { name: "惊喜鲷鱼烧", image: JingXiDiaoYuShao },
        { name: "爆浆章鱼烧", image: BaoJiangZhangYuShao }
      ]
    }
  }
};
