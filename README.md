# 🎄 手势控制 3D 粒子圣诞树

一个使用 Three.js、MediaPipe Hands 和 GSAP 构建的交互式 3D 粒子圣诞树，通过手势控制实现丰富的交互效果。

<div align="center">
  <img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/MediaPipe-FF6F00?style=for-the-badge&logo=google&logoColor=white" alt="MediaPipe" />
</div>

## ✨ 特性

- 🎨 **华丽的视觉效果**
  - 金色发光粒子系统
  - 多层烟花爆炸效果
  - 飘雪动画
  - 电影级光晕效果（UnrealBloomPass）
  - 树顶闪烁星星

- 🤲 **丰富的手势交互**
  - **握拳**：控制粒子聚合成树形
  - **张开**：粒子散开成星尘
  - **6DOF 控制**：握拳时移动手部旋转树
  - **1 根手指**：切换颜色主题
  - **2 根手指**：开启/关闭飘雪
  - **3 根手指**：触发烟花效果

- 🌲 **真实的树形**
  - 基于 Phyllotaxis（叶序）算法的自然树形
  - 指数轮廓，底部宽顶部尖
  - 分层结构，清晰的层次感
  - 深棕色树干

- ⚡ **高性能**
  - 5000+ 粒子流畅运行
  - 60fps 稳定帧率
  - 优化的物理模拟


## 🇨🇳 本地化改动（本项目已应用）

原版所有外部依赖都走境外 CDN，国内打开会卡在 `VISION FAILED`、树永远保持炸开状态。本副本已做如下修改：

| 问题 | 处理 |
| --- | --- |
| `cdn.jsdelivr.net` / `cdnjs.cloudflare.com` 不可达 | MediaPipe `hands` / `camera_utils` / `drawing_utils` 已 npm 安装并复制到 `public/mediapipe/`，`index.html` 改为本地相对路径；`Hands.locateFile` 改用 `import.meta.env.BASE_URL` |
| `cdn.tailwindcss.com` 不可达导致 UI 全丢 | 改为 `tailwindcss@3` + PostCSS 本地构建（新增 `tailwind.config.js`、`postcss.config.js`、`index.css`） |
| 手势不可用时无法看成树 | 新增「🎄 形成圣诞树 / 💥 散开粒子」按钮与「恢复手势控制」，按钮模式会暂停手势回调避免互相覆盖 |
| Bloom 2.2 + 粒子过亮，树烧成一片白 | Bloom 降到 0.42 / radius 0.25 / threshold 0.9；粒子 `gl_PointSize` 系数 300→210、alpha ×0.7、自发光峰值下调 |

本地启动：`npm install && npm run dev`，访问 http://127.0.0.1:3000/gesture-christmas-tree-2/ 。


## 🖐️ 手势与主题（本副本修复 / 扩充）

**手势识别修复**
- 手指伸直判定由「指尖与掌心的 y 距离」改为**指尖到手腕距离 vs 指根 PIP 到手腕距离 ×1.12**，手掌倾斜时不再全错。
- 握拳只要求四指蜷起（拇指不参与），并与 1/2/3 指**互斥**——原先伸 1 指会同时触发握拳和换主题。
- 离散手势（1/2/3 指）需要**连续 3 帧稳定** + 300ms 冷却，避免抖动连切。
- 修复 `new THREE.Float32Array(...)`（three 无此构造器），**3 指烟花原先一触发就报错**，现改为原生 `Float32Array`。
- MediaPipe 本地化，`Hands.locateFile` 走 `BASE_URL`，不再依赖 `cdn.jsdelivr.net`。
- 界面右上角新增 `识别: 手 N · 手势 · 伸指数` 实时回显；`VISION ACTIVE` 表示摄像头与识别已就绪。
- 手动「形成圣诞树 / 散开粒子」按钮是兜底，点「恢复手势控制」即可交还手势。

**主题：8 套可切换**

经典圣诞 / 冰雪奇缘 / 梦幻粉紫 / 暖金日落 / 森林秘境 / 糖果童话 / 深海蓝调 / 霓虹幻彩。

