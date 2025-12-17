/// <reference lib="dom" />
import { create } from 'zustand';
import { nanoid } from 'nanoid';
import { BlockType, StoreState } from '../types';

const getLocalStorage = (key: string) => JSON.parse(window.localStorage.getItem(key) || 'null');
const setLocalStorage = (key: string, value: any) => window.localStorage.setItem(key, JSON.stringify(value));

export const useStore = create<StoreState>((set) => ({
  texture: BlockType.dirt,
  cubes: getLocalStorage('world') || [],
  
  addCube: (x, y, z) => {
    set((state) => ({
      cubes: [
        ...state.cubes,
        {
          key: nanoid(),
          pos: [x, y, z],
          texture: state.texture
        }
      ]
    }));
  },
  
  removeCube: (x, y, z) => {
    set((state) => ({
      cubes: state.cubes.filter(cube => {
        const [cx, cy, cz] = cube.pos;
        return cx !== x || cy !== y || cz !== z;
      })
    }));
  },
  
  setTexture: (texture) => {
    set(() => ({ texture }));
  },
  
  saveWorld: () => {
    set((state) => {
      setLocalStorage('world', state.cubes);
      return state;
    });
  },
  
  resetWorld: () => {
    set(() => ({ cubes: [] }));
  },

  setCubes: (cubes) => {
    set(() => ({ cubes }));
  }
}));