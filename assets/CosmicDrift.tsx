"use client"

import { useEffect, useRef } from "react"

/**
 * Cosmic Drift ——
 * 基于伪流场的柔性粒子动画。粒子随向量场缓慢漂流，
 * 拖出极低透明度的长尾，像宇宙中飘荡的尘埃与气流。
 *
 * 设计原则：极度克制
 * - 画布每帧用半透明黑色轻覆盖，形成自然 motion trail
 * - 粒子数量不多、速度极慢、线条极细
 * - 零鼠标交互，纯环境动画，不抢戏
 *
 * 用法：
 *   <main className="relative isolate overflow-hidden bg-[#0a0a0a]">
 *     <CosmicDrift />
 *     <div className="relative z-10">...content...</div>
 *   </main>
 */
export default function CosmicDrift({
  particleCount = 46,
  trailFade = 0.045,
  speed = 0.28,
}: {
  particleCount?: number
  trailFade?: number
  speed?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: false })
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2))
    let t = 0

    type P = {
      x: number
      y: number
      px: number
      py: number
      hue: number
      alpha: number
      life: number
      maxLife: number
    }
    let particles: P[] = []
    let stars: { x: number; y: number; r: number; a: number }[] = []

    const reset = (p: P) => {
      p.x = Math.random() * width
      p.y = Math.random() * height
      p.px = p.x
      p.py = p.y
      // 色调：以冷白为基，偶尔偏淡紫/浅青，整体饱和度极低
      const roll = Math.random()
      p.hue =
        roll < 0.55
          ? 220 + Math.random() * 30 // 冷白蓝
          : roll < 0.85
            ? 260 + Math.random() * 20 // 淡紫
            : 190 + Math.random() * 20 // 浅青
      p.alpha = 0.045 + Math.random() * 0.09
      p.maxLife = 260 + Math.random() * 380
      p.life = Math.random() * p.maxLife
    }

    const seed = () => {
      particles = Array.from({ length: particleCount }, () => {
        const p: P = {
          x: 0,
          y: 0,
          px: 0,
          py: 0,
          hue: 220,
          alpha: 0.08,
          life: 0,
          maxLife: 400,
        }
        reset(p)
        return p
      })
      const starCount = Math.round((width * height) / 22000)
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() < 0.9 ? 0.5 : 1,
        a: 0.08 + Math.random() * 0.22,
      }))
    }

    const resize = () => {
      dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2))
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = "#0a0a0a"
      ctx.fillRect(0, 0, width, height)
      seed()
    }

    // 伪流场：两个正弦波叠加，随时间缓慢演化，形成连续平滑的"气流"
    const field = (x: number, y: number, time: number) => {
      const sx = x * 0.0022
      const sy = y * 0.0022
      const a =
        Math.sin(sx * 1.3 + time * 0.00032) +
        Math.cos(sy * 1.1 - time * 0.00027) +
        Math.sin((sx + sy) * 0.8 + time * 0.00019) * 0.6
      return a * Math.PI
    }

    const draw = () => {
      ctx.fillStyle = `rgba(10,10,10,${trailFade})`
      ctx.fillRect(0, 0, width, height)

      for (const s of stars) {
        ctx.fillStyle = `rgba(220,225,240,${s.a})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.lineCap = "round"
      ctx.lineWidth = 0.9
      for (const p of particles) {
        const ang = field(p.x, p.y, t)
        p.px = p.x
        p.py = p.y
        p.x += Math.cos(ang) * speed
        p.y += Math.sin(ang) * speed

        p.life += 1
        const lifeT = p.life / p.maxLife
        const fade =
          lifeT < 0.2
            ? lifeT / 0.2
            : lifeT > 0.8
              ? Math.max(0, 1 - (lifeT - 0.8) / 0.2)
              : 1
        const a = p.alpha * fade

        ctx.strokeStyle = `hsla(${p.hue}, 40%, 88%, ${a})`
        ctx.beginPath()
        ctx.moveTo(p.px, p.py)
        ctx.lineTo(p.x, p.y)
        ctx.stroke()

        if (
          p.x < -20 ||
          p.x > width + 20 ||
          p.y < -20 ||
          p.y > height + 20 ||
          p.life >= p.maxLife
        ) {
          reset(p)
        }
      }

      t += 1
      rafRef.current = requestAnimationFrame(draw)
    }

    resize()
    rafRef.current = requestAnimationFrame(draw)

    window.addEventListener("resize", resize)
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener("resize", resize)
    }
  }, [particleCount, trailFade, speed])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    />
  )
}
