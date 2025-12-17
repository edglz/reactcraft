import { ThreeElements } from '@react-three/fiber';

export enum BlockType {
  dirt = 'dirt',
  grass = 'grass',
  glass = 'glass',
  wood = 'wood',
  log = 'log',
}

export type Position = [number, number, number];

export interface Block {
  key: string;
  pos: Position;
  texture: BlockType;
}

export interface StoreState {
  texture: BlockType;
  cubes: Block[];
  addCube: (x: number, y: number, z: number) => void;
  removeCube: (x: number, y: number, z: number) => void;
  setTexture: (texture: BlockType) => void;
  saveWorld: () => void;
  resetWorld: () => void;
  setCubes: (cubes: Block[]) => void;
}

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}