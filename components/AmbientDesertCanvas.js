'use client'

import { useEffect, useRef } from 'react'

export default function AmbientDesertCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let width = canvas.width = window.innerWidth
    let height = canvas.height = window.innerHeight

    let mouseX = width / 2
    let mouseY = height / 2
    let targetMouseX = mouseX
    let targetMouseY = mouseY

    const handleMouseMove = (e) => {
      targetMouseX = e.clientX
      targetMouseY = e.clientY
    }

    window.addEventListener('mousemove', handleMouseMove)

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    // Gentle sunbeam dust particles (slow ambient motes)
    class SunbeamMote {
      constructor() {
        this.reset(true)
      }

      reset(init = false) {
        this.x = Math.random() * width
        this.y = init ? Math.random() * height : height + 10
        this.radius = Math.random() * 2 + 0.5
        this.speedY = -(Math.random() * 0.15 + 0.05) // extremely slow upward drift
        this.speedX = Math.random() * 0.1 - 0.05
        this.opacity = Math.random() * 0.3 + 0.1
        this.pulseSpeed = Math.random() * 0.01 + 0.005
        this.pulse = Math.random() * Math.PI
      }

      update() {
        this.y += this.speedY
        this.x += this.speedX + Math.sin(this.y * 0.002) * 0.1
        this.pulse += this.pulseSpeed

        if (this.y < -10 || this.x < -10 || this.x > width + 10) {
          this.reset(false)
        }
      }

      draw() {
        const currentOpacity = this.opacity * (0.6 + 0.4 * Math.sin(this.pulse))
        ctx.save()
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(216, 195, 165, ${currentOpacity})`
        ctx.shadowColor = 'rgba(199, 169, 107, 0.4)'
        ctx.shadowBlur = 8
        ctx.fill()
        ctx.restore()
      }
    }

    const motes = Array.from({ length: 45 }, () => new SunbeamMote())
    let time = 0

    const render = () => {
      time += 0.005

      // Smooth mouse interpolation
      mouseX += (targetMouseX - mouseX) * 0.03
      mouseY += (targetMouseY - mouseY) * 0.03

      ctx.clearRect(0, 0, width, height)

      // 1. Volumetric Light Beam 1 (Top Right Golden Sunrise Rays)
      const rayGrad1 = ctx.createLinearGradient(
        width * 0.7 + Math.sin(time) * 40, 0,
        width * 0.2 + (mouseX - width / 2) * 0.1, height
      )
      rayGrad1.addColorStop(0, 'rgba(245, 235, 215, 0.35)')
      rayGrad1.addColorStop(0.4, 'rgba(245, 241, 230, 0.12)')
      rayGrad1.addColorStop(1, 'rgba(252, 251, 248, 0)')

      ctx.fillStyle = rayGrad1
      ctx.beginPath()
      ctx.moveTo(width * 0.5, 0)
      ctx.lineTo(width * 0.9, 0)
      ctx.lineTo(width * 0.5, height)
      ctx.lineTo(width * 0.1, height)
      ctx.closePath()
      ctx.fill()

      // 2. Soft Organic Desert Dune Waves (Slow undulating ambient curves at bottom)
      ctx.save()
      ctx.fillStyle = 'rgba(245, 241, 230, 0.4)'
      ctx.beginPath()
      ctx.moveTo(0, height)
      for (let x = 0; x <= width; x += 30) {
        const y = height - 120 + Math.sin(x * 0.003 + time * 0.8) * 25 + Math.cos(x * 0.002 - time) * 15
        ctx.lineTo(x, y)
      }
      ctx.lineTo(width, height)
      ctx.closePath()
      ctx.fill()
      ctx.restore()

      // 3. Ambient Mouse Light Glow
      const mouseGrad = ctx.createRadialGradient(
        mouseX, mouseY, 10,
        mouseX, mouseY, 350
      )
      mouseGrad.addColorStop(0, 'rgba(216, 195, 165, 0.12)')
      mouseGrad.addColorStop(0.5, 'rgba(245, 241, 230, 0.04)')
      mouseGrad.addColorStop(1, 'rgba(252, 251, 248, 0)')
      ctx.fillStyle = mouseGrad
      ctx.fillRect(0, 0, width, height)

      // 4. Render gentle ambient motes
      motes.forEach(m => {
        m.update()
        m.draw()
      })

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
    />
  )
}
