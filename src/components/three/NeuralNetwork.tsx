'use client'

import { useMemo } from 'react'
import * as THREE from 'three'
import { BufferAttribute, BufferGeometry, PointsMaterial } from 'three'
import { useFrame, extend } from '@react-three/fiber'
import type { ThreeElement } from '@react-three/fiber'
import { Line2, LineMaterial, LineGeometry } from 'three-stdlib'

extend({ Line2 })

declare module '@react-three/fiber' {
  interface ThreeElements {
    line2: ThreeElement<typeof Line2>
  }
}

interface NeuralNetworkProps {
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

const NODE_COUNT = 300
const CONNECTION_DISTANCE = 12
const SPREAD = 80

function generateNetworkData() {
  const nodes = new Float32Array(NODE_COUNT * 3)
  const nodeSizes = new Float32Array(NODE_COUNT)
  const nodeColorIndices = new Float32Array(NODE_COUNT)
  const nodePhases = new Float32Array(NODE_COUNT)
  const nodeSpeeds = new Float32Array(NODE_COUNT)

  for (let i = 0; i < NODE_COUNT; i++) {
    const radius = Math.random() * SPREAD * 0.8 + SPREAD * 0.1
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)

    nodes[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    nodes[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
    nodes[i * 3 + 2] = radius * Math.cos(phi)

    nodeSizes[i] = Math.random() * 0.8 + 0.3
    nodeColorIndices[i] = Math.floor(Math.random() * 8)
    nodePhases[i] = Math.random() * Math.PI * 2
    nodeSpeeds[i] = Math.random() * 0.5 + 0.3
  }

  const connections: { start: number; end: number; colorIndex: number }[] = []

  const MAX_CONNECTIONS_PER_NODE = 4
  for (let i = 0; i < NODE_COUNT; i++) {
    const distances: { idx: number; dist: number }[] = []
    for (let j = 0; j < NODE_COUNT; j++) {
      if (i === j) continue
      const dx = nodes[i * 3] - nodes[j * 3]
      const dy = nodes[i * 3 + 1] - nodes[j * 3 + 1]
      const dz = nodes[i * 3 + 2] - nodes[j * 3 + 2]
      const dist = dx * dx + dy * dy + dz * dz
      if (dist < CONNECTION_DISTANCE * CONNECTION_DISTANCE) {
        distances.push({ idx: j, dist })
      }
    }
    distances.sort((a, b) => a.dist - b.dist)
    for (let k = 0; k < Math.min(MAX_CONNECTIONS_PER_NODE, distances.length); k++) {
      if (i < distances[k].idx) {
        connections.push({
          start: i,
          end: distances[k].idx,
          colorIndex: Math.floor(Math.random() * 5),
        })
      }
    }
  }

  return { nodes, nodeSizes, nodeColorIndices, nodePhases, nodeSpeeds, connections }
}

const NETWORK_DATA = generateNetworkData()

export function NeuralNetwork({ colors, time, mouse, prefersReducedMotion }: NeuralNetworkProps) {
  const nodeGeometry = useMemo(() => {
    const geom = new BufferGeometry()
    geom.setAttribute('position', new BufferAttribute(NETWORK_DATA.nodes, 3))
    geom.setAttribute('size', new BufferAttribute(NETWORK_DATA.nodeSizes, 1))
    geom.setAttribute('colorIndex', new BufferAttribute(NETWORK_DATA.nodeColorIndices, 1))
    geom.setAttribute('phase', new BufferAttribute(NETWORK_DATA.nodePhases, 1))
    geom.setAttribute('speed', new BufferAttribute(NETWORK_DATA.nodeSpeeds, 1))
    return geom
  }, [])

  const connectionGeometry = useMemo(() => {
    const geom = new LineGeometry()
    const positions: number[] = []
    const colorsArray: number[] = []

    NETWORK_DATA.connections.forEach((conn) => {
      const startIdx = conn.start * 3
      const endIdx = conn.end * 3
      positions.push(
        NETWORK_DATA.nodes[startIdx],
        NETWORK_DATA.nodes[startIdx + 1],
        NETWORK_DATA.nodes[startIdx + 2],
        NETWORK_DATA.nodes[endIdx],
        NETWORK_DATA.nodes[endIdx + 1],
        NETWORK_DATA.nodes[endIdx + 2]
      )
      const color = new THREE.Color(colors.connectionColors[conn.colorIndex])
      colorsArray.push(color.r, color.g, color.b, color.r, color.g, color.b)
    })

    geom.setPositions(positions)
    geom.setColors(colorsArray)
    return geom
  }, [colors.connectionColors])

  const flowGeometry = useMemo(() => {
    const geom = new BufferGeometry()
    const flowCount = NETWORK_DATA.connections.length * 3
    const positions = new Float32Array(flowCount * 3)
    const sizes = new Float32Array(flowCount)
    const connectionIdx = new Float32Array(flowCount)
    const progress = new Float32Array(flowCount)
    const flowColors = new Float32Array(flowCount * 3)

    for (let i = 0; i < flowCount; i++) {
      const connIdx = Math.floor(i / 3)
      if (connIdx >= NETWORK_DATA.connections.length) continue

      const conn = NETWORK_DATA.connections[connIdx]
      const startIdx = conn.start * 3
      const endIdx = conn.end * 3

      const prog = Math.random()
      const sx = NETWORK_DATA.nodes[startIdx]
      const sy = NETWORK_DATA.nodes[startIdx + 1]
      const sz = NETWORK_DATA.nodes[startIdx + 2]
      const ex = NETWORK_DATA.nodes[endIdx]
      const ey = NETWORK_DATA.nodes[endIdx + 1]
      const ez = NETWORK_DATA.nodes[endIdx + 2]

      positions[i * 3] = sx + (ex - sx) * prog
      positions[i * 3 + 1] = sy + (ey - sy) * prog
      positions[i * 3 + 2] = sz + (ez - sz) * prog

      sizes[i] = Math.random() * 0.4 + 0.15
      connectionIdx[i] = connIdx
      progress[i] = prog

      const color = new THREE.Color(colors.particleColors[conn.colorIndex % colors.particleColors.length])
      flowColors[i * 3] = color.r
      flowColors[i * 3 + 1] = color.g
      flowColors[i * 3 + 2] = color.b
    }

    geom.setAttribute('position', new BufferAttribute(positions, 3))
    geom.setAttribute('size', new BufferAttribute(sizes, 1))
    geom.setAttribute('connectionIndex', new BufferAttribute(connectionIdx, 1))
    geom.setAttribute('progress', new BufferAttribute(progress, 1))
    geom.setAttribute('color', new BufferAttribute(flowColors, 3))
    return geom
  }, [colors.particleColors])

  const connectionMaterial = useMemo(() => new LineMaterial({
    color: 0xffffff,
    vertexColors: true,
    linewidth: 1.5,
    transparent: true,
    opacity: 0.25,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), [])

  const particleMaterial = useMemo(() => new PointsMaterial({
    size: 1,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), [])

  return (
    <group>
      <line2 geometry={connectionGeometry} material={connectionMaterial} computeLineDistances />
      <points geometry={flowGeometry} material={particleMaterial}>
        <FlowParticlesUpdater
          flowGeometry={flowGeometry}
          connections={NETWORK_DATA.connections}
          nodes={NETWORK_DATA.nodes}
          time={time}
          prefersReducedMotion={prefersReducedMotion}
        />
      </points>
      <points geometry={nodeGeometry} material={particleMaterial}>
        <NodesUpdater
          nodeGeometry={nodeGeometry}
          time={time}
          mouse={mouse}
          prefersReducedMotion={prefersReducedMotion}
        />
      </points>
    </group>
  )
}

function NodesUpdater({ nodeGeometry, time, prefersReducedMotion }: any) {
  const positionAttr = nodeGeometry.attributes.position
  const sizeAttr = nodeGeometry.attributes.size
  const phases = nodeGeometry.attributes.phase.array
  const speeds = nodeGeometry.attributes.speed.array
  const originalPositions = useMemo(() => positionAttr.array.slice(), [])

  useFrame(() => {
    if (prefersReducedMotion) return
    const positions = positionAttr.array as Float32Array
    const sizes = sizeAttr.array as Float32Array

    for (let i = 0; i < positionAttr.count; i++) {
      const angle = time * speeds[i] + phases[i]
      positions[i * 3] = originalPositions[i * 3] + Math.sin(angle * 0.7) * 0.2
      positions[i * 3 + 1] = originalPositions[i * 3 + 1] + Math.cos(angle * 0.5) * 0.2
      positions[i * 3 + 2] = originalPositions[i * 3 + 2] + Math.sin(angle * 0.3) * 0.15
      sizes[i] = (Math.sin(time * speeds[i] * 2 + phases[i]) * 0.3 + 0.7) * 1.5
    }
    positionAttr.needsUpdate = true
    sizeAttr.needsUpdate = true
  })
  return null
}

function FlowParticlesUpdater({ flowGeometry, connections, nodes, prefersReducedMotion }: any) {
  const positionAttr = flowGeometry.attributes.position
  const progressAttr = flowGeometry.attributes.progress
  const connIndices = flowGeometry.attributes.connectionIndex.array

  useFrame(() => {
    if (prefersReducedMotion) return
    const positions = positionAttr.array as Float32Array
    const progresses = progressAttr.array as Float32Array

    for (let i = 0; i < positionAttr.count; i++) {
      const conn = connections[connIndices[i]]
      const startIdx = conn.start * 3
      const endIdx = conn.end * 3

      let prog = progresses[i] + 0.003
      if (prog > 1) prog = 0
      progresses[i] = prog

      positions[i * 3] = nodes[startIdx] + (nodes[endIdx] - nodes[startIdx]) * prog
      positions[i * 3 + 1] = nodes[startIdx + 1] + (nodes[endIdx + 1] - nodes[startIdx + 1]) * prog
      positions[i * 3 + 2] = nodes[startIdx + 2] + (nodes[endIdx + 2] - nodes[startIdx + 2]) * prog
    }
    positionAttr.needsUpdate = true
    progressAttr.needsUpdate = true
  })
  return null
}
