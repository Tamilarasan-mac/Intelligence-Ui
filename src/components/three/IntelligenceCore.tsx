'use client'

import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { BufferAttribute, BufferGeometry, Mesh, MeshBasicMaterial, PointsMaterial, RingGeometry, SphereGeometry } from 'three'
import { useFrame } from '@react-three/fiber'

interface IntelligenceCoreProps {
  colors: {
    nodeColors: number[]
    connectionColors: number[]
    particleColors: number[]
    coreColors: number[]
  }
  time: number
  prefersReducedMotion: boolean
}

const CORE_LAYERS = 5
const PARTICLES_PER_LAYER = 150

function generateCoreData() {
  const positions = new Float32Array(CORE_LAYERS * PARTICLES_PER_LAYER * 3)
  const sizes = new Float32Array(CORE_LAYERS * PARTICLES_PER_LAYER)
  const colorIndices = new Float32Array(CORE_LAYERS * PARTICLES_PER_LAYER)
  const phases = new Float32Array(CORE_LAYERS * PARTICLES_PER_LAYER)
  const speeds = new Float32Array(CORE_LAYERS * PARTICLES_PER_LAYER)
  const layerIndices = new Float32Array(CORE_LAYERS * PARTICLES_PER_LAYER)
  const baseRadii = new Float32Array(CORE_LAYERS * PARTICLES_PER_LAYER)
  const orbitAngles = new Float32Array(CORE_LAYERS * PARTICLES_PER_LAYER)
  const orbitSpeeds = new Float32Array(CORE_LAYERS * PARTICLES_PER_LAYER)

  let idx = 0
  for (let layer = 0; layer < CORE_LAYERS; layer++) {
    const layerRadius = 1.5 + layer * 0.8
    const particleCount = PARTICLES_PER_LAYER

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const radiusVariation = 0.85 + Math.random() * 0.3

      positions[idx * 3] = layerRadius * radiusVariation * Math.sin(phi) * Math.cos(theta)
      positions[idx * 3 + 1] = layerRadius * radiusVariation * Math.sin(phi) * Math.sin(theta)
      positions[idx * 3 + 2] = layerRadius * radiusVariation * Math.cos(phi)

      sizes[idx] = Math.random() * 0.4 + 0.2
      colorIndices[idx] = Math.floor(Math.random() * 4)
      phases[idx] = Math.random() * Math.PI * 2
      speeds[idx] = Math.random() * 0.5 + 0.5
      layerIndices[idx] = layer
      baseRadii[idx] = layerRadius * radiusVariation
      orbitAngles[idx] = Math.random() * Math.PI * 2
      orbitSpeeds[idx] = (Math.random() - 0.5) * 0.3 + 0.15

      idx++
    }
  }

  const coreGeometry = new SphereGeometry(1.2, 32, 32)

  const connectionCount = 80
  const connectionPositions = new Float32Array(connectionCount * 6)
  const connectionColors = new Float32Array(connectionCount * 6)

  for (let i = 0; i < connectionCount; i++) {
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    const length = 2 + Math.random() * 3

    const x = length * Math.sin(phi) * Math.cos(theta)
    const y = length * Math.sin(phi) * Math.sin(theta)
    const z = length * Math.cos(phi)

    connectionPositions[i * 6] = 0
    connectionPositions[i * 6 + 1] = 0
    connectionPositions[i * 6 + 2] = 0
    connectionPositions[i * 6 + 3] = x
    connectionPositions[i * 6 + 4] = y
    connectionPositions[i * 6 + 5] = z
  }

  return {
    positions,
    sizes,
    colorIndices,
    phases,
    speeds,
    layerIndices,
    baseRadii,
    orbitAngles,
    orbitSpeeds,
    coreGeometry,
    connectionCount,
    connectionPositions,
    connectionColors,
  }
}

const CORE_DATA = generateCoreData()

