# 通用离线复习站模板

不限制科目的纯静态复习站模板：**换科目只需要替换 `data/` 里的三个数据文件，页面代码不用改。**

功能：知识点笔记、题库刷题（单选/多选/判断/简答）、今日复习卷、限时模拟考、错题本（答对自动移除）、考点热力图、学习看板、PWA 离线可用。进度存在浏览器 localStorage，不上传服务器。

仓库内为**示例数据**（1 章示例知识点 + 4 道示例题），替换成你的科目即可。

## 填数据（只改这三个文件）

### `data/config.js` — 科目设置
```js
window.SITE_CONFIG = {
  subject: "你的科目名",
  subtitle: "首页副标题",
  storageKey: "my-subject-v1", // 换科目改个名，避免和旧科目串进度
  dailyCount: 20, mockCount: 20, mockMinutes: 30
};
```

### `data/knowledge.js` — 知识点
```js
window.KNOWLEDGE = { chapters: [
  { ch: 1, name: "章名", kps: [
    { code: "1.1", title: "知识点标题", note: "讲解（支持换行）", points: ["要点1", "要点2"] }
  ]}
]};
```

### `data/questions.js` — 题库
```js
window.QUESTIONS = [
  { ch:1, id:1, type:"单选", stem:"题干", options:{A:"…",B:"…",C:"…",D:"…"},
    answer:"B", analysis:"解析", kp:"1.1" },
  { ch:1, id:2, type:"多选", stem:"…", options:{A:"…",B:"…",C:"…"}, answer:"AC", analysis:"…", kp:"1.1" },
  { ch:1, id:3, type:"判断", stem:"…", answer:"对", analysis:"…", kp:"1.1" },
  { ch:1, id:4, type:"简答", stem:"…", answer:"参考答案", analysis:"…", kp:"1.1" }
];
```
字段说明：`ch` 章号；`id` 章内题号（唯一）；`kp` 对应知识点 `code`（热力图按它统计）；判断题不用写 `options`。

## 换科目步骤
1. 改 `data/config.js` 的科目名和 `storageKey`。
2. 把 `data/knowledge.js`、`data/questions.js` 换成新科目的知识点与题库（可让 AI 按上面格式批量生成）。
3. 改 `sw.js` 里的缓存版本号（如 `review-template-v2`），让已安装的 PWA 更新。
4. 部署（见下），完成。

## 本地运行
```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```
不要直接双击 `index.html`（`file://` 下 localStorage/PWA 受限）。

## GitHub Pages 部署
1. 把本目录全部文件推到 GitHub 仓库（公开或私有均可，Pages 需对应权限）。
2. 仓库 Settings → Pages → Source 选 `Deploy from a branch`，分支 `main`、目录 `/ (root)`，保存。
3. 等一两分钟，打开 `https://<用户名>.github.io/<仓库名>/`。
4. 手机浏览器「添加到主屏幕」后接近原生 App，首次打开后断网可用。

## 目录
```
index.html 首页+知识点   exam.html 刷题      review.html 今日复习
mock.html 模拟考        mistakes.html 错题本 heatmap.html 热力图  stats.html 看板
data/     config.js / knowledge.js / questions.js（只改这里）
assets/   style.css / app.js（模板引擎，勿改）
manifest.json / sw.js / icons/（PWA）
```

MIT License。模板抽自计量经济学离线复习站（同作者），已去除全部科目题库与笔记内容。

## 换科目步骤

1. 改 `data/config.js`：科目名、副标题、storageKey（每科唯一，避免进度串科）、每日/模拟题量。
2. 改 `data/knowledge.js`：按章填知识点（code/title/note/points）。
3. 改 `data/questions.js`：按格式填题库，kp 填对应知识点 code；多选答案如 `"AC"`，判断填 `"对"`/`"错"`。
4. 本地 `python3 -m http.server` 打开检查 7 个页面，再部署到 GitHub Pages。
5. 设计功能（字号调节、44px 触控、安全区）已内置，无需改引擎文件。
