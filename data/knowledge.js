// 知识点数据（示例）。chapters[].kps[]：code 编号、title 标题、note 笔记（支持简单换行）、points 要点数组
window.KNOWLEDGE = {
  chapters: [
    {
      ch: 1, name: "示例章 · 基础概念",
      kps: [
        { code: "1.1", title: "示例知识点一", note: "这是示例笔记。把这里换成你的知识点讲解即可。\n支持换行。", points: ["要点示例 A", "要点示例 B"] },
        { code: "1.2", title: "示例知识点二", note: "示例笔记二：公式、定义、易错点都可以写在这里。", points: ["易错点示例"] }
      ]
    }
  ]
};