- 配置集中在 `components/GestureTree.tsx` 顶部的 `THEMES` 数组：名称、星光滑晕色、4~5 色粒子配比（含权重与亮度 boost）。
- 1 根手指按顺序切换；界面右上角也提供全部主题的点击切换，两条路径共用 `applyTheme()`，粒子颜色与星星色调同步更新。
- 初始粒子配色也取自 `THEMES[0]`，不再硬编码。


## ❄️ 飘雪开关 / 礼物 / 碎钻 / 手机适配（本副本新增）

- **飘雪改为显式开关**：`❄️ 开始飘雪` 后持续下雪，`⏹ 关闭飘雪` 才停止；关闭时会重新随机分布雪花位置，下次开始是全新一场雪。2 指手势只负责"开启"。
- **礼物装饰**：树底周围 9 个（手机 6 个）彩色礼盒，带金色/白色丝带，仅在成树时显示，随树缓慢转动。
- **碎钻外层**：独立 Points 粒子层（桌面 3000 / 手机 1400），沿树表面螺旋分布，用轻量 shader 做逐点相位闪烁；成树时显示，散开时隐藏，不参与物理更新以保证流畅。
- **手机自适应**：小屏/触摸设备降低 DPR 上限（2→1.25）、碎钻与礼物数量；竖屏自动拉远相机（aspect<0.75 时 z=50），resize 时同步；UI 面板与按钮在窄屏下压缩，避免遮挡树。


## 🎵 背景音乐 / 🖼️ 背景照片 / 🎨 可折叠主题（本副本新增）

- **背景音乐**：`public/media/bgm.mp3`（小北LinY - 1000 winters），循环播放，默认开启，音量 0.45。浏览器禁止无声自动播放，所以页面加载先试播，被拦后**首次点击任意位置自动补播**；右上角 `🎵 音乐开 / 🔇 音乐关` 可随时切换。
- **背景照片**：`public/media/bg-winter.jpg`（雪夜校园，已压暗到 42% 亮度、略微降饱和，避免压过粒子树），作为 `scene.background` 贴图；雾效同步改为更淡的冷色。
- **主题面板折叠**：默认收起，只显示 `🎨 主题 ▲/▼`；展开后是 8 个主题。手机端选中主题后自动收起，不挡画面。
- **手机端隐藏巨型 `MERRY CHRISTMAS`**：避免成树时大字盖满屏幕。


## 📷 摄像头/手势修复（2026-12-15）

之前电脑端和手机端都识别不到手势，根因有三个，都在加载链路上：

1. **模型文件缺失**：`public/mediapipe` 里缺 `hands.binarypb`、`hand_landmark_full.tflite`、`hand_landmark_lite.tflite`（已从 `node_modules/@mediapipe/hands` 补齐）。
2. **video 被 `display:none`**：浏览器会停止解码视频，导致识别循环拿不到帧。现在视频移到屏幕外保活，右上角 `📷 摄像头` 可在左下角显示预览画面。
3. **开发环境 StrictMode 双跑 effect**：MediaPipe wasm 不能同页重建，已移除 StrictMode，并在重试摄像头时复用已有实例。

取流改为自实现：`getUserMedia`（前置摄像头 + 多组约束回退 + 超时）→ 首帧到达才显示 `VISION ACTIVE` → rAF 约 30fps 调 `hands.send()`。


## ⚡ 张手/握拳过渡优化（2026-12-15）

- 手势目标改为**瞬时切换**（`pinchTargetRef` 1/0），去掉了原来 GSAP `0.3s / 0.5s` 的 tween 延迟。
- 渲染循环内用**指数平滑**（`MathUtils.damp`）跟随目标：握拳约 105ms 到 90%、张手约 145ms，收敛无过冲。
- 识别循环去掉手机端额外 100ms 的间隔等待（`send` 本就串行），手势到画面的延迟更短。
- 粒子物理按真实帧间隔归一化（`k = dt*60`），低帧率手机上的聚合/散开速度与桌面一致；`time` uniform 也改用真实 dt。
- 树干、礼物、碎钻按聚合度**淡入淡出**（不再布尔显隐瞬间弹出）；星星缩放与视角旋转由每帧新建 GSAP tween 改为阻尼插值，消除卡顿与 GC 抖动。
- 握拳即时响应；张开手有 50ms 宽限防抖，偶发丢帧 300ms 内保持当前形态，避免识别抖动造成闪烁。


