'use client'

import { useEffect, useRef } from 'react'

export default function GrainParticles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let width = canvas.width = window.innerWidth
    let height = canvas.height = window.innerHeight

    // Particle class
    class GrainParticle {
      constructor() {
        this.reset(true)
      }

      reset(init = false) {
        this.x = Math.random() * width
        this.y = init ? Math.random() * height : height + 20
        this.size = Math.random() * 4 + 2 // size of grain
        this.aspectRatio = 1.6 + Math.random() * 0.4 // elongated shape of Bajra
        this.speedY = -(Math.random() * 0.4 + 0.1) // slow float up
        this.speedX = (Math.random() * 0.2 - 0.1) // side drift
        this.depth = Math.random() // 0 to 1 depth
        this.opacity = this.depth * 0.4 + 0.15
        this.color = Math.random() > 0.35 ? '#C7A96B' : '#D8C3A5' // Muted gold & desert beige
        
        // 3D rotation variables
        this.rotX = Math.random() * Math.PI
        this.rotY = Math.random() * Math.PI
        this.rotZ = Math.random() * Math.PI
        this.rotSpeedX = (Math.random() * 0.01 - 0.005)
        this.rotSpeedY = (Math.random() * 0.01 - 0.005)
        this.rotSpeedZ = (Math.random() * 0.01 - 0.005)
      }

      update(mouseX, mouseY) {
        this.y += this.speedY
        this.x += this.speedX + Math.sin(this.y * 0.003 + this.depth * 10) * 0.15 // wind drift

        // 3D rotations
        this.rotX += this.rotSpeedX
        this.rotY += this.rotSpeedY
        this.rotZ += this.rotSpeedZ

        // Mouse interaction: push away slightly
        const dx = this.x - mouseX
        const dy = this.y - mouseY
        const dist = Math.sqrt(dx * dx + dy * dy)
        const forceRadius = 180
        if (dist < forceRadius) {
          const force = (forceRadius - dist) / forceRadius
          const angle = Math.atan2(dy, dx)
          // Scale force by depth (closer particles push more)
          const actualForce = force * 1.8 * (this.depth + 0.2)
          this.x += Math.cos(angle) * actualForce
          this.y += Math.sin(angle) * actualForce
        }

        // Out of bounds reset
        if (this.y < -20 || this.x < -20 || this.x > width + 20) {
          this.reset(false)
        }
      }

      draw() {
        ctx.save()
        ctx.translate(this.x, this.y)
        
        // Apply rotation
        ctx.rotate(this.rotZ)
        
        // Depth-of-field simulation via canvas opacity/size adjustment
        ctx.globalAlpha = this.opacity
        ctx.fillStyle = this.color
        
        // Draw elongated Bajra grain shape (ellipse with tapered ends)
        ctx.beginPath()
        const rX = this.size * Math.cos(this.rotY)
        const rY = (this.size * this.aspectRatio) * Math.cos(this.rotX)
        
        // Prevent negative drawing dimensions
        if (Math.abs(rX) > 0.1 && Math.abs(rY) > 0.1) {
          ctx.ellipse(0, 0, Math.abs(rX), Math.abs(rY), 0, 0, Math.PI * 2)
        } else {
          ctx.arc(0, 0, Math.max(1, this.size / 2), 0, Math.PI * 2)
        }
        
        ctx.fill()
        
        // Subtle highlight
        ctx.fillStyle = '#FCFBF8'
        ctx.globalAlpha = this.opacity * 0.3
        ctx.beginPath()
        if (Math.abs(rX) > 0.5 && Math.abs(rY) > 0.5) {
          ctx.ellipse(-rX/4, -rY/4, Math.abs(rX/3), Math.abs(rY/3), 0, 0, Math.PI * 2)
          ctx.fill()
        }
        
        ctx.restore()
      }
    }

    // Initialize particles
    const particleCount = Math.min(75, Math.floor((width * height) / 15000))
    const particles = Array.from({ length: particleCount }, () => new GrainParticle())

    // Mouse coordinates
    let mouseX = -1000
    let mouseY = -1000

    const handleMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const handleMouseLeave = () => {
      mouseX = -1000
      mouseY = -1000
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    // Resize listener
    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height)
      
      // Draw background volumetric light gradient
      const gradient = ctx.createRadialGradient(
        width * 0.75, height * 0.25, 100,
        width * 0.6, height * 0.35, width * 0.7
      )
      gradient.addColorStop(0, 'rgba(245, 241, 230, 0.4)') // Warm Sand
      gradient.addColorStop(0.5, 'rgba(252, 251, 248, 0.15)') // Off White
      gradient.addColorStop(1, 'rgba(252, 251, 248, 0)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)

      // Update and draw particles
      particles.forEach(p => {
        p.update(mouseX, mouseY)
        p.draw()
      })

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-[5]"
    />
  )
}
