/**
 * ============================================================
 *  这是整个网站唯一需要你改的文件。
 *  所有文字、链接、经历、项目都写在这里，改完即生效。
 *  页面上不显示的内容（比如某段经历暂时不想放），
 *  就把对应那一项整段删掉，或者把数组留空 []。
 * ============================================================
 */

/* ---------- 1. 基本信息（页头 + 页脚 + SEO 都用它） ---------- */
export const profile = {
  /** 你的名字，显示在页面最上方 */
  name: "白墨",
  /** 一句话介绍，显示在名字下方。建议 15-30 字，说清"你是谁 + 做什么" */
  tagline: "学一点光电，做一点东西。",
  intro: "光电本科在读。在做光纤激光器的热仿真，也在课题组参与超导纳米线单光子探测器（SNSPD）方向的科研训练；课余写一些让科研写作更顺手的小工具。",
  /** 所在城市，可以留空 "" */
  location: "北京",
  /** 学校 · 专业，显示在首页名字下方 */
  school: "北京工业大学 · 光电信息科学与工程",
  /** 联系邮箱 */
  email: "baimo923127@gmail.com",
  /** 头像图片：把图片放进 public/images/ 目录，然后填 "/images/文件名.jpg" */
  avatar: "/images/avatar.webp",
  /**
   * 简历 PDF（可选）：把 PDF 放进 public/ 目录，这里填 "/resume.pdf"。
   * 不需要就保持空字符串 ""，按钮会自动隐藏。
   */
  resumeFile: "",

  /** 自我介绍段落，每写一句就是一段。想加就加，想删就删 */
  bio: [
    "我是白墨，一个喜欢动手做东西、也还在探索方向的光电本科生。",
    "现在手上有两件事：一是用仿真研究高功率掺铥光纤放大器为什么会在熔接点附近烧毁，已经整理成了第一篇论文初稿；二是在课题组参与超导纳米线单光子探测器（SNSPD）方向的科研训练，协助器件仿真计算。",
    "接下来想把仿真和实验接起来：动手测一测光纤上的温度，也试着和同学一起做一台完整的光纤激光器。",
  ],

  /** 社交链接。不需要的整行删掉即可 */
  socials: [
    { label: "GitHub", url: "https://github.com/baimo923127-ops" },
    { label: "微信", url: "" },
  ],
};

/* ---------- 2. 工作 / 实习经历（最新的一条放最上面） ---------- */
export const experience = [
  // 现在留空：整个「工作经历」栏目和导航栏里的链接都会自动消失，不会留空壳。
  // 以后有实习 / 竞赛 / 科研经历时，把下面这段取消注释、改成你的内容即可：
  //
  // {
  //   period: "2025.07 — 2025.09",
  //   role: "实习岗位 / 参赛角色",
  //   org: "公司 / 实验室 / 战队名称",
  //   location: "城市",
  //   summary: "一句话概括你负责什么。",
  //   highlights: [
  //     "具体成果，最好带数字。",
  //   ],
  // },
];

/* ---------- 3. 项目 / 作品（想放几个放几个） ---------- */
export const projects = [
  {
    title: "掺铥光纤放大器熔接点热损伤仿真",
    shortTitle: "光纤为什么会在熔接点烧掉",
    status: "课题研究 · 进行中",
    period: "2026.11 —",
    summary:
      "一台高功率掺铥光纤放大器（2 μm 波段）在泵浦端熔接点附近烧毁过。我用仿真把光纤里每一种发热来源逐项算清楚，看哪一项真正决定了温度，以及散热变差时安全功率还剩多少。",
    /** 整行宽的重点项目卡，右侧配示意图（sketch 目前支持 "fiber"） */
    featured: true,
    sketch: "fiber",
    steps: [
      { mark: "建", text: "用速率方程算泵浦光在光纤里怎样被吸收、放大，再接上二维导热模型" },
      { mark: "拆", text: "把热源逐项分开，看每一项各贡献多少温升" },
      { mark: "判", text: "分析散热接触好坏对安全工作功率的影响" },
    ],
    terminal: [],
    terminalNote: "",
    detailsLabel: "了解这项研究",
    details: [
      { label: "研究背景", text: "课题组方向是中红外超连续谱激光，其中一个问题是光纤材料的热损伤机理。这次熔接点烧毁是一个具体案例。" },
      { label: "我的参与", text: "负责建模与仿真分析，用 AI 工具辅助推导和代码复核；结果已整理成论文初稿。" },
      { label: "下一步", text: "配合实验测量散热接触热阻和光纤温度分布，用实测数据检验仿真结论。" },
    ],
    tags: ["光纤激光", "热仿真", "MATLAB", "2 μm"],
    links: [],
    highlights: [],
  },
  {
    title: "超导纳米线单光子探测器（SNSPD）芯片设计与制备",
    shortTitle: "从一束光，到一次探测",
    status: "科研训练 · 进行中",
    period: "2026 —",
    summary:
      "一根几十纳米宽的超导线，吸收一个光子就会局部失超，产生一个可以被读出的电压脉冲。我在课题组里从这里开始学起。",
    /** 卡片里的“我在做什么”小清单：mark 是左边的一个字 */
    steps: [
      { mark: "学", text: "器件结构：纳米线回折、光学腔与读出电路" },
      { mark: "算", text: "用 MATLAB 协助课题组做器件仿真计算" },
      { mark: "看", text: "了解微纳加工的工艺流程" },
    ],
    /** 终端示意（可选）：type 为 cmd / ok / warn */
    terminal: [],
    terminalNote: "",
    detailsLabel: "了解这项科研训练",
    details: [
      { label: "课题背景", text: "科研训练课题「面向 AI 的光电芯片」下的子课题，关注超导纳米线单光子探测器的芯片设计与制备。" },
      { label: "我的参与", text: "参与课题组科研训练，协助进行器件仿真计算。" },
      { label: "正在学习", text: "课外自学 MATLAB，将课程学习与器件仿真联系起来。" },
    ],
    tags: ["SNSPD", "超导器件", "光电芯片", "MATLAB"],
    links: [],
    highlights: [],
  },
  {
    title: "dsh-latex-kit · DeepSeek Harness 插件",
    shortTitle: "让 LaTeX 写作少一点折腾",
    status: "开源工具 · v0.1.0",
    period: "MIT",
    summary: "把编译、参考文献检查和公式渲染整合进 AI 助手，写论文时不用在几个工具之间来回切换。",
    steps: [],
    terminal: [
      { type: "cmd", text: "latex_doctor" },
      { type: "ok", text: "TeX 环境可用" },
      { type: "cmd", text: "cite_audit main.tex" },
      { type: "warn", text: "引用了但未在 .bib 中找到的条目" },
      { type: "cmd", text: 'latex_render "E = h\\nu"' },
      { type: "ok", text: "已输出 SVG" },
    ],
    terminalNote: "终端内容为示意 · 共 7 个工具：编译诊断 / 文献检查 / 公式转 SVG",
    detailsLabel: "功能与使用说明",
    details: [
      { label: "为什么做", text: "围绕科研写作中的编译、文献和公式处理需求，把常用操作整理为 DeepSeek Harness 可调用的工具。" },
      { label: "如何使用", text: "从 GitHub 安装插件，按需下载 Tectonic 编译运行时。文献补全需要联网，公式渲染需要可选的 MathJax。具体步骤见安装说明。" },
      { label: "当前状态", text: "MIT 开源，早期版本持续完善。仓库记录了 Windows 下的编译与中文文档验证；DSH 宿主内启动与跨平台验证仍待完善。" },
    ],
    tags: ["JavaScript", "LaTeX", "科研工具", "MIT"],
    links: [
      { label: "查看源码", url: "https://github.com/baimo923127-ops/dsh-latex-kit" },
      { label: "安装与使用", url: "https://github.com/baimo923127-ops/dsh-latex-kit#安装" },
    ],
    highlights: [],
  },
];

