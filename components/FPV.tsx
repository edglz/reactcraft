import React from 'react';
import { PointerLockControls } from '@react-three/drei';

export const FPV: React.FC = () => {
  return (
    <PointerLockControls
      onUnlock={() => {
        // Optional: Show pause menu
      }}
    />
  );
};