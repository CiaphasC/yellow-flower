"use client"

import { useRef, useMemo, useEffect, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { PerspectiveCamera } from "@react-three/drei"
import type * as THREE from "three"

function Flower({
  position,
  scale,
  windOffset,
}: { position: [number, number, number]; scale: number; windOffset: number }) {
  const groupRef = useRef<THREE.Group>(null)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout

    const handleScroll = () => {
      setIsPaused(true)
      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(() => {
        setIsPaused(false)
      }, 100)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearTimeout(scrollTimeout)
    }
  }, [])

  useFrame((state) => {
    if (!groupRef.current || isPaused) return

    const time = state.clock.elapsedTime
    const windStrength = 0.12
    const windSpeed = 0.8

    groupRef.current.rotation.z = Math.sin(time * windSpeed + windOffset) * windStrength * scale
    groupRef.current.rotation.x = Math.cos(time * windSpeed * 0.7 + windOffset * 0.5) * windStrength * 0.4 * scale
  })

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Stem */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.03, 1, 4]} />
        <meshStandardMaterial color="#6b9e3a" roughness={0.7} metalness={0.05} />
      </mesh>
      <mesh position={[0, 1, 0]} castShadow>
        <sphereGeometry args={[0.14, 8, 8]} />
        <meshStandardMaterial
          color="#d4a017"
          roughness={0.4}
          metalness={0.15}
          emissive="#ffa500"
          emissiveIntensity={0.5}
        />
      </mesh>
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2
        const x = Math.cos(angle) * 0.22
        const z = Math.sin(angle) * 0.22
        return (
          <mesh key={i} position={[x, 1, z]} rotation={[0, angle, Math.PI / 4]} castShadow>
            <sphereGeometry args={[0.15, 6, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial
              color="#FFD700"
              roughness={0.3}
              metalness={0.05}
              emissive="#FFC107"
              emissiveIntensity={0.4}
            />
          </mesh>
        )
      })}

      {/* Leaves */}
      <mesh position={[0.15, 0.4, 0]} rotation={[0, 0, Math.PI / 3]} castShadow>
        <boxGeometry args={[0.2, 0.08, 0.02]} />
        <meshStandardMaterial color="#7ab83a" roughness={0.6} metalness={0.05} />
      </mesh>
      <mesh position={[-0.15, 0.3, 0]} rotation={[0, 0, -Math.PI / 3]} castShadow>
        <boxGeometry args={[0.2, 0.08, 0.02]} />
        <meshStandardMaterial color="#7ab83a" roughness={0.6} metalness={0.05} />
      </mesh>
    </group>
  )
}

function FlowerField() {
  const { viewport } = useThree()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
  }, [])

  const flowers = useMemo(() => {
    const count = isMobile ? 80 : 150
    const spread = 12
    const positions: Array<{ position: [number, number, number]; scale: number; windOffset: number }> = []

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * spread
      const z = (Math.random() - 0.5) * spread - 4
      const y = 0
      const scale = 0.7 + Math.random() * 0.5
      const windOffset = Math.random() * Math.PI * 2

      positions.push({
        position: [x, y, z],
        scale,
        windOffset,
      })
    }

    return positions
  }, [isMobile])

  return (
    <>
      {flowers.map((flower, i) => (
        <Flower key={i} position={flower.position} scale={flower.scale} windOffset={flower.windOffset} />
      ))}
    </>
  )
}

function CameraController() {
  const { camera } = useThree()
  const mousePosition = useRef({ x: 0, y: 0 })
  const targetPosition = useRef({ x: 0, y: 2 })
  const isScrolling = useRef(false)
  const scrollTimeout = useRef<NodeJS.Timeout>()

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isScrolling.current) {
        mousePosition.current = {
          x: (e.clientX / window.innerWidth) * 2 - 1,
          y: -(e.clientY / window.innerHeight) * 2 + 1,
        }
      }
    }

    const handleScroll = () => {
      isScrolling.current = true
      clearTimeout(scrollTimeout.current)
      scrollTimeout.current = setTimeout(() => {
        isScrolling.current = false
      }, 150)
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("touchmove", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("touchmove", handleScroll)
      clearTimeout(scrollTimeout.current)
    }
  }, [])

  useFrame(() => {
    if (!isScrolling.current) {
      targetPosition.current.x = mousePosition.current.x * 0.3
      targetPosition.current.y = mousePosition.current.y * 0.15 + 2

      camera.position.x += (targetPosition.current.x - camera.position.x) * 0.02
      camera.position.y += (targetPosition.current.y - camera.position.y) * 0.02
    }
    camera.lookAt(0, 0.8, 0)
  })

  return null
}

export default function FlowerField3D() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      setMounted(true)
    }
  }, [])

  if (!mounted) {
    return (
      <div className="absolute inset-0 bg-gradient-to-b from-yellow-200 via-yellow-100 to-amber-50">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-yellow-700 text-xl font-serif">Cargando flores...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="absolute inset-0">
      <Canvas
        shadows
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        dpr={[1, 1.5]}
        className="bg-gradient-to-b from-yellow-200 via-yellow-100 to-amber-50"
        performance={{ min: 0.5 }}
      >
        <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={60} />
        <CameraController />

        <ambientLight intensity={0.9} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1.0}
          castShadow
          color="#fff9db"
          shadow-mapSize-width={256}
          shadow-mapSize-height={256}
        />
        <hemisphereLight args={["#fff44f", "#8fbc5a", 0.6]} />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[50, 50]} />
          <meshStandardMaterial color="#a7d477" roughness={0.8} />
        </mesh>

        <FlowerField />
      </Canvas>
    </div>
  )
}
