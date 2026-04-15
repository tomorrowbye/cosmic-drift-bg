# Cosmic Drift

> 极简 Canvas 背景动画 —— 伪流场粒子沿正弦向量场缓慢漂流，
> 带自然拖尾、冷白/淡紫/浅青冷色调、静态星点铺底，整体克制不抢戏。
>
> Minimal canvas background for React / Next.js. Particles drift through a
> pseudo flow field, leaving low-alpha silky trails against a starfield
> backdrop. Designed to add atmosphere without stealing attention.

这是一个 [Claude Code Skill](https://docs.claude.com/en/docs/claude-code/skills)，
同时 `assets/CosmicDrift.tsx` 可以作为独立 React 组件直接复制使用。

## 视觉特征

- **伪流场粒子**：sin/cos 叠加构成的连续向量场驱动粒子漂移，路径不规则
  但整体同向协调，呈"气流"感
- **自然拖尾**：每帧用半透明黑色轻覆盖画布形成 motion trail，性能友好
- **冷色调**：冷白 / 淡紫 / 浅青之间随机采样，饱和度仅 40%、透明度 4%–13%
- **静态星点**：背景铺一层极淡星点，密度按屏幕面积自适应
- **粒子生命周期**：淡入淡出 + 出界自动重生
- **零鼠标交互**：纯环境动画，不打扰阅读 / 浏览
- **零依赖**：纯 React + Canvas 2D

## 快速使用（独立组件）

1. 复制 [`assets/CosmicDrift.tsx`](./assets/CosmicDrift.tsx) 到你的项目
2. 在 Hero / Landing 页面挂载：

```tsx
import CosmicDrift from "@/components/CosmicDrift"

export default function Page() {
  return (
    <main className="relative isolate overflow-hidden bg-[#0a0a0a]">
      <CosmicDrift />
      <div className="relative z-10">{/* 你的内容 */}</div>
    </main>
  )
}
```

**必要的 CSS 约束（组件已内置）：**

- canvas 是 `position: fixed; inset: 0; z-index: 0; pointer-events: none`
- 父容器需要暗色背景（推荐 `#0a0a0a`）
- 内容必须 `position: relative; z-index: 10` 浮在上层

## 参数

| Prop | Default | 说明 |
| --- | --- | --- |
| `particleCount` | `46` | 粒子数量。稀疏 30，密集 80 |
| `trailFade` | `0.045` | 每帧覆盖层透明度。大→短拖尾，小→长残影 |
| `speed` | `0.28` | 单帧位移像素。慢到几乎察觉不到即可 |

## 场景预设

- **个人博客首页** → 默认即可
- **作品集 Hero** → `particleCount={64}`、`speed={0.35}` 更有存在感
- **SaaS Landing** → `particleCount={30}`、`trailFade={0.08}` 更克制

## 作为 Claude Code Skill 安装

```bash
git clone https://github.com/tomorrowbye/cosmic-drift-bg.git \
  ~/.claude/skills/cosmic-drift-bg
```

之后在 Claude Code 任意会话里说"加 cosmic drift 背景"或"加一个宇宙感背景"
即可自动触发集成流程。

## 不要用在阅读页

文字密集的文章详情 / 博客正文页面不建议挂载，会干扰阅读专注度。

## License

MIT © tomorrowbye