export function IntelligenceCore({ colors, time, prefersReducedMotion }: IntelligenceCoreProps) {
  const coreSphereRef = useRef<Mesh>(null!)
  const coreParticlesGeometry = useMemo(() => {
    const geom = new BufferGeometry()
    geom.setAttribute('position', new BufferAttribute(CORE_DATA.positions, 3))
    geom.setAttribute('size', new BufferAttribute(CORE_DATA.sizes, 1))
    geom.setAttribute('colorIndex', new BufferAttribute(CORE_DATA.colorIndices, 1))
    geom.setAttribute('phase', new BufferAttribute(CORE_DATA.phases, 1))
    geom.setAttribute('speed', new BufferAttribute(CORE_DATA.speeds, 1))
    geom.setAttribute('layerIndex', new BufferAttribute(CORE_DATA.layerIndices, 1))
    geom.setAttribute('baseRadius', new BufferAttribute(CORE_DATA.baseRadii, 1))
    geom.setAttribute('orbitAngle', new BufferAttribute(CORE_DATA.orbitAngles, 1))
    geom.setAttribute('orbitSpeed', new BufferAttribute(CORE_DATA.orbitSpeeds, 1))
    return geom
  }, [])

  const coreConnectionsGeometry = useMemo(() => {
    const geom = new BufferGeometry()
    geom.setAttribute('position', new BufferAttribute(CORE_DATA.connectionPositions, 3))
    geom.setAttribute('color', new BufferAttribute(CORE_DATA.connectionColors, 3))
    return geom
  }, [])

  const coreMaterial = useMemo(() => new MeshBasicMaterial({
    color: 0x00ffff,
    transparent: true,
    opacity: 0.15,
    side: 2,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), [])

  const particlesMaterial = useMemo(() => new PointsMaterial({
    size: 1,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), [])

  const connectionMaterial = useMemo(() => new PointsMaterial({
    size: 0.5,
    vertexColors: true,
    transparent: true,
    opacity: 0.4,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), [])

  return (
    <>
      <mesh ref={coreSphereRef} geometry={CORE_DATA.coreGeometry} material={coreMaterial}>
        <CorePulse time={time} prefersReducedMotion={prefersReducedMotion} colors={colors.coreColors} meshRef={coreSphereRef} />
      </mesh>
      <points geometry={coreParticlesGeometry} material={particlesMaterial}>
        <CoreParticlesUpdater
          geometry={coreParticlesGeometry}
          time={time}
          prefersReducedMotion={prefersReducedMotion}
          colors={colors.coreColors}
        />
      </points>
      <points geometry={coreConnectionsGeometry} material={connectionMaterial}>
        <CoreConnectionsUpdater
          geometry={coreConnectionsGeometry}
          time={time}
          prefersReducedMotion={prefersReducedMotion}
          colors={colors.coreColors}
          connectionCount={CORE_DATA.connectionCount}
        />
      </points>
      <EnergyRings time={time} prefersReducedMotion={prefersReducedMotion} colors={colors.coreColors} />
    </>
  )
}

function CorePulse({ time, prefersReducedMotion, colors, meshRef }: { time: number; prefersReducedMotion: boolean; colors: number[]; meshRef: React.RefObject<Mesh> }) {
  useFrame(() => {
    if (prefersReducedMotion) return
    if (!meshRef.current) return

    const mesh = meshRef.current

    const heartRate = 0.8
    const cycleTime = (time * heartRate) % 2
    let pulse = 0

    if (cycleTime < 0.3) {
      pulse = Math.sin((cycleTime / 0.3) * Math.PI) * 0.35
    } else if (cycleTime < 0.6) {
      pulse = Math.sin(((cycleTime - 0.3) / 0.3) * Math.PI) * 0.25
    }

    const baseScale = 1.0 + pulse
    mesh.scale.setScalar(baseScale)

    const material = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material
    const basicMaterial = material as THREE.MeshBasicMaterial
    basicMaterial.opacity = 0.1 + pulse * 0.4

    const color1 = new THREE.Color(colors[0])
    const color2 = new THREE.Color(colors[1])
    const color3 = new THREE.Color(colors[2])
    const color4 = new THREE.Color(colors[3])

    let targetColor: THREE.Color
    if (cycleTime < 0.15) {
      targetColor = color1.clone().lerp(color2, cycleTime / 0.15)
    } else if (cycleTime < 0.3) {
      targetColor = color2.clone().lerp(color3, (cycleTime - 0.15) / 0.15)
    } else if (cycleTime < 0.45) {
      targetColor = color3.clone().lerp(color2, (cycleTime - 0.3) / 0.15)
    } else if (cycleTime < 0.6) {
      targetColor = color2.clone().lerp(color4, (cycleTime - 0.45) / 0.15)
    } else {
      targetColor = color4
    }

    basicMaterial.color.lerp(targetColor, 0.1)
  })

  return null
}

function CoreParticlesUpdater({ geometry, time, prefersReducedMotion }: any) {
  const positionAttr = geometry.attributes.position
  const sizeAttr = geometry.attributes.size
  const layerIndexAttr = geometry.attributes.layerIndex
  const baseRadiusAttr = geometry.attributes.baseRadius
  const orbitAngleAttr = geometry.attributes.orbitAngle
  const orbitSpeedAttr = geometry.attributes.orbitSpeed
  const phases = geometry.attributes.phase.array
  const speeds = geometry.attributes.speed.array

  useFrame(() => {
    if (prefersReducedMotion) return

    const count = positionAttr.count
    const positions = positionAttr.array as Float32Array
    const sizes = sizeAttr.array as Float32Array
    const layerIndices = layerIndexAttr.array
    const baseRadii = baseRadiusAttr.array
    const orbitAngles = orbitAngleAttr.array
    const orbitSpeeds = orbitSpeedAttr.array

    const heartRate = 0.8
    const cycleTime = (time * heartRate) % 2
    let pulseIntensity = 0
    if (cycleTime < 0.3) {
      pulseIntensity = Math.sin((cycleTime / 0.3) * Math.PI)
    } else if (cycleTime < 0.6) {
      pulseIntensity = Math.sin(((cycleTime - 0.3) / 0.3) * Math.PI) * 0.7
    }

    for (let i = 0; i < count; i++) {
      const layer = layerIndices[i]
      const baseRadius = baseRadii[i]
      const orbitAngle = orbitAngles[i]
      const orbitSpeed = orbitSpeeds[i]

      const angle = time * orbitSpeed + orbitAngle
      const radius = baseRadius * (1 + pulseIntensity * 0.15 * (1 - layer * 0.1))

      positions[i * 3] = radius * Math.cos(angle) * Math.cos(phases[i])
      positions[i * 3 + 1] = radius * Math.sin(angle) * 0.5 + Math.sin(time * speeds[i] + phases[i]) * 0.3
      positions[i * 3 + 2] = radius * Math.sin(angle) * Math.sin(phases[i])

      const layerPulseDelay = layer * 0.05
      sizes[i] = (0.2 + 0.3 * Math.sin(time * speeds[i] * 2 + phases[i] - layerPulseDelay)) *
                 (1 + pulseIntensity * 0.5 * (1 - layer * 0.15))
    }

    positionAttr.needsUpdate = true
    sizeAttr.needsUpdate = true
  })

  return null
}

function CoreConnectionsUpdater({ geometry, time, prefersReducedMotion, colors, connectionCount }: any) {
  const positionAttr = geometry.attributes.position
  const colorAttr = geometry.attributes.color

  useFrame(() => {
    if (prefersReducedMotion) return

    const positions = positionAttr.array as Float32Array
    const colorArray = colorAttr.array as Float32Array

    const heartRate = 0.8
    const cycleTime = (time * heartRate) % 2
    let pulseIntensity = 0
    if (cycleTime < 0.3) {
      pulseIntensity = Math.sin((cycleTime / 0.3) * Math.PI)
    } else if (cycleTime < 0.6) {
      pulseIntensity = Math.sin(((cycleTime - 0.3) / 0.3) * Math.PI) * 0.7
    }

    for (let i = 0; i < connectionCount; i++) {
      const baseLength = 2 + (i % 4) * 0.8
      const length = baseLength * (1 + pulseIntensity * 0.4)

      const theta = (i / connectionCount) * Math.PI * 2 + time * 0.1
      const phi = Math.acos(2 * ((i * 7) % connectionCount) / connectionCount - 1)

      const x = length * Math.sin(phi) * Math.cos(theta)
      const y = length * Math.sin(phi) * Math.sin(theta)
      const z = length * Math.cos(phi)

      positions[i * 6 + 3] = x
      positions[i * 6 + 4] = y
      positions[i * 6 + 5] = z

      const color1 = new THREE.Color(colors[0])
      const color2 = new THREE.Color(colors[1])
      const color3 = new THREE.Color(colors[2])
      const color4 = new THREE.Color(colors[3])

      const colorPhase = (time * 0.3 + i * 0.1) % 1
      let c: THREE.Color
      if (colorPhase < 0.25) {
        c = color1.clone().lerp(color2, colorPhase * 4)
      } else if (colorPhase < 0.5) {
        c = color2.clone().lerp(color3, (colorPhase - 0.25) * 4)
      } else if (colorPhase < 0.75) {
        c = color3.clone().lerp(color4, (colorPhase - 0.5) * 4)
      } else {
        c = color4.clone().lerp(color1, (colorPhase - 0.75) * 4)
      }

      colorArray[i * 6] = c.r
      colorArray[i * 6 + 1] = c.g
      colorArray[i * 6 + 2] = c.b
      colorArray[i * 6 + 3] = c.r * 0.5
      colorArray[i * 6 + 4] = c.g * 0.5
      colorArray[i * 6 + 5] = c.b * 0.5
    }

    positionAttr.needsUpdate = true
    colorAttr.needsUpdate = true
  })

  return null
}

function EnergyRings({ time, prefersReducedMotion, colors }: any) {
  return (
    <group>
      {Array.from({ length: 3 }, (_, i) => (
        <EnergyRing key={i} index={i} time={time} colors={colors} prefersReducedMotion={prefersReducedMotion} />
      ))}
    </group>
  )
}

function EnergyRing({ index, time, colors, prefersReducedMotion }: any) {
  const meshRef = useRef<Mesh>(null!)

  useFrame(() => {
    if (prefersReducedMotion) return
    if (!meshRef.current) return

    const mesh = meshRef.current
    const ringSpeed = 0.4
    const cycle = (time * ringSpeed + index * 0.5) % 3
    const progress = cycle / 3

    if (progress < 0.01) {
      mesh.scale.setScalar(1.5)
      const material = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material
      const basicMaterial = material as THREE.MeshBasicMaterial
      basicMaterial.opacity = 0.3
    }

    const scale = 1.5 + progress * 4
    mesh.scale.setScalar(scale)

    const material = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material
    const basicMaterial = material as THREE.MeshBasicMaterial
    basicMaterial.opacity = 0.3 * (1 - progress) * (1 - progress)

    const color1 = new THREE.Color(colors[0])
    const color2 = new THREE.Color(colors[1])
    const colorPhase = (time * 0.2 + index * 0.3) % 1
    const color = colorPhase < 0.5
      ? color1.clone().lerp(color2, colorPhase * 2)
      : color2.clone().lerp(color1, (colorPhase - 0.5) * 2)
    basicMaterial.color.lerp(color, 0.05)
  })

  return (
    <mesh
      ref={meshRef}
      geometry={new RingGeometry(1.5, 1.7, 64)}
      material={new MeshBasicMaterial({
        color: colors[0],
        transparent: true,
        opacity: 0,
        side: 2,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })}
    />
  )
}