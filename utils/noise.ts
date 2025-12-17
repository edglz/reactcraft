import { createNoise2D } from 'simplex-noise';

const noise2D = createNoise2D();

export const generateTerrain = (width: number, depth: number) => {
  const cubes = [];
  // Generate a small initial area
  for (let x = -width / 2; x < width / 2; x++) {
    for (let z = -depth / 2; z < depth / 2; z++) {
      // Scale coordinates for smooth noise
      const scale = 0.05;
      const height = Math.floor(noise2D(x * scale, z * scale) * 4) + 1; // +1 to ensure above ground usually
      
      // Add blocks up to the height
      for (let y = 0; y < height; y++) {
         cubes.push({
           key: `${x}:${y}:${z}`,
           pos: [x, y, z] as [number, number, number],
           texture: y === height - 1 ? 'grass' : 'dirt'
         });
      }
    }
  }
  return cubes;
};
