---
name: cosmic-drift-bg
description: |
  为 React / Next.js 项目添加"宇宙漂流"风格的极简 canvas 背景动画 ——
  伪流场粒子沿正弦向量场缓慢漂流，带自然拖尾、冷白/淡紫/浅青冷色调、
  静态星点铺底，整体克制不抢戏。

  触发条件：用户说"加一个宇宙感背景"、"粒子背景"、"飘逸的线条动画"、
  "cosmic drift"、"flow field 背景"、"宇宙中飘荡的感觉"、
  "星空粒子"、"silky 丝带流线背景" 等类似诉求。
---

# Cosmic Drift Background

基于 HTML Canvas 的极简 "宇宙漂流" 背景动画组件。适合个人站、作品集、
Landing 页等需要氛围感但不抢戏的场景。零依赖，纯 React + Canvas 2D。

## 视觉特征

- **伪流场粒子**：粒子沿 sin/cos 叠加的连续向量场缓慢漂移，路径不规则
  但整体同向协调，呈"气流"感。
- **自然拖尾**：每帧用半透明黑色轻覆盖画布形成 motion trail，不手动维护
  历史点、性能友好。
- **冷色调**：默认冷白 / 淡紫 / 浅青之间随机采样，饱和度仅 40%、
  透明度 4%–13%，远观如星际尘埃。
- **静态星点**：背景铺一层极淡星点，密度按屏幕面积自适应。
- **粒子生命周期**：淡入淡出 + 出界自动重生，避免画面越堆越亮。
- **零鼠标交互**：纯环境动画，不打扰阅读/浏览。

## 默认参数

| 参数 | 默认 | 含义 |
|---|---|---|
| `particleCount` | 46 | 粒子数量。稀疏感调小（30），密集感调大（80）。 |
| `trailFade` | 0.045 | 每帧覆盖层透明度。大→拖尾短、小→拖尾长残影重。 |
| `speed` | 0.28 | 单帧位移像素。慢到几乎察觉不到即可。 |

## 工作流程

### Phase 1 — 识别项目类型

检查当前项目技术栈：

```bash
ls package.json 2>/dev/null && cat package.json | grep -E '"(next|react|vite)"' | head -5
```

- **Next.js / React 项目** → 直接落 TSX/JSX 组件（见 Phase 2）
- **Vue / Svelte / 其他框架** → 告知用户当前 skill 只提供 React 版本，
  询问是否需要改写为对应框架
- **纯静态 HTML** → 提供内联 `<canvas>` + `<script>` 版本（见 Phase 3）

### Phase 2 — React/Next.js 集成

1. 读取 `assets/CosmicDrift.tsx`，写入用户选择的目录（默认
   `src/components/CosmicDrift/CosmicDrift.tsx` 或匹配项目既有的组件目录
   约定）。
2. 在目标页面（通常是首页 / Landing / Hero 区）import 并挂载：

   ```tsx
   import CosmicDrift from "@/components/CosmicDrift/CosmicDrift"

   export default function Page() {
     return (
       <main className="relative isolate overflow-hidden bg-[#0a0a0a]">
         <CosmicDrift />
         <div className="relative z-10">{/* 你的内容 */}</div>
       </main>
     )
   }
   ```

3. 关键 CSS 要求（组件已内置）：
   - `position: fixed; inset: 0; z-index: 0;`
   - `pointer-events: none;`
   - 容器需要暗色背景（`#0a0a0a` 或类似），canvas 底色会匹配
   - 内容需要 `position: relative; z-index: 10;` 浮在上层

4. **不要在文字密集的阅读页面（如文章详情）挂载**，会干扰专注度。

### Phase 3 — 纯静态 HTML 集成（可选）

如果项目非 React 系，把组件内的 useEffect 逻辑改成 IIFE：读
`assets/CosmicDrift.tsx` 的 `useEffect` 主体部分，替换 `canvas` 引用为
`document.querySelector`，包成一个 `(function(){...})()` 注入 HTML。

### Phase 4 — 调参建议

根据场景引导用户微调：

- **个人博客首页** → 默认参数即可
- **作品集 Hero** → `particleCount={64}`、`speed={0.35}` 让更有存在感
- **SaaS Landing** → `particleCount={30}`、`trailFade={0.08}` 更克制
- **暗色模式切换** → 如果项目支持亮色主题，在亮色下应
  `{ theme !== 'dark' && <CosmicDrift /> }` 条件渲染，或另写一套
  `fillStyle: 'rgba(250,250,250,0.06)'` 的亮色变体

### Phase 5 — 性能校验

- 在低端设备（< 2019 MacBook Air / 低端安卓）确认帧率稳定 60fps
- 若卡顿：优先降低 `particleCount` → 再提高 `trailFade`
- 组件内已做 `devicePixelRatio` clamp 到 2，避免 4K 屏 GPU 过载
- 组件内已用 `ctx.fillRect` 做拖尾而非 `clearRect + 重绘`，比每帧全量
  重绘快 3-5 倍

## 扩展点（用户如提出）

- **色调换成暖色** → 修改 `reset(p)` 里 `p.hue` 分支，
  如 `20 + Math.random() * 40`（琥珀）
- **更明显的星空** → 调高 stars 的 `a`（透明度）上限至 0.5，
  或增加 `r` 为 1.5 的大星比例
- **鼠标引力** → 在 particles 更新时加
  `dx = mouseX - p.x; p.x += dx * 0.002`
- **更多风格变体** → `silk`（线条更长更少）、`flock`（粒子聚集）、
  `rain`（方向统一向下），可作为 preset

## 资源文件

- `assets/CosmicDrift.tsx` — React 组件源码（复制即用）

## 使用示例

用户："给我的 Next.js 博客首页加一个宇宙粒子背景"

→ 执行 Phase 1 → Phase 2 → 提示用户调参，完成。
