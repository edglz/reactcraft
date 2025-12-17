import React from 'react';
import { useStore } from '../hooks/useStore';
import { Cube } from './Cube';

export const Cubes: React.FC = () => {
  const cubes = useStore((state) => state.cubes);

  return (
    <>
      {cubes.map((cube) => (
        <Cube key={cube.key} position={cube.pos} texture={cube.texture} />
      ))}
    </>
  );
};