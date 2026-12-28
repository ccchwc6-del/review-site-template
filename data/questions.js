// 题库数据（示例）。字段：ch 章号、id 题号（章内唯一）、type 单选/多选/判断/简答、
// stem 题干、options {A..E}（判断/简答可省略）、answer 答案（多选如 "AC"，判断 "对"/"错"）、
// analysis 解析、kp 对应知识点 code
window.QUESTIONS = [
  { ch:1, id:1, type:"单选", stem:"【示例题】下列哪一项是正确的？", options:{A:"示例选项 A",B:"示例选项 B（正确）",C:"示例选项 C",D:"示例选项 D"}, answer:"B", analysis:"示例解析：选 B。换成你的题目后把解析写在这里。", kp:"1.1" },
  { ch:1, id:2, type:"多选", stem:"【示例题】下列哪些属于示例要点？", options:{A:"要点 A",B:"无关项",C:"要点 B",D:"无关项二"}, answer:"AC", analysis:"示例解析：A、C 正确。", kp:"1.1" },
  { ch:1, id:3, type:"判断", stem:"【示例题】模板换科目只需要替换 data/ 里的数据。", answer:"对", analysis:"示例解析：对，页面代码不用改。", kp:"1.2" },
  { ch:1, id:4, type:"简答", stem:"【示例题】简述示例知识点二的易错点。", answer:"示例参考答案：写在这里，作答后对照自评。", analysis:"示例解析。", kp:"1.2" }
];
