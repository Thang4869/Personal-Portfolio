import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import vertexShader from './shaders/black-hole.vert.glsl?raw'
import fragmentShader from './shaders/black-hole.frag.glsl?raw'
import './BlackHoleExperience.css'

type Props = { onClose: () => void; motionEnabled: boolean; language: 'en' | 'vi' }

function BlackHoleExperience({ onClose, motionEnabled, language }: Props) {
  const canvasHost = useRef<HTMLDivElement>(null)
  const fallback = useRef<HTMLParagraphElement>(null)
  const viewRequest = useRef<{ yaw: number; pitch: number } | null>(null)
  const vi = language === 'vi'

  useEffect(() => {
    const host = canvasHost.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: false })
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
        uCameraPosition: { value: new THREE.Vector3(0, 0, 6.2) },
        uCameraRight: { value: new THREE.Vector3(1, 0, 0) },
        uCameraUp: { value: new THREE.Vector3(0, 1, 0) },
        uCameraForward: { value: new THREE.Vector3(0, 0, -1) },
        uTanHalfFov: { value: Math.tan(THREE.MathUtils.degToRad(43) * 0.5) },
      },
      vertexShader,
      fragmentShader,
      depthWrite: false,
      depthTest: false,
    })
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
    scene.add(plane)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1 : 1.25))
    renderer.debug.checkShaderErrors = true
    renderer.debug.onShaderError = (gl, program) => {
      const message = gl.getProgramInfoLog(program) || 'Unknown GLSL compilation error'
      console.error('[BlackHole] Shader compilation failed:', message)
      if (fallback.current) fallback.current.hidden = false
    }
    renderer.setClearColor(0x02030a, 1)
    host.appendChild(renderer.domElement)

    const orbit = { yaw: 0.28, pitch: 0.2, radius: 6.2 }
    const target = { ...orbit }
    const lastPointer = new THREE.Vector2()
    const cameraPosition = new THREE.Vector3()
    const forward = new THREE.Vector3()
    const right = new THREE.Vector3()
    const up = new THREE.Vector3()
    const worldUp = new THREE.Vector3(0, 1, 0)
    const alternateUp = new THREE.Vector3(0, 0, 1)
    const damping = 0.12
    let dragging = false
    let activePointer = -1
    let previousFrame = 0
    let elapsed = 0
    let animationId = 0
    let needsRender = true

    const updateCamera = () => {
      const cosPitch = Math.cos(orbit.pitch)
      cameraPosition.set(
        orbit.radius * cosPitch * Math.sin(orbit.yaw),
        orbit.radius * Math.sin(orbit.pitch),
        orbit.radius * cosPitch * Math.cos(orbit.yaw),
      )
      forward.copy(cameraPosition).negate().normalize()
      const referenceUp = Math.abs(forward.dot(worldUp)) > 0.985 ? alternateUp : worldUp
      right.crossVectors(forward, referenceUp).normalize()
      up.crossVectors(right, forward).normalize()
      material.uniforms.uCameraPosition.value.copy(cameraPosition)
      material.uniforms.uCameraRight.value.copy(right)
      material.uniforms.uCameraUp.value.copy(up)
      material.uniforms.uCameraForward.value.copy(forward)
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return
      dragging = true
      activePointer = event.pointerId
      lastPointer.set(event.clientX, event.clientY)
      host.classList.add('is-orbiting')
      host.setPointerCapture(event.pointerId)
      event.preventDefault()
    }
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== activePointer) return
      const bounds = host.getBoundingClientRect()
      const dx = (event.clientX - lastPointer.x) / Math.max(bounds.width, 1)
      const dy = (event.clientY - lastPointer.y) / Math.max(bounds.height, 1)
      target.yaw -= dx * Math.PI * 2.1
      target.pitch = THREE.MathUtils.clamp(target.pitch + dy * Math.PI * 1.7, -Math.PI * 0.499, Math.PI * 0.499)
      lastPointer.set(event.clientX, event.clientY)
      needsRender = true
      event.preventDefault()
    }
    const endDrag = (event?: PointerEvent) => {
      if (event && event.pointerId !== activePointer) return
      dragging = false
      activePointer = -1
      host.classList.remove('is-orbiting')
    }
    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? host.clientHeight : 1
      const wheelDelta = THREE.MathUtils.clamp(event.deltaY * unit, -900, 900)
      const zoomFactor = Math.exp(wheelDelta * 0.00115)
      target.radius = THREE.MathUtils.clamp(target.radius * zoomFactor, 4.0, 11.5)
      needsRender = true
    }
    const onContextMenu = (event: Event) => event.preventDefault()

    host.addEventListener('pointerdown', onPointerDown)
    host.addEventListener('pointermove', onPointerMove)
    host.addEventListener('pointerup', endDrag)
    host.addEventListener('pointercancel', endDrag)
    host.addEventListener('lostpointercapture', endDrag)
    host.addEventListener('wheel', onWheel, { passive: false })
    host.addEventListener('contextmenu', onContextMenu)

    const resize = () => {
      const width = Math.max(1, host.clientWidth)
      const height = Math.max(1, host.clientHeight)
      renderer.setSize(width, height, false)
      material.uniforms.uResolution.value.set(width * renderer.getPixelRatio(), height * renderer.getPixelRatio())
      needsRender = true
    }
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
    resizeObserver?.observe(host)
    if (!resizeObserver) window.addEventListener('resize', resize)
    resize()
    updateCamera()

    const render = (timestamp: number) => {
      const delta = previousFrame ? Math.min((timestamp - previousFrame) / 1000, 0.05) : 1 / 60
      previousFrame = timestamp
      const requestedView = viewRequest.current
      if (requestedView) {
        target.yaw = requestedView.yaw
        target.pitch = requestedView.pitch
        viewRequest.current = null
      }
      const ease = 1 - Math.pow(1 - damping, delta * 60)
      orbit.yaw += (target.yaw - orbit.yaw) * ease
      orbit.pitch += (target.pitch - orbit.pitch) * ease
      orbit.radius += (target.radius - orbit.radius) * ease
      const cameraChanged = Math.abs(target.yaw - orbit.yaw) + Math.abs(target.pitch - orbit.pitch) + Math.abs(target.radius - orbit.radius) > 0.0001
      if (cameraChanged) updateCamera()
      if (motionEnabled && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) elapsed += delta
      material.uniforms.uTime.value = elapsed
      if (needsRender || cameraChanged || (motionEnabled && !document.hidden)) {
        renderer.render(scene, camera)
        needsRender = false
      }
      if (!document.hidden) animationId = requestAnimationFrame(render)
    }
    const onVisibilityChange = () => {
      cancelAnimationFrame(animationId)
      previousFrame = 0
      if (!document.hidden) animationId = requestAnimationFrame(render)
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    animationId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animationId)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      resizeObserver?.disconnect()
      if (!resizeObserver) window.removeEventListener('resize', resize)
      host.removeEventListener('pointerdown', onPointerDown)
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerup', endDrag)
      host.removeEventListener('pointercancel', endDrag)
      host.removeEventListener('lostpointercapture', endDrag)
      host.removeEventListener('wheel', onWheel)
      host.removeEventListener('contextmenu', onContextMenu)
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
          <button type="button" onClick={onClose} aria-label={vi ? '??ng tr?i nghi?m' : 'Close experience'}>
            ? <span>{vi ? '??NG' : 'CLOSE'}</span>
          </button>
        </div>
        <div className="black-hole-canvas" ref={canvasHost}>
          <nav className="black-hole-view-controls" aria-label={vi ? 'G?c nh?n camera' : 'Camera viewpoints'}>
            {[
              { key: 'up', label: 'UP', yaw: 0, pitch: Math.PI * 0.49 },
              { key: 'down', label: 'DOWN', yaw: 0, pitch: -Math.PI * 0.49 },
              { key: 'front', label: 'FRONT', yaw: 0, pitch: 0 },
              { key: 'right', label: 'RIGHT', yaw: Math.PI / 2, pitch: 0 },
              { key: 'left', label: 'LEFT', yaw: -Math.PI / 2, pitch: 0 },
              { key: 'behind', label: 'BEHIND', yaw: Math.PI, pitch: 0 },
            ].map((view) => (
              <button key={view.key} type="button" onPointerDown={(event) => event.stopPropagation()} onClick={() => { viewRequest.current = { yaw: view.yaw, pitch: view.pitch } }}>
                {view.label}
              </button>
            ))}
          </nav>
          <p ref={fallback} className="black-hole-fallback" hidden>
            {vi
              ? 'Tr?nh duy?t kh?ng h? tr? WebGL. H?y b?t t?ng t?c ph?n c?ng ?? xem tr?i nghi?m 3D.'
              : 'WebGL is unavailable. Enable browser hardware acceleration to view this 3D experience.'}
          </p>
          <div className="black-hole-caption">
            <p className="eyebrow">EVENT HORIZON / GRAVITATIONAL LENSING</p>
            <h2 id="black-hole-title">{vi ? 'V??t qua ch?n tr?i s? ki?n.' : 'Beyond the event horizon.'}</h2>
            <p>
              {vi
                ? 'Quan s?t m? ph?ng 3D v?i qu? ??o camera t? do, ?nh s?ng b? b? cong v? ??a b?i t? plasma. K?o ?? xoay, cu?n ?? thu ph?ng.'
                : 'Explore a 3D black-hole study with free orbit controls, curved light paths, and a turbulent plasma disk. Drag to orbit, scroll to zoom.'}
            </p>
            <span>{motionEnabled ? '3D RAY INTEGRATION ? TIME FLOWING' : '3D ORBIT ? MOTION PAUSED'}</span>
          </div>
          <div className="black-hole-hint">{vi ? 'K?O ?? XOAY ? CU?N ?? ZOOM' : 'DRAG TO ORBIT ? SCROLL TO ZOOM'} <span>?</span></div>
        </div>
        <div className="black-hole-footer">
          <span>THREE.JS / GRAVITATIONAL RAY STUDY</span>
          <span>
            {vi
              ? 'M? PH?NG H?NH ?NH ? KH?NG PH?I M? H?NH V?T L? CH?NH X?C'
              : 'VISUAL SIMULATION ? NOT A PHYSICS-GRADE MODEL'}
          </span>
        </div>
      </div>
    </div>
  )
}

export default BlackHoleExperience
