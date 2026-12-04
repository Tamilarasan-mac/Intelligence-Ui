'use client'

import { useMemo } from 'react'
import * as THREE from 'three'
import { BufferAttribute, BufferGeometry, ShaderMaterial, AdditiveBlending } from 'three'
import { useFrame } from '@react-three/fiber'

interface FloatingParticlesProps {
  colors: {
    nodeColors: number[]
    connectionColors: number[]
    particleColors: number[]
    coreColors: number[]
  }
  time: number
  mouse: { x: number; y: number }
  prefersReducedMotion: boolean
}

const PARTICLE_COUNT = 800
const SQUARE_COUNT = 150
const SPREAD = 100

function generateParticleData() {
  const positions = new Float32Array(PARTICLE_COUNT * 3)
  const sizes = new Float32Array(PARTICLE_COUNT)
  const colorIndices = new Float32Array(PARTICLE_COUNT)
  const velocities = new Float32Array(PARTICLE_COUNT * 3)
  const phases = new Float32Array(PARTICLE_COUNT)
  const types = new Float32Array(PARTICLE_COUNT)
  const rotations = new Float32Array(PARTICLE_COUNT)
  const rotationSpeeds = new Float32Array(PARTICLE_COUNT)
  const opacities = new Float32Array(PARTICLE_COUNT)
  const lifetimes = new Float32Array(PARTICLE_COUNT)
  const maxLifetimes = new Float32Array(PARTICLE_COUNT)

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const radius = Math.pow(Math.random(), 0.5) * SPREAD
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = radius * Math.cos(phi)

    sizes[i] = Math.random() * 1.5 + 0.3
    colorIndices[i] = Math.floor(Math.random() * 8)
    velocities[i * 3] = (Math.random() - 0.5) * 0.02
    velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02
    velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02
    phases[i] = Math.random() * Math.PI * 2
    types[i] = i < SQUARE_COUNT ? 1 : (i < SQUARE_COUNT * 2 ? 2 : 0)
    rotations[i] = Math.random() * Math.PI * 2
    rotationSpeeds[i] = (Math.random() - 0.5) * 0.015
    opacities[i] = Math.random() * 0.5 + 0.3
    lifetimes[i] = 0
    maxLifetimes[i] = Math.random() * 100 + 50
  }

  return { positions, sizes, colorIndices, velocities, phases, types, rotations, rotationSpeeds, opacities, lifetimes, maxLifetimes }
}

const PARTICLE_DATA = generateParticleData()

const particleVertexShader = `
  attribute float size;
  attribute float colorIndex;
  attribute float type;
  attribute float rotation;
  attribute float opacity;
  varying float vColorIndex;
  varying float vType;
  varying float vRotation;
  varying float vOpacity;

  void main() {
    vColorIndex = colorIndex;
    vType = type;
    vRotation = rotation;
    vOpacity = opacity;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const particleFragmentShader = `
  uniform vec3 colors[8];
  varying float vColorIndex;
  varying float vType;
  varying float vRotation;
  varying float vOpacity;

  float sdCircle(vec2 p, float r) {
    return length(p) - r;
  }

  float sdSquare(vec2 p, float r) {
    vec2 d = abs(p) - r;
    return min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
  }

  float sdTriangle(vec2 p, float r) {
    const float k = sqrt(3.0);
    p.x = abs(p.x) - 1.0;
    p.y = p.y + 1.0 / k;
    if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
    p.x -= clamp(p.x, -2.0, 0.0);
    return -length(p) * sign(p.y) * r;
  }

  void main() {
    vec2 uv = gl_PointCoord - 0.5;

    float angle = vRotation;
    float c = cos(angle);
    float s = sin(angle);
    uv = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);

    float shapeType = floor(vType + 0.5);
    float dist;

    if (shapeType == 1.0) {
      dist = sdSquare(uv * 2.0, 0.5);
    } else if (shapeType == 2.0) {
      dist = sdTriangle(uv * 2.0, 0.5);
    } else {
      dist = sdCircle(uv, 0.5);
    }

    float alpha = smoothstep(0.0, 0.02, -dist) * vOpacity;

    if (alpha < 0.01) discard;

    int idx = int(floor(vColorIndex + 0.5));
    idx = clamp(idx, 0, 7);
    vec3 color = colors[idx];

    float glow = smoothstep(0.0, 0.1, -dist);
    vec3 finalColor = color * (1.0 + glow * 0.5);

    gl_FragColor = vec4(finalColor, alpha);
  }
