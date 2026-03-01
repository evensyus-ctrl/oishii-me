export interface Question {
  id: number;
  text: string;
  options: {
    label: string;
    text: string;
    value: number; // A=3, B=2, C=1, D=0
  }[];
  dimension: 'E/I' | 'S/N' | 'T/F' | 'J/P';
}

export const questions: Question[] = [
  // E/I Dimension: 1, 5, 9
  {
    id: 1,
    dimension: 'E/I',
    text: "刚进店，你会选哪个位置“降落”？",
    options: [
      { label: 'A', text: "吧台正中央！我想看主厨捏寿司，顺便听听隔壁的八卦。", value: 3 },
      { label: 'B', text: "靠窗的位置，可以看到街道，也能感受到店内的人气。", value: 2 },
      { label: 'C', text: "角落的两人位，最好有帘子遮一下，比较有安全感。", value: 1 },
      { label: 'D', text: "躲进最深处的包间，谢绝一切视线交流，我要开动啦！", value: 0 },
    ],
  },
  {
    id: 5,
    dimension: 'E/I',
    text: "店里突然放起了欢快的音乐，你的反应是？",
    options: [
      { label: 'A', text: "身体跟着摇摆，甚至想拉着朋友一起举杯。", value: 3 },
      { label: 'B', text: "轻轻打拍子，感觉心情被点亮了。", value: 2 },
      { label: 'C', text: "默默在心里哼歌，但表面依然很冷静。", value: 1 },
      { label: 'D', text: "觉得稍微有点吵，想把耳机戴上沉浸在自己的世界。", value: 0 },
    ],
  },
  {
    id: 9,
    dimension: 'E/I',
    text: "如果店主邀请你参加“食客大联欢”，你会？",
    options: [
      { label: 'A', text: "冲啊！认识新朋友的机会怎么能错过？", value: 3 },
      { label: 'B', text: "观望一下，如果氛围好就加入聊聊。", value: 2 },
      { label: 'C', text: "委婉拒绝，还是更喜欢和熟悉的人吃顿饭。", value: 1 },
      { label: 'D', text: "迅速结账，社交恐怖分子出没，快撤！", value: 0 },
    ],
  },

  // S/N Dimension: 2, 6, 10
  {
    id: 2,
    dimension: 'S/N',
    text: "看到菜单上写着“夏日幻觉·卷”，你觉得它是？",
    options: [
      { label: 'A', text: "应该就是加了芒果和薄荷的加州卷吧，去问问店员。", value: 3 },
      { label: 'B', text: "只要图片看起来料足、卖相好，我就信它。", value: 2 },
      { label: 'C', text: "感觉吃了会像在云端漂浮，一定是种玄妙的味道。", value: 1 },
      { label: 'D', text: "这个名字背后一定藏着主厨的一段浪漫往事！", value: 0 },
    ],
  },
  {
    id: 6,
    dimension: 'S/N',
    text: "你会如何评价你正在吃的这块炸鸡？",
    options: [
      { label: 'A', text: "炸得够不够透，肉质嫩不嫩，外皮脆度几颗星。", value: 3 },
      { label: 'B', text: "份量大不大，配的柠檬汁够不够解腻，性价比高吗？", value: 2 },
      { label: 'C', text: "咬下去的瞬间，感觉像是在阳光下的草地奔跑。", value: 1 },
      { label: 'D', text: "这种脆脆的声音，让我想起小时候在老家听到的蝉鸣。", value: 0 },
    ],
  },
  {
    id: 10,
    dimension: 'S/N',
    text: "店里有个奇怪的许愿池，你会许什么愿？",
    options: [
      { label: 'A', text: "希望下一顿饭能吃到更地道的鳗鱼饭！", value: 3 },
      { label: 'B', text: "希望工资翻倍，这样就能天天吃大餐了。", value: 2 },
      { label: 'C', text: "希望世界上所有的食物都能变成治愈系的精灵。", value: 1 },
      { label: 'D', text: "希望能穿越到未来的日料店，看看那里的黑科技。", value: 0 },
    ],
  },

  // T/F Dimension: 3, 7, 11
  {
    id: 3,
    dimension: 'T/F',
    text: "朋友点的拉面里有他不吃的香菜，你会说？",
    options: [
      { label: 'A', text: "“这种店一般都会放香菜，下次点餐记得看清楚备注哦。”", value: 3 },
      { label: 'B', text: "“别浪费，给我吧，我帮你解决掉。”", value: 2 },
      { label: 'C', text: "“呜呜太惨了，我去问问服务员能不能重新做一碗？”", value: 1 },
      { label: 'D', text: "“这碗面太不贴心了！我们一起给它画个叉叉！”", value: 0 },
    ],
  },
  {
    id: 7,
    dimension: 'T/F',
    text: "服务员不小心把茶水洒在了你刚买的裙子上：",
    options: [
      { label: 'A', text: "先冷静评估裙子的材质是否好打理，再和店长谈赔偿方案。", value: 3 },
      { label: 'B', text: "觉得对方应该受过专业培训，不该犯这种低级错误。", value: 2 },
      { label: 'C', text: "看到对方快急哭了，赶紧说“没关系没关系”，自己去擦擦。", value: 1 },
      { label: 'D', text: "觉得这是今天的一个小插曲，甚至觉得那个水渍形状挺可爱的。", value: 0 },
    ],
  },
  {
    id: 11,
    dimension: 'T/F',
    text: "如果你要开一家店，你会因为什么而自豪？",
    options: [
      { label: 'A', text: "厨房流程像实验室一样精确，出餐零误差。", value: 3 },
      { label: 'B', text: "账目清清楚楚，每年稳健盈利，是行业标杆。", value: 2 },
      { label: 'C', text: "每个进店的客人都能带走一个温暖的故事。", value: 1 },
      { label: 'D', text: "店里的每一个角落都充满了我的个性和灵魂。", value: 0 },
    ],
  },

  // J/P Dimension: 4, 8, 12
  {
    id: 4,
    dimension: 'J/P',
    text: "面前有一堆美食，你的进餐逻辑是？",
    options: [
      { label: 'A', text: "严格遵守：先冷后热，先素后荤，甜点最后！", value: 3 },
      { label: 'B', text: "按照我预想好的“最佳风味组合”依次下箸。", value: 2 },
      { label: 'C', text: "看着哪个顺眼吃哪个，随缘夹菜。", value: 1 },
      { label: 'D', text: "把好吃的都留到最后，或者最先把好吃的干掉。", value: 0 },
    ],
  },
  {
    id: 8,
    dimension: 'J/P',
    text: "还没吃完饭，你已经在想下一步去哪了：",
    options: [
      { label: 'A', text: "我已经订好了 20:00 的私人影院，咱们不能迟到。", value: 3 },
      { label: 'B', text: "稍微搜了一下附近的公园，可以去散散步消食。", value: 2 },
      { label: 'C', text: "等吃饱了再说吧，现在的我只想专注于这碗饭。", value: 1 },
      { label: 'D', text: "看缘分！说不定等会儿路过哪家酒吧就进去了。", value: 0 },
    ],
  },
  {
    id: 12,
    dimension: 'J/P',
    text: "面对复杂的菜单，你会纠结多久？",
    options: [
      { label: 'A', text: "0秒，我在路上已经研究好菜单并做出了决定。", value: 3 },
      { label: 'B', text: "大约2分钟，快速筛选出重点推荐款。", value: 2 },
      { label: 'C', text: "可能会很久，总觉得这个也行，那个也不错。", value: 1 },
      { label: 'D', text: "把菜单推给别人：“你点吧，我负责吃，人生最恨做选择题！”", value: 0 },
    ],
  },
];
