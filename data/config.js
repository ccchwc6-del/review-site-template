// ===== 换科目只改 data/ 三个文件 =====
window.SITE_CONFIG = {
  subject: "示例科目",          // 科目名，显示在标题/首页
  subtitle: "离线复习站模板 · 示例数据，替换 data/ 即可换科目",
  storageKey: "review-template-v1", // 进度存浏览器 localStorage 的键，换科目建议改名避免串进度
  dailyCount: 20,               // 今日复习卷题数
  mockCount: 20,                // 模拟考题数
  mockMinutes: 30               // 模拟考限时（分钟）
};
