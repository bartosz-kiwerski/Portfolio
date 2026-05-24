"use client"

import { useMemo, useRef, useEffect } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import * as THREE from "three"

function FloatingObjects() {
  const groupRef = useRef<THREE.Group>(null)
  const meshes = useRef<THREE.Mesh[]>([])

  useEffect(() => {
    if (groupRef.current && meshes.current.length > 0) {
      meshes.current.forEach((mesh) => {
        mesh.userData.speedX = (Math.random() - 0.5) * 0.002
        mesh.userData.speedY = (Math.random() - 0.5) * 0.002
        mesh.userData.speedZ = (Math.random() - 0.5) * 0.002
        mesh.userData.rotSpeedX = (Math.random() - 0.5) * 0.003
        mesh.userData.rotSpeedY = (Math.random() - 0.5) * 0.003
        mesh.userData.rotSpeedZ = (Math.random() - 0.5) * 0.003
      })
    }
  }, [])

  useFrame(() => {
    if (groupRef.current) {
      meshes.current.forEach((mesh) => {
        mesh.position.x += mesh.userData.speedX
        mesh.position.y += mesh.userData.speedY
        mesh.position.z += mesh.userData.speedZ

        mesh.rotation.x += mesh.userData.rotSpeedX
        mesh.rotation.y += mesh.userData.rotSpeedY
        mesh.rotation.z += mesh.userData.rotSpeedZ

        const boundary = 15
        if (Math.abs(mesh.position.x) > boundary) mesh.userData.speedX *= -1
        if (Math.abs(mesh.position.y) > boundary) mesh.userData.speedY *= -1
        if (Math.abs(mesh.position.z) > boundary) mesh.userData.speedZ *= -1
      })
    }
  })

  return (
    <group ref={groupRef}>
      {[...Array(6)].map((_, i) => (
        <mesh
          key={`cube-${i}`}
          position={[(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20]}
          scale={Math.random() * 0.5 + 0.3}
          ref={(el) => {
            if (el && !meshes.current.includes(el)) {
              meshes.current.push(el)
            }
          }}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color={["#06b6d4", "#3b82f6", "#8b5cf6"][i % 3]}
            wireframe={i % 2 === 0}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}

      {[...Array(5)].map((_, i) => (
        <mesh
          key={`sphere-${i}`}
          position={[(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20]}
          scale={Math.random() * 0.4 + 0.2}
          ref={(el) => {
            if (el && !meshes.current.includes(el)) {
              meshes.current.push(el)
            }
          }}
        >
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color={["#ec4899", "#06b6d4", "#10b981"][i % 3]}
            emissive={["#ec4899", "#06b6d4", "#10b981"][i % 3]}
            emissiveIntensity={0.3}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}

      {[...Array(4)].map((_, i) => (
        <mesh
          key={`octo-${i}`}
          position={[(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20]}
          scale={Math.random() * 0.4 + 0.3}
          ref={(el) => {
            if (el && !meshes.current.includes(el)) {
              meshes.current.push(el)
            }
          }}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={["#f59e0b", "#a855f7", "#06b6d4"][i % 3]}
            wireframe
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}
    </group>
  )
}

function AnimatedWaves() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const time = clock.getElapsedTime()
      meshRef.current.rotation.x = Math.sin(time * 0.2) * 0.3
      meshRef.current.rotation.y += 0.0005
      meshRef.current.position.y = Math.sin(time * 0.3) * 0.5
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, -5]}>
      <torusGeometry args={[8, 0.5, 16, 100]} />
      <meshStandardMaterial
        color="#06b6d4"
        wireframe
        emissive="#06b6d4"
        emissiveIntensity={0.3}
        transparent
        opacity={0.3}
      />
    </mesh>
  )
}

function StarField() {
  const positions = useMemo(() => {
    const array = new Float32Array(1200 * 3)
    for (let i = 0; i < array.length; i += 1) {
      array[i] = (Math.random() - 0.5) * 200
    }
    return array
  }, [])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#ffffff" size={0.6} sizeAttenuation transparent opacity={0.8} />
    </points>
  )
}

function Controls() {
  const { camera, gl } = useThree()
  const controlsRef = useRef<OrbitControls | null>(null)

  useEffect(() => {
    controlsRef.current = new OrbitControls(camera, gl.domElement)
    if (controlsRef.current) {
      controlsRef.current.autoRotate = true
      controlsRef.current.autoRotateSpeed = 0.5
      controlsRef.current.enableZoom = false
      controlsRef.current.enablePan = false
      controlsRef.current.enableRotate = false
    }

    return () => controlsRef.current?.dispose()
  }, [camera, gl.domElement])

  useFrame(() => controlsRef.current?.update())
  return null
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#06b6d4" />
      <pointLight position={[-10, -10, 10]} intensity={0.6} color="#8b5cf6" />
      <pointLight position={[0, 0, 10]} intensity={0.4} color="#ec4899" />
    </>
  )
}

export default function Dynamic3DBackground() {
  return (
    <div className="fixed inset-0 -z-10 h-screen w-screen overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 75 }}
        className="w-full h-full"
        style={{ background: "linear-gradient(180deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)" }}
      >
        <Lights />
        <StarField />
        <AnimatedWaves />
        <FloatingObjects />
        <Controls />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40 pointer-events-none"></div>
    </div>
  )
}
