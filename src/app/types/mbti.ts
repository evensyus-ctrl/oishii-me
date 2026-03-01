export interface MBTIResultData {
  id: string; // unique identifier for the result page config
  mbti: string; // e.g., "ISFP"
  characterName: string; // e.g., "流心大福"
  characterImage: string; // URL or path to the main character image
  
  // Food Label Colors
  labelColor?: string; // Optional: Background color for food label
  labelTextColor?: string; // Optional: Text color for food label

  // Theme Colors - Detailed Configuration
  theme: {
    // 1. Header Left Box Background
    headerLeftBg: string; // e.g., #9164ff

    // 2. Header Right Box Background
    headerRightBg: string; // e.g., #d7b3fd

    // 3. Header Decor Ellipses Gradient
    headerDecorGradientStart: string; // e.g., #D8B4FE
    headerDecorGradientEnd: string; // e.g., #A1A2FB
    
    // NEW: Header Marquee Background
    headerMarqueeBg: string; // e.g., #D8B4FE

    // 4. Food Power Strip
    foodStripBgStart: string; // e.g., #A78BFA
    foodStripBgEnd: string; // e.g., #9164FF
    foodStripCircleStart: string; // e.g., #A78BFA
    foodStripCircleEnd: string; // e.g., #9164FF

    // 5. Radar Box Background
    radarBoxBg: string; // e.g., #5396FF

    // 6. Character Box Background (IP Display Area)
    characterBoxBg: string; // e.g., #f8fafc (slate-50)

    // 7. Decor Elements in Character Box (5 types)
    decorPlusColor: string; // e.g., #818cf8 (indigo-400)
    decorPlusSecondaryColor: string; // e.g., #f472b6 (pink-400)
    decorStarColor: string; // e.g., #F472B6
    decorCircleColor: string; // e.g., #93c5fd (blue-300)
    decorSpeedLineColor: string; // e.g., #c084fc (purple-400)
    
    // NEW: Character Sunburst Color
    characterSunburstColor: string; // e.g., #6366f1

    // 8. Traits Strip
    traitsStripBgStart: string; // e.g., #8b5cf6
    traitsStripBgEnd: string; // e.g., #8b5cf6
    traitsStripCircleStart: string; // e.g., #8B5CF6
    traitsStripCircleEnd: string; // e.g., #5373FF

    // 9. Traits Box Background (Marquee Area)
    traitsBoxBg: string; // e.g., #c9acfe
    
    // NEW: Traits Tag Text Color
    traitsTagText: string; // e.g., #9164ff

    // 10. Compatibility Section Background (Cards)
    compatibilityBg: string; // e.g., #fdf2f8

    // 11. Footer Marquee Background
    footerMarqueeBg: string; // e.g., #e9d5ff

    // 12. Refresh Button Background
    refreshBtnBg: string; // e.g., #d8b4fe

    // 13. Save Button Background
    saveBtnBg: string; // e.g., #9164ff

    // General Text & Background
    textMain: string; // e.g., #140000
    backgroundMain: string; // e.g., #ffffff
  };

  // Content
  hashtags: string[]; // ["#审美极佳", "#感性敏锐"]
  description: string; // "对美有极强的感知力..."
  
  // Radar Chart Data
  radarData: { subject: string; value: number; fullMark: number }[];
  
  // Traits Marquee Data (4 rows)
  traits: string[][];
  
  // Compatibility Section
  compatibility: {
    attract: {
      title: string; // "相吸属性"
      characters: { name: string; image: string }[];
    };
    repel: {
      title: string; // "相克属性"
      characters: { name: string; image: string }[];
    };
  };
}