## 📱 OPPO / 应用内浏览器兼容（2026-12-15）

- 手势模型初始化超时从 15s 延长到 45s，并显示加载秒数；超时错误正确命名为 `MODEL_TIMEOUT`（此前被显示为笼统的 `Error`）。
- 摄像头等待超时 12s → 25s，请求期间提示“请在弹窗中允许使用摄像头”。
- 错误面板显示具体原因与处理方法，并区分 `NotAllowedError / NotReadableError / MODEL_TIMEOUT / MODEL_LOAD_FAILED` 等。
- 检测到微信/QQ/UC 等应用内浏览器时，底部显示提示条，可一键复制链接到系统浏览器打开。


## 🚀 模型加载优化（2026-12-15 晚）

- 6 个模型资源改为**并行预取**并显示真实进度（`正在加载手势模型 7.6/12MB · 2s`），不再依赖 MediaPipe 默认的串行下载；预取结果直接进入浏览器 HTTP 缓存，初始化阶段不再重复下载。
- 预取失败提示 `MODEL_NETWORK_FAILED`（网络中断/GitHub Pages 访问过慢），预取完成后的初始化超时为 90 秒。
- OPPO 自带浏览器（UA 含 `HeyTapBrowser`）不再被误判为应用内浏览器；错误面板弹出时隐藏底部应用内提示条，避免遮挡。

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 运行开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## 🌐 在线部署

### GitHub Pages（已配置自动部署）

项目已配置 GitHub Actions 自动部署到 GitHub Pages。

1. **启用 GitHub Pages**：
   - 进入仓库设置：https://github.com/fuguther/gesture-christmas-tree-2/settings/pages
   - Source 选择：**GitHub Actions**
   - 保存设置

2. **自动部署**：
   - 每次推送到 `main` 分支会自动触发部署
   - 部署完成后，访问：`https://fuguther.github.io/gesture-christmas-tree-2/`

3. **手动触发部署**：
   - 在 GitHub 仓库的 Actions 标签页，选择 "Deploy to GitHub Pages" workflow
   - 点击 "Run workflow" 按钮

### 其他部署选项

#### Vercel（推荐，更简单）

1. 访问 [Vercel](https://vercel.com)
2. 导入 GitHub 仓库
3. 自动检测 Vite 配置，点击部署
4. 完成！会获得一个 `*.vercel.app` 域名

#### Netlify

1. 访问 [Netlify](https://www.netlify.com)
2. 导入 GitHub 仓库
3. Build command: `npm run build`
4. Publish directory: `dist`
5. 部署完成

## 📋 使用说明

1. **允许摄像头权限**：应用需要访问摄像头进行手势识别
2. **握拳**：将手掌握成拳头，粒子会聚合成圣诞树形状
3. **张开**：张开手掌，粒子会散开成星尘
4. **旋转控制**：握拳时移动手部，可以旋转圣诞树
5. **切换主题**：伸出 1 根手指（食指）
6. **飘雪效果**：伸出 2 根手指（✌️）
7. **烟花效果**：伸出 3 根手指（🤟）

## 🛠️ 技术栈

- **Three.js** - 3D 渲染引擎
- **React** - UI 框架
- **TypeScript** - 类型安全
- **MediaPipe Hands** - 手势识别
- **GSAP** - 动画库
- **Vite** - 构建工具

## 📦 项目结构

```
gesture-christmas-tree-2/
├── components/
│   └── GestureTree.tsx    # 主组件（Three.js + MediaPipe）
├── App.tsx                 # React 应用入口
├── index.tsx               # 应用初始化
├── types.ts                # TypeScript 类型定义
├── vite.config.ts          # Vite 配置
└── package.json            # 项目依赖
```

## 🎨 视觉效果

- **粒子着色器**：自定义 GLSL 着色器实现金色发光和闪烁效果
- **后处理**：EffectComposer + UnrealBloomPass 实现电影级光晕
- **物理模拟**：基于 LERP 的重力场和爆炸力
- **多层烟花**：3 层爆炸效果，450+ 粒子，渐变色彩

## 📝 许可证

MIT License

## 🙏 致谢

- Three.js 社区
- MediaPipe 团队
- GSAP 团队