/* ---------- 3.5 笔记（status 留空表示已发布；url 填文章链接） ---------- */
// 整个数组留空 []，“笔记”栏目和导航链接都会隐藏。
export const notes = [
  { topic: "光纤激光", title: "光纤为什么会在熔接点烧掉", summary: "热从哪里来、为什么散热比功率更要紧，用仿真讲一个真实的烧纤案例。", status: "规划中", url: "" },
  { topic: "SNSPD", title: "一个光子是怎么被“看见”的", summary: "从超导、热点到电压脉冲，给同学讲明白 SNSPD 的工作原理。", status: "规划中", url: "" },
  { topic: "MATLAB", title: "我的第一个器件仿真", summary: "从零搭起一个仿真脚本，记录踩过的坑。", status: "规划中", url: "" },
  { topic: "LaTeX", title: "用 LaTeX 写实验报告的一套配置", summary: "模板、参考文献和公式，配合 dsh-latex-kit 使用。", status: "规划中", url: "" },
];

/* ---------- 3.6 时间线（“关于我”右侧，按时间先后写；future: true 表示还没发生） ---------- */
export const timeline = [
  { date: "2025.09", title: "进入北京工业大学", detail: "光电信息科学与工程 · 本科" },
  { date: "2026", title: "加入课题组科研训练", detail: "SNSPD 器件设计与制备方向" },
  { date: "2026.10", title: "发布 dsh-latex-kit v0.1.0", detail: "第一个开源工具" },
  { date: "2026.11", title: "开始光纤熔接点热仿真", detail: "掺铥光纤放大器 · 2 μm 波段" },
  { date: "2026.11", title: "完成第一篇论文初稿", detail: "光纤热仿真方向，准备投稿" },
  { date: "2026.12", title: "参与星火项目", detail: "和同学一起做一台 2 μm 光纤激光器" },
  { date: "2029.06", title: "预计毕业", detail: "", future: true },
];

/* ---------- 4. 技能（按分组写，每组一行标签） ---------- */
export const skills = [
  { group: "工具", items: ["Python", "MATLAB"], note: "用 MATLAB 做器件仿真和光纤热仿真。" },
  { group: "在学", items: ["模拟电子技术", "物理光学", "信号与系统"], note: "把基础课连到实际问题。" },
  { group: "关注", items: ["光纤激光", "光电芯片", "单光子探测"], note: "器件、光与热之间的联系。" },
];

/* ---------- 5. 教育经历（不需要就写 [] ） ---------- */
export const education = [
  {
    period: "2025.09 — 2029.06（预计毕业）",
    school: "北京工业大学",
    degree: "光电信息科学与工程 · 本科在读",
    detail: "",
  },
];

/* ---------- 6. 网站自身的设置 ---------- */
export const site = {
  /** 浏览器标签页上显示的文字 */
  title: "白墨 · 个人主页",
  /** 搜索引擎和分享卡片上显示的描述 */
  description: "我是白墨，北京工业大学光电本科生。记录光纤激光热仿真、单光子探测方向的科研训练，以及正在动手做的东西。",
  /**
   * 网站正式域名。买了域名后改这里，形如 "https://yourname.com"。
   * 还没买就先留空字符串 ""。
   */
  url: "https://baimo-48b.pages.dev",
};
