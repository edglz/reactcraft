import React, { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import { Physics } from '@react-three/cannon';
import { Player } from './components/Player';
import { Ground } from './components/Ground';
import { Cubes } from './components/Cubes';
import { FPV } from './components/FPV';
import { TextureSelector } from './components/TextureSelector';
import { Crosshair } from './components/Crosshair';
import { useStore } from './hooks/useStore';
import { generateTerrain } from './utils/noise';

function App() {
  const cubes = useStore((state) => state.cubes);
  const setCubes = useStore((state) => state.setCubes);

  // Initial Terrain Generation
  useEffect(() => {
    if (cubes.length === 0) {
      console.log("Generating initial terrain...");
      const terrain = generateTerrain(20, 20); // 20x20 area
      setCubes(terrain);
    }
  }, [cubes.length, setCubes]); 

  return (
    <>
      <div className="absolute top-4 left-4 text-white z-10 bg-black/50 p-4 rounded max-w-sm pointer-events-none">
         <h1 className="text-xl font-bold mb-2">ReactCraft</h1>
         <p className="text-sm mb-1">Move: W, A, S, D</p>
         <p className="text-sm mb-1">Jump: Space</p>
         <p className="text-sm mb-1">Build: Click</p>
         <p className="text-sm mb-1">Break: Alt + Click</p>
         <p className="text-sm mb-1">Select Block: 1-5</p>
      </div>

      <Crosshair />
      <TextureSelector />

      <Canvas shadows className="cursor-none">
        <Sky sunPosition={[100, 100, 20]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} castShadow intensity={0.8} />
        
        <Physics>
          <Player />
          <Cubes />
          <Ground />
        </Physics>
        
        <FPV />
      </Canvas>
    </>
  );
}

export default App;