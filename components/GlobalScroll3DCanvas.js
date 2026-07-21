'use client'

import { useEffect, useRef } from 'react'

export default function GlobalScroll3DCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let width = canvas.width = window.innerWidth
    let height = canvas.height = window.innerHeight

    let scrollY = window.scrollY
    let targetScrollY = scrollY
    let scrollVelocity = 0

    let mouseX = width / 2
    let mouseY = height / 2
    let targetMouseX = mouseX
    let targetMouseY = mouseY

    const handleScroll = () => {
      const newScrollY = window.scrollY
      scrollVelocity = newScrollY - targetScrollY
      targetScrollY = newScrollY
    }

    const handleMouseMove = (e) => {
      targetMouseX = e.clientX
      targetMouseY = e.clientY
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('resize', handleResize)

    // Interactive 3D Bajra Grain Spores floating in desert thermals
    class GrainSpores3D {
      constructor(idx) {
        this.idx = idx
        this.reset(true)
      }

      reset(init = false) {
        this.x = (Math.random() - 0.5) * width * 1.4
        this.y = init ? (Math.random() - 0.5) * height * 1.8 : height / 2 + 200
        this.z = Math.random() * 600 + 100
        this.rx = Math.random() * Math.PI * 2
        this.ry = Math.random() * Math.PI * 2
        this.rz = Math.random() * Math.PI * 2
        this.rotSpeedX = (Math.random() - 0.5) * 0.02
        this.rotSpeedY = (Math.random() - 0.5) * 0.02
        this.scale = Math.random() * 18 + 10
        this.vy = -(Math.random() * 0.3 + 0.1)
        this.vx = (Math.random() - 0.5) * 0.2
        this.alpha = Math.random() * 0.25 + 0.08
      }

      update(scrollVel, mX, mY) {
        this.y += this.vy - scrollVel * 0.08
        this.x += this.vx
        this.rx += this.rotSpeedX + scrollVel * 0.002
        this.ry += this.rotSpeedY + scrollVel * 0.003

        if (this.y < -height / 2 - 100) {
          this.reset(false)
        }
      }

      draw() {
        const fov = 400
        const perspective = fov / (fov + this.z)
        const px = width / 2 + (this.x + (mouseX - width / 2) * 0.06) * perspective
        const py = height / 2 + (this.y - (scrollY * 0.1)) * perspective

        if (px < -50 || px > width + 50 || py < -50 || py > height + 50) return

        ctx.save()
        ctx.translate(px, py)
        ctx.rotate(this.rz + this.ry * 0.5)

        const radiusX = Math.max(2, Math.abs(this.scale * perspective * Math.cos(this.rx)))
        const radiusY = Math.max(2, Math.abs(this.scale * 1.4 * perspective * Math.sin(this.ry + 0.5)))

        const grad = ctx.createRadialGradient(
          -radiusX * 0.3, -radiusY * 0.3, radiusX * 0.1,
          0, 0, Math.max(radiusX, radiusY)
        )
        grad.addColorStop(0, `rgba(255, 247, 234, ${this.alpha * 1.2})`)
        grad.addColorStop(0.4, `rgba(216, 195, 165, ${this.alpha})`)
        grad.addColorStop(1, `rgba(199, 169, 107, 0)`)

        ctx.fillStyle = grad
        ctx.shadowColor = 'rgba(199, 169, 107, 0.3)'
        ctx.shadowBlur = 10

        // Render 3D Bajra Teardrop Pearl Grain Shape
        ctx.beginPath()
        ctx.moveTo(0, -radiusY * 1.1)
        ctx.bezierCurveTo(radiusX * 1.3, -radiusY * 0.5, radiusX * 1.2, radiusY * 0.9, 0, radiusY * 1.1)
        ctx.bezierCurveTo(-radiusX * 1.2, radiusY * 0.9, -radiusX * 1.3, -radiusY * 0.5, 0, -radiusY * 1.1)
        ctx.closePath()
        ctx.fill()

        ctx.restore()
      }
    }

    const grainSpores = Array.from({ length: 40 }, (_, i) => new GrainSpores3D(i))
    let time = 0

    const render = () => {
      time += 0.005

      // Damped smooth spring physics
      scrollY += (targetScrollY - scrollY) * 0.08
      mouseX += (targetMouseX - mouseX) * 0.06
      mouseY += (targetMouseY - mouseY) * 0.06
      scrollVelocity *= 0.9

      const docHeight = Math.max(1, document.body.scrollHeight - height)
      const scrollProgress = Math.min(Math.max(scrollY / docHeight, 0), 1)

      ctx.clearRect(0, 0, width, height)

      // 1. Soft Volumetric Light Beams
      const beamGrad = ctx.createLinearGradient(
        width * 0.8 + Math.sin(time) * 60, 0,
        width * 0.2 + (mouseX - width / 2) * 0.06, height
      )
      beamGrad.addColorStop(0, 'rgba(245, 235, 215, 0.24)')
      beamGrad.addColorStop(0.5, 'rgba(216, 195, 165, 0.09)')
      beamGrad.addColorStop(1, 'rgba(252, 251, 248, 0)')

      ctx.fillStyle = beamGrad
      ctx.beginPath()
      ctx.moveTo(width * 0.35, 0)
      ctx.lineTo(width, 0)
      ctx.lineTo(width * 0.75, height)
      ctx.lineTo(0, height)
      ctx.closePath()
      ctx.fill()

      // 2. Overlapping Desert Dune Waves
      const drawDuneWave = (offsetY, amplitude, frequency, speedMult, opacity, colorHex) => {
        ctx.save()
        ctx.fillStyle = colorHex
        ctx.globalAlpha = opacity
        ctx.beginPath()
        ctx.moveTo(0, height)

        for (let x = 0; x <= width; x += 20) {
          const scrollShift = scrollProgress * 220 * speedMult
          const waveY = height - offsetY + Math.sin(x * frequency + time * speedMult + scrollShift) * amplitude + Math.cos(x * 0.001 - time * 0.5) * (amplitude * 0.5)
          ctx.lineTo(x, waveY)
        }

        ctx.lineTo(width, height)
        ctx.closePath()
        ctx.fill()
        ctx.restore()
      }

      drawDuneWave(150, 32, 0.002, 0.6, 0.04, '#D8C3A5')
      drawDuneWave(95, 22, 0.003, 0.9, 0.06, '#C7A96B')
      drawDuneWave(50, 16, 0.004, 1.2, 0.05, '#F5F1EA')

      // 3. Interactive Mouse Light Glow
      const mouseHalo = ctx.createRadialGradient(
        mouseX, mouseY, 20,
        mouseX, mouseY, 450
      )
      mouseHalo.addColorStop(0, 'rgba(199, 169, 107, 0.15)')
      mouseHalo.addColorStop(0.5, 'rgba(245, 241, 230, 0.06)')
      mouseHalo.addColorStop(1, 'rgba(252, 251, 248, 0)')

      ctx.fillStyle = mouseHalo
      ctx.fillRect(0, 0, width, height)

      // 4. Update & Render 3D Grain Spores
      grainSpores.forEach(s => {
        s.update(scrollVelocity, mouseX, mouseY)
        s.draw()
      })

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[1]"
    />
  )
}
