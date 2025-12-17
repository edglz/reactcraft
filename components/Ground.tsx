import React from 'react';
import { usePlane } from '@react-three/cannon';
import { useStore } from '../hooks/useStore';
import { groundTexture } from '../textures';

export const Ground: React.FC = () => {
  const [ref] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, -0.5, 0],
  }));

  const addCube = useStore((state) => state.addCube);

  groundTexture.repeat.set(100, 100);

  return (
    <mesh
      ref={ref as any}
      onClick={(e) => {
        e.stopPropagation();
        // Prevent adding cubes under the ground if needed, 
        // but here we allow building up from the ground
        const x = Math.ceil(e.point.x);
        const y = Math.ceil(e.point.y);
        const z = Math.ceil(e.point.z);
        addCube(x, y, z);
      }}
    >
      <planeGeometry attach="geometry" args={[100, 100]} />
      <meshStandardMaterial attach="material" map={groundTexture} />
    </mesh>
  );
};