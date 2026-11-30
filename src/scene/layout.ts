import type { Vec3 } from '../scroll/keyframes'

/** Posiciones fijas de las piezas en la escena, en metros. */
export const TEAPOT_POSITION: Vec3 = [0, 0, 0]
export const CUP_POSITION: Vec3 = [1.75, 0, 0.1]
export const FEATURE_TIN_POSITION: Vec3 = [-4.4, 0, -1.0]
export const LEAVES_SWIRL_CENTER: Vec3 = [-5.2, 2.6, -3.8]

const COLLECTION_ROW_Z = -7
const COLLECTION_START_X = -8.85
const COLLECTION_SPACING = 1.5

/** Altura de la boca de la lata, desde donde salen las hojas. */
export const TIN_MOUTH_HEIGHT = 1.0

/** Pivote sobre el que gira la tetera al servir. */
export const TEAPOT_PIVOT_HEIGHT = 0.6

/** Punta del pico de la tetera en coordenadas del modelo. */
export const SPOUT_TIP: Vec3 = [1.4, 1.02, 0]

export const FOG_COLOR = '#12161D'
export const FOG_NEAR = 7
export const FOG_FAR = 19

/** Caja de un mueble de la vitrina: centro y medidas, en metros. */
export interface FurnitureBox {
  position: Vec3
  size: Vec3
}

/** Mostrador de madera bajo la tetera, la taza y la lata protagonista. */
export const COUNTER: FurnitureBox = { position: [-1.6, -0.08, -0.7], size: [12.5, 0.16, 4.4] }

/** Estante de madera bajo las latas de la colección. */
export const SHELF: FurnitureBox = { position: [-6.6, -0.08, -7.1], size: [7.2, 0.16, 1.7] }

/** Altura desde la que caen los focos de la vitrina. */
export const SPOT_HEIGHT = 4.4

/** Posición de cada lata de la colección según su orden en el catálogo. */
export function collectionSlot(index: number): Vec3 {
  return [COLLECTION_START_X + index * COLLECTION_SPACING, 0, COLLECTION_ROW_Z]
}