`

export function FloatingParticles({ colors, time, mouse, prefersReducedMotion }: FloatingParticlesProps) {
  const geometry = useMemo(() => {
    const geom = new BufferGeometry()
    geom.setAttribute('position', new BufferAttribute(PARTICLE_DATA.positions, 3))
    geom.setAttribute('size', new BufferAttribute(PARTICLE_DATA.sizes, 1))
    geom.setAttribute('colorIndex', new BufferAttribute(PARTICLE_DATA.colorIndices, 1))
    geom.setAttribute('velocity', new BufferAttribute(PARTICLE_DATA.velocities, 3))
    geom.setAttribute('phase', new BufferAttribute(PARTICLE_DATA.phases, 1))
    geom.setAttribute('type', new BufferAttribute(PARTICLE_DATA.types, 1))
    geom.setAttribute('rotation', new BufferAttribute(PARTICLE_DATA.rotations, 1))
    geom.setAttribute('rotationSpeed', new BufferAttribute(PARTICLE_DATA.rotationSpeeds, 1))
    geom.setAttribute('opacity', new BufferAttribute(PARTICLE_DATA.opacities, 1))
    geom.setAttribute('lifetime', new BufferAttribute(PARTICLE_DATA.lifetimes, 1))
    geom.setAttribute('maxLifetime', new BufferAttribute(PARTICLE_DATA.maxLifetimes, 1))
    return geom
  }, [])

  const material = useMemo(() => {
    const threeColors = colors.particleColors.map(c => {
      const color = new THREE.Color(c)
      return [color.r, color.g, color.b]
    })
    const flatColors = threeColors.flat()

    return new ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      uniforms: {
        colors: { value: flatColors },
        time: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    })
  }, [colors.particleColors])

  useFrame(() => {
    if (material.uniforms) {
      material.uniforms.time.value = time
    }
  })

  return (
    <points geometry={geometry} material={material}>
      <ParticlesUpdater
        geometry={geometry}
        time={time}
        mouse={mouse}
        prefersReducedMotion={prefersReducedMotion}
      />
    </points>
  )
}

function ParticlesUpdater({ geometry, time, mouse, prefersReducedMotion }: any) {
  const positionAttr = geometry.attributes.position
  const sizeAttr = geometry.attributes.size
  const colorIndexAttr = geometry.attributes.colorIndex
  const velocityAttr = geometry.attributes.velocity
  const phaseAttr = geometry.attributes.phase
  const typeAttr = geometry.attributes.type
  const rotationAttr = geometry.attributes.rotation
  const rotationSpeedAttr = geometry.attributes.rotationSpeed
  const opacityAttr = geometry.attributes.opacity
  const lifetimeAttr = geometry.attributes.lifetime
  const maxLifetimeAttr = geometry.attributes.maxLifetime

  useFrame(() => {
    if (prefersReducedMotion) return

    const count = positionAttr.count
    const positions = positionAttr.array as Float32Array
    const sizes = sizeAttr.array as Float32Array
    const colorIndices = colorIndexAttr.array as Float32Array
    const velocities = velocityAttr.array as Float32Array
    const phases = phaseAttr.array as Float32Array
    const types = typeAttr.array as Float32Array
    const rotations = rotationAttr.array as Float32Array
    const rotationSpeeds = rotationSpeedAttr.array as Float32Array
    const opacities = opacityAttr.array as Float32Array
    const lifetimes = lifetimeAttr.array as Float32Array
    const maxLifetimes = maxLifetimeAttr.array as Float32Array

    const mouseX = mouse.x * 50
    const mouseY = mouse.y * 50
    const mouseInfluenceRadius = 60

    for (let i = 0; i < count; i++) {
      const type = types[i]
      const phase = phases[i]
      const vx = velocities[i * 3]
      const vy = velocities[i * 3 + 1]
      const vz = velocities[i * 3 + 2]

      positions[i * 3] += vx + Math.sin(time * 0.5 + phase) * 0.003
      positions[i * 3 + 1] += vy + Math.cos(time * 0.3 + phase) * 0.003
      positions[i * 3 + 2] += vz + Math.sin(time * 0.7 + phase) * 0.002

      const dx = mouseX - positions[i * 3]
      const dy = mouseY - positions[i * 3 + 1]
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < mouseInfluenceRadius && dist > 0.1) {
        const force = (mouseInfluenceRadius - dist) / mouseInfluenceRadius * 0.015
        positions[i * 3] += dx * force * 0.5
        positions[i * 3 + 1] += dy * force * 0.5
        positions[i * 3 + 2] += Math.sign(positions[i * 3 + 2]) * force * 0.2
      }

      const bounds = SPREAD * 1.2
      for (let axis = 0; axis < 3; axis++) {
        if (positions[i * 3 + axis] > bounds) positions[i * 3 + axis] = -bounds + Math.random() * 5
        if (positions[i * 3 + axis] < -bounds) positions[i * 3 + axis] = bounds - Math.random() * 5
      }

      if (type > 0.5) {
        rotations[i] += rotationSpeeds[i]
      }

      sizes[i] = (0.8 + Math.sin(time * 2 + phase) * 0.2) * sizes[i]
      opacities[i] = Math.max(0.1, (0.5 + Math.sin(time * 1.5 + phase * 2) * 0.3) * opacities[i])

      lifetimes[i]++
      if (lifetimes[i] > maxLifetimes[i]) {
        lifetimes[i] = 0
        maxLifetimes[i] = Math.random() * 100 + 50
        const radius = Math.pow(Math.random(), 0.5) * SPREAD
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
        positions[i * 3 + 2] = radius * Math.cos(phi)
        colorIndices[i] = Math.floor(Math.random() * 8)
        sizes[i] = Math.random() * 1.5 + 0.3
        opacities[i] = Math.random() * 0.5 + 0.3
      }
    }

    positionAttr.needsUpdate = true
    sizeAttr.needsUpdate = true
    rotationAttr.needsUpdate = true
    opacityAttr.needsUpdate = true
    lifetimeAttr.needsUpdate = true
    colorIndexAttr.needsUpdate = true
  })

  return null
}