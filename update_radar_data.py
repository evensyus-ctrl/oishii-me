import os
import re

# Data structure mapping MBTI to its radar data and character name
data_map = {
    "INTJ": {"name": "超冲芥末", "values": [10, 7, 2, 10, 1, 8]},
    "INTP": {"name": "冰镇荞麦面", "values": [9, 5, 2, 10, 3, 9]},
    "ENTJ": {"name": "极品海胆", "values": [8, 10, 7, 10, 2, 7]},
    "ENTP": {"name": "爆浆章鱼烧", "values": [7, 6, 9, 9, 4, 10]},
    "INFJ": {"name": "禅意抹茶", "values": [10, 6, 3, 7, 9, 10]},
    "INFP": {"name": "元气厚蛋烧", "values": [9, 3, 3, 4, 10, 10]},
    "ENFJ": {"name": "浓郁豚骨拉面", "values": [8, 7, 10, 5, 10, 7]},
    "ENFP": {"name": "惊喜鲷鱼烧", "values": [7, 5, 10, 4, 9, 10]},
    "ISTJ": {"name": "手作饭团", "values": [6, 10, 4, 9, 5, 2]},
    "ISFJ": {"name": "暖心味噌汤", "values": [7, 9, 5, 6, 10, 3]},
    "ESTJ": {"name": "九宫格便当", "values": [6, 10, 8, 10, 3, 2]},
    "ESFJ": {"name": "大锅关东煮", "values": [6, 8, 10, 5, 10, 4]},
    "ISTP": {"name": "手握寿司", "values": [5, 8, 3, 10, 3, 6]},
    "ISFP": {"name": "流心大福", "values": [8, 4, 4, 4, 9, 8]},
    "ESTP": {"name": "脆爽天妇罗", "values": [4, 9, 9, 8, 4, 5]},
    "ESFP": {"name": "豪华刺身拼盘", "values": [5, 7, 10, 5, 9, 7]}
}

# Radar chart subjects in order
subjects = ['精神浓度', '抗压韧性', '社交热量', '逻辑纯度', '情感甜度', '脑洞余韵']

base_dir = "src/app/data"

for mbti, info in data_map.items():
    filename = os.path.join(base_dir, f"{mbti.lower()}.ts")
    if not os.path.exists(filename):
        print(f"File not found: {filename}")
        continue
        
    with open(filename, "r") as f:
        content = f.read()
    
    # Update Character Name
    # Look for characterName: "..."
    content = re.sub(r'characterName:\s*"[^"]*"', f'characterName: "{info["name"]}"', content)
    
    # Update Radar Data
    # Construct the new radarData array string
    new_radar_data = "radarData: [\n"
    for i, subject in enumerate(subjects):
        val = info["values"][i]
        new_radar_data += f"    {{ subject: '{subject}', value: {val}, fullMark: 10 }},\n"
    new_radar_data += "  ],"
    
    # Replace the existing radarData block
    # This regex looks for radarData: \[ ... \] with multiline matching
    # We use a pattern that matches from 'radarData: [' until the closing '],'
    pattern = r'radarData:\s*\[\s*\{[^]]*\}\s*\]\s*,'
    
    # If the regex is tricky, we can try a simpler approach if the format is consistent
    # The previous generated files have a very consistent format
    
    # Let's use a robust regex that matches balanced braces if possible, or just non-greedy until ],
    content = re.sub(r'radarData:\s*\[[\s\S]*?\],\s*', new_radar_data + "\n\n  ", content)
    
    with open(filename, "w") as f:
        f.write(content)
        
    print(f"Updated {mbti}")

print("All files updated.")
