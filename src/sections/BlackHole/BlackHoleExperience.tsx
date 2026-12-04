import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import vertexShader from './shaders/black-hole.vert.glsl?raw'
import fragmentShader from './shaders/black-hole.frag.glsl?raw'
import './BlackHoleExperience.css'

type Props = { onClose: () => void; motionEnabled: boolean; language: 'en' | 'vi' }

function BlackHoleExperience({ onClose, motionEnabled, language }: Props) {
  const canvasHost = useRef<HTMLDivElement>(null)
  const fallback = useRef<HTMLParagraphElement>(null)
  const vi = language === 'vi'

  useEffect(() => {
    const host = canvasHost.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: false })
    } catch {
      if (fallback.current) fallback.current.hidden = false
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uResolution: { value: new THREE.Vector2(1, 1) },
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
      },
      vertexShader,
      fragmentShader,
    })
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
    scene.add(plane)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.0 : 1.35))
    renderer.debug.checkShaderErrors = true
    renderer.debug.onShaderError = (gl, program) => {
      const message = gl.getProgramInfoLog(program) || 'Unknown GLSL compilation error'
      console.error('[BlackHole] Shader compilation failed:', message)
      if (fallback.current) fallback.current.hidden = false
    }
    renderer.setClearColor(0x02060b, 1)
    host.appendChild(renderer.domElement)

    const pointer = new THREE.Vector2()
    const targetPointer = new THREE.Vector2()
    const velocity = new THREE.Vector2()
    const lastPointer = new THREE.Vector2()
    let dragging = false
    let previousFrame = 0

    const onPointerDown = (event: PointerEvent) => {
      dragging = true
      velocity.set(0, 0)
      lastPointer.set(event.clientX, event.clientY)
      host.setPointerCapture?.(event.pointerId)
    }
    const onPointerUp = () => { dragging = false }
    const onPointerMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect()
      if (dragging) {
        const dx = (event.clientX - lastPointer.x) / Math.max(1, bounds.width) * 1.8
        const dy = -(event.clientY - lastPointer.y) / Math.max(1, bounds.height) * 1.2
        targetPointer.x = THREE.MathUtils.clamp(targetPointer.x + dx, -1, 1)
        targetPointer.y = THREE.MathUtils.clamp(targetPointer.y + dy, -1, 1)
        velocity.set(dx * 0.42, dy * 0.42)
        lastPointer.set(event.clientX, event.clientY)
      } else {
        targetPointer.set(
          THREE.MathUtils.clamp(((event.clientX - bounds.left) / bounds.width - 0.5) * 2, -1, 1),
          THREE.MathUtils.clamp(((event.clientY - bounds.top) / bounds.height - 0.5) * 2, -1, 1),
        )
      }
    }

    const onContextLost = (event: Event) => {
      event.preventDefault()
      if (fallback.current) fallback.current.hidden = false
    }
    const onContextRestored = () => {
      if (fallback.current) fallback.current.hidden = true
      resize()
    }
    renderer.domElement.addEventListener('webglcontextlost', onContextLost)
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored)

    host.addEventListener('pointerdown', onPointerDown)
    host.addEventListener('pointerup', onPointerUp)
    host.addEventListener('pointercancel', onPointerUp)
    host.addEventListener('lostpointercapture', onPointerUp)
    host.addEventListener('pointermove', onPointerMove)

    const resize = () => {
      const width = Math.max(1, host.clientWidth)
      const height = Math.max(1, host.clientHeight)
      renderer.setSize(width, height, false)
      material.uniforms.uResolution.value.set(width * renderer.getPixelRatio(), height * renderer.getPixelRatio())
      renderer.render(scene, camera)
    }
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
    resizeObserver?.observe(host)
    if (!resizeObserver) window.addEventListener('resize', resize)
    resize()

    const animate = motionEnabled && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animationId = 0
    let startTime = 0
    const render = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const delta = previousFrame ? Math.min((timestamp - previousFrame) / 1000, 0.05) : 1 / 60
      previousFrame = timestamp
      material.uniforms.uTime.value = (timestamp - startTime) * 0.001
      if (!dragging) {
        targetPointer.add(velocity.clone().multiplyScalar(Math.min(delta * 60, 2)))
        targetPointer.clamp(new THREE.Vector2(-1, -1), new THREE.Vector2(1, 1))
        velocity.multiplyScalar(Math.pow(0.035, delta))
      }
      pointer.lerp(targetPointer, 1 - Math.exp(-delta * 4.2))
      material.uniforms.uPointer.value.copy(pointer)
      renderer.render(scene, camera)
      if (animate && !document.hidden) animationId = requestAnimationFrame(render)
    }

    const onVisibilityChange = () => {
      if (document.hidden) cancelAnimationFrame(animationId)
      else if (animate) {
        previousFrame = 0
        animationId = requestAnimationFrame(render)
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    if (animate) animationId = requestAnimationFrame(render)
    else renderer.render(scene, camera)

    return () => {
      cancelAnimationFrame(animationId)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      resizeObserver?.disconnect()
      if (!resizeObserver) window.removeEventListener('resize', resize)
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost)
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored)
      host.removeEventListener('pointerdown', onPointerDown)
      host.removeEventListener('pointerup', onPointerUp)
      host.removeEventListener('pointercancel', onPointerUp)
      host.removeEventListener('lostpointercapture', onPointerUp)
      host.removeEventListener('pointermove', onPointerMove)
      plane.geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [motionEnabled])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return (
    <div className="black-hole-overlay" role="dialog" aria-modal="true" aria-labelledby="black-hole-title" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <div className="black-hole-panel">
        <div className="black-hole-topline">
          <span>PORTFOLIO / EXPERIMENT 001</span>
          <button type="button" onClick={onClose} aria-label={vi ? 'Đóng trải nghiệm' : 'Close experience'}>
            × <span>{vi ? 'ĐÓNG' : 'CLOSE'}</span>
          </button>
        </div>
        <div className="black-hole-canvas" ref={canvasHost}>
          <p ref={fallback} className="black-hole-fallback" hidden>
            {vi
              ? 'Trình duyệt không hỗ trợ WebGL. Hãy bật tăng tốc phần cứng để xem trải nghiệm 3D.'
              : 'WebGL is unavailable. Enable browser hardware acceleration to view this 3D experience.'}
          </p>
          <div className="black-hole-caption">
            <p className="eyebrow">EVENT HORIZON / GRAVITATIONAL LENSING</p>
            <h2 id="black-hole-title">{vi ? 'Vượt qua chân trời sự kiện.' : 'Beyond the event horizon.'}</h2>
            <p>
              {vi
                ? 'Mô phỏng shader thời gian thực với thấu kính hấp dẫn, photon ring và đĩa bồi tụ nhiều loạn. Kéo chuột để thay đổi góc nhìn.'
                : 'A real-time shader study of gravitational lensing, the photon ring, and a turbulent accretion disk. Drag to shift your perspective.'}
            </p>
            <span>{motionEnabled ? 'GLSL SHADER · TIME FLOWING' : 'MOTION OFF · STATIC SHADER'}</span>
          </div>
          <div className="black-hole-hint">{vi ? 'KÉO ĐỂ QUAN SÁT' : 'DRAG TO EXPLORE'} <span>↗</span></div>
        </div>
        <div className="black-hole-footer">
          <span>THREE.JS / CUSTOM GLSL</span>
          <span>
            {vi
              ? 'MÔ PHỎNG HÌNH ẢNH · KHÔNG PHẢI MÔ HÌNH VẬT LÝ CHÍNH XÁC'
              : 'VISUAL SIMULATION · NOT A PHYSICS-GRADE MODEL'}
          </span>
        </div>
      </div>
    </div>
  )
}

export default BlackHoleExperience
