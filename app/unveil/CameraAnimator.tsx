// CameraAnimator.tsx
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

export default function CameraAnimator() {
  const t = useRef(0) // time tracker

  useFrame(({ camera }, delta) => {
    t.current += delta

    const duration1 = 2 // bottom to front (seconds)
    const duration2 = 6 // 360° rotation
    const duration3 = 2 // front to top
    const totalDuration = duration1 + duration2 + duration3

    let progress = t.current / totalDuration
    if (progress > 1) progress = 1

    const radius = 5 // distance from the center
    let x = 0, y = 0, z = 0

    // --- Phase 1: bottom to front ---
    if (t.current < duration1) {
      const p = t.current / duration1
      y = THREE.MathUtils.lerp(-2, 1, p)
      z = THREE.MathUtils.lerp(2, 5, p)
    }
    // --- Phase 2: 360 rotation around Y ---
    else if (t.current < duration1 + duration2) {
      const p = (t.current - duration1) / duration2
      const angle = p * Math.PI * 2
      x = radius * Math.sin(angle)
      z = radius * Math.cos(angle)
      y = 1
    }
    // --- Phase 3: front to top ---
    else {
      const p = (t.current - duration1 - duration2) / duration3
      y = THREE.MathUtils.lerp(1, 5, p)
      z = THREE.MathUtils.lerp(5, 0, p)
    }

    camera.position.set(x, y, z)
    camera.lookAt(0, 0, 0)
  })

  return null
}
