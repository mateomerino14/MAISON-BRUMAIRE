import { useMemo } from 'react'
import { Object3D } from 'three'
import { TEAS } from '../content/teas'
import type { Vec3 } from '../scroll/keyframes'
import {
  COUNTER,
  CUP_POSITION,
  FEATURE_TIN_POSITION,
  type FurnitureBox,
  LEAVES_SWIRL_CENTER,
  SHELF,
  SPOT_HEIGHT,
  TEAPOT_POSITION,
  collectionSlot,
} from './layout'

const WOOD_COLOR = '#3B2A1E'
const WOOD_ROUGHNESS = 0.72
const BRASS_COLOR = '#B08D57'
const BRASS_METALNESS = 0.85
const BRASS_ROUGHNESS = 0.3
const LIP_THICKNESS = 0.035

const SPOT_COLOR = '#FFD9A0'
const SPOT_INTENSITY = 38
const SPOT_DISTANCE = 9
const SPOT_ANGLE = 0.42
const SPOT_PENUMBRA = 0.6
const SPOT_DECAY = 1.6
const SPOT_FORWARD = 1.4
const SPOT_AIM_HEIGHT = 0.6
const CUP_SPOT_INTENSITY = 22
const LEAVES_GLOW_INTENSITY = 9
const LEAVES_GLOW_DISTANCE = 6
const LEAVES_GLOW_OFFSET: Vec3 = [0.6, 1.2, 2.0]

/** Mueble de madera con un filete de latón en el borde delantero. */
function WoodBox({ position, size }: FurnitureBox) {
  const [x, y, z] = position
  const [width, height, depth] = size
  return (
    <group>
      <mesh position={[x, y, z]}>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={WOOD_COLOR} roughness={WOOD_ROUGHNESS} />
      </mesh>
      <mesh position={[x, y + height / 2, z + depth / 2]}>
        <boxGeometry args={[width, LIP_THICKNESS, LIP_THICKNESS]} />
        <meshStandardMaterial color={BRASS_COLOR} metalness={BRASS_METALNESS} roughness={BRASS_ROUGHNESS} />
      </mesh>
    </group>
  )
}

interface SpotProps {
  over: Vec3
  intensity?: number
}

/** Foco cálido que cae desde arriba sobre una pieza de la vitrina. */
function Spot({ over, intensity = SPOT_INTENSITY }: SpotProps) {
  const target = useMemo(() => {
    const aim = new Object3D()
    aim.position.set(over[0], over[1] + SPOT_AIM_HEIGHT, over[2])
    return aim
  }, [over])
  return (
    <>
      <primitive object={target} />
      <spotLight
        position={[over[0], SPOT_HEIGHT, over[2] + SPOT_FORWARD]}
        target={target}
        color={SPOT_COLOR}
        intensity={intensity}
        distance={SPOT_DISTANCE}
        angle={SPOT_ANGLE}
        penumbra={SPOT_PENUMBRA}
        decay={SPOT_DECAY}
      />
    </>
  )
}

/** Vitrina de noche: mostrador y estante de madera, cada pieza bajo su propio foco. */
export function Vitrine() {
  return (
    <group>
      <WoodBox {...COUNTER} />
      <WoodBox {...SHELF} />
      <Spot over={TEAPOT_POSITION} />
      <Spot over={CUP_POSITION} intensity={CUP_SPOT_INTENSITY} />
      <Spot over={FEATURE_TIN_POSITION} />
      {TEAS.map((tea, index) => (
        <Spot key={tea.id} over={collectionSlot(index)} />
      ))}
      <pointLight
        position={[
          LEAVES_SWIRL_CENTER[0] + LEAVES_GLOW_OFFSET[0],
          LEAVES_SWIRL_CENTER[1] + LEAVES_GLOW_OFFSET[1],
          LEAVES_SWIRL_CENTER[2] + LEAVES_GLOW_OFFSET[2],
        ]}
        color={SPOT_COLOR}
        intensity={LEAVES_GLOW_INTENSITY}
        distance={LEAVES_GLOW_DISTANCE}
        decay={SPOT_DECAY}
      />
    </group>
  )
}
