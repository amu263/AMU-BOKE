
export const diaryData: DiaryItem[] = [
    {
        "id": 1,
        "content": "明天就又要上班了，好难受，好想哭",
        "date": "2026-05-24T10:16:16Z",
        "images": [],
        "location": "安庆",
        "mood": "有点糟糟",
        "tags": [
            "日记",
            "伤心"
        ]
    },
    {
        "id": 2,
        "content": "好久没通关游戏了，开心",
        "date": "2026-05-24T20:23:41Z",
        "images": [
            "/images/diary/EcoPaste_D6z92YRHZuvr3Eh-d274t.png",
        ],
        "location": "安庆，家，台式电脑",
        "mood": "开心",
        "tags": [
            "游戏",
            "帅"
        ]
    }
];

// ========== 添加以下两个函数 ==========
export const getDiaryList = (): DiaryItem[] => {
  return diaryData;
};

export const getAllTags = (): string[] => {
  const tagsSet = new Set<string>();
  diaryData.forEach((item) => {
    if (item.tags) {
      item.tags.forEach((tag) => tagsSet.add(tag));
    }
  });
  return Array.from(tagsSet);
};