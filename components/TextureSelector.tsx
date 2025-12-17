import React, { useEffect, useState } from 'react';
import { useStore } from '../hooks/useStore';
import { useKeyboard } from '../hooks/useKeyboard';
import { images } from '../images';
import { BlockType } from '../types';

export const TextureSelector: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const activeTexture = useStore((state) => state.texture);
  const setTexture = useStore((state) => state.setTexture);
  
  const { dirt, grass, glass, wood, log } = useKeyboard();

  useEffect(() => {
    const textures = { dirt, grass, glass, wood, log };
    const pressedTexture = Object.entries(textures).find(([k, v]) => v);
    if (pressedTexture) {
      setTexture(pressedTexture[0] as BlockType);
    }
  }, [setTexture, dirt, grass, glass, wood, log]);

  useEffect(() => {
    const visibilityTimeout = setTimeout(() => {
      setVisible(false);
    }, 2000);
    setVisible(true);
    return () => {
      clearTimeout(visibilityTimeout);
    };
  }, [activeTexture]);

  if (!visible) return null;

  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 p-2 bg-gray-900/50 rounded-lg pointer-events-none">
      {Object.entries(images).map(([k, src]) => (
        <div key={k} className={`w-12 h-12 border-4 transition-all ${k === activeTexture ? 'border-red-500' : 'border-transparent'}`}>
          <img src={src} alt={k} className="w-full h-full object-cover rendering-pixelated" />
        </div>
      ))}
    </div>
  );
};