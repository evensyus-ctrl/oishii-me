import { MBTIResultData } from "../types/mbti";
import BaoJiangZhangYuShao from "../../assets/ip-characters/BaoJiangZhangYuShao.svg";
import BingZhenQiaoMaiMian from "../../assets/ip-characters/BingZhenQiaoMaiMian.svg";
import ChaoChongJieMo from "../../assets/ip-characters/ChaoChongJieMo.svg";
import DaGuoGuanDongZhu from "../../assets/ip-characters/DaGuoGuanDongZhu.svg";
import JiuGongGeBianDang from "../../assets/ip-characters/JiuGongGeBianDang.svg";


// Note: For other characters, you should add their images to src/assets/ip-characters/ and import them here.
// Currently using takoyakiSvg as a placeholder for others or empty string.

export const intpData: MBTIResultData = {
  id: "0000000012",
  mbti: "INTP",
  characterName: "冰镇荞麦面",
  characterImage: BingZhenQiaoMaiMian, // TODO: Replace with actual image path for "流心大福" (currently inline SVG in original file)
  
  hashtags: ["#逻辑怪", "#极简主义"],
  description: "世界很吵，我只想在冰水里思考。",
  
  theme: {
    // 1. Header Left Box Background顶部左侧盒子背景
    headerLeftBg: "#574D57",

    // 2. Header Right Box Background顶部右侧盒子背景
    headerRightBg: "#C8C8C8",

    // 3. Header Decor Ellipses Gradient顶部装饰圆圈渐变
    headerDecorGradientStart: "#C8C8C8",
    headerDecorGradientEnd: "#A99DA9",
    
    // NEW: Header Marquee Background
    headerMarqueeBg: "#BAB0BA",

    // 4. Food Power Strip 食力指数条 (背景渐变 & 圆圈渐变)
    foodStripBgStart: "#C9C9C9",
    foodStripBgEnd: "#C9C9C9",
    foodStripCircleStart: "#C9C9C9",
    foodStripCircleEnd: "#A3A2A3",

    // 5. Radar Box Background雷达图背景
    radarBoxBg: "#767522",

    // 6. Character Box Background (IP Display Area)IP形象展示区背景
    characterBoxBg: "#f8fafc",

    // 7. Decor Elements in Character BoxIP区装饰元素颜色 (五种)
    decorPlusColor: "#E876AD",
    decorPlusSecondaryColor: "#D981A3",
    decorStarColor: "#FF8068",
    decorCircleColor: "#FF3E4E",
    decorSpeedLineColor: "#FF3E4E",
    
    // NEW: Character Sunburst Color
    characterSunburstColor: "#574D57",

    // 8. Traits Strip内外特质 (背景渐变 & 圆圈渐变)
    traitsStripBgStart: "#857985",
    traitsStripBgEnd: "#857985",
    traitsStripCircleStart: "#857985",
    traitsStripCircleEnd: "#AA9FAA",

    // 9. Traits Box Background标签部分背景
    traitsBoxBg: "#BCB2BC",
    
    // NEW: Traits Tag Text Color
    traitsTagText: "#574d57d8",

    // 10. Compatibility Section Background相吸属性背景
    compatibilityBg: "#F3F3F3",

    // 11. Footer Marquee Background底部轮播图背景
    footerMarqueeBg: "#BCB2BC",

    // 12. Refresh Button Background返回按钮背景
    refreshBtnBg: "#C8C8C8",

    // 13. Save Button Background保存按钮背景
    saveBtnBg: "#574D57",

    // General Text & Background
    textMain: "#140000",
    backgroundMain: "#ffffff"
  },

  radarData: [
    { subject: '精神浓度', value: 9, fullMark: 10 },
    { subject: '抗压韧性', value: 5, fullMark: 10 },
    { subject: '社交热量', value: 2, fullMark: 10 },
    { subject: '逻辑纯度', value: 10, fullMark: 10 },
    { subject: '情感甜度', value: 3, fullMark: 10 },
    { subject: '脑洞余韵', value: 9, fullMark: 10 },
  ],

    traits: [
    ["逻辑狂魔", "精神极简", "对笨蛋过敏"],
    ["离线思考中", "没什么耐心", "拒绝形式主义"],
    ["无情的提问机", "脑洞实验室", "不想解释第二遍"],
    ["情绪稳定得像冰块", "艺术市场操盘手", "思想漫游者"]
  ],


    compatibility: {
    attract: {
      title: "相吸属性",
      characters: [
        { name: "超冲芥末", image: ChaoChongJieMo },
        { name: "爆浆章鱼烧", image: BaoJiangZhangYuShao }
      ]
    },
    repel: {
      title: "死党属性",
      characters: [
        { name: "大锅关东煮", image: DaGuoGuanDongZhu },
        { name: "九宫格便当", image: JiuGongGeBianDang }
      ]
    }
  }
};
