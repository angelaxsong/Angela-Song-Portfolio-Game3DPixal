
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

// Define aliases for Three.js intrinsic elements to resolve TypeScript/JSX namespace issues
const Group = 'group' as any;
const Mesh = 'mesh' as any;
const BoxGeometry = 'boxGeometry' as any;
const MeshStandardMaterial = 'meshStandardMaterial' as any;
const AmbientLight = 'ambientLight' as any;
const PointLight = 'pointLight' as any;
const SpotLight = 'spotLight' as any;

interface FloatingPixelsProps {
  paused?: boolean;
  enableRotation?: boolean;
}

const FloatingPixels: React.FC<FloatingPixelsProps> = ({ paused = false, enableRotation = true }) => {
  const meshRef = useRef<THREE.Group>(null!);
  
  // Create a grid of cubes to simulate a pixelated 3D object
  const positions = useMemo(() => {
    const pos = [];
    for (let x = -2; x <= 2; x++) {
      for (let y = -2; y <= 2; y++) {
        for (let z = -2; z <= 2; z++) {
          if (Math.random() > 0.6) pos.push([x * 0.5, y * 0.5, z * 0.5]);
        }
      }
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (meshRef.current && !paused && enableRotation) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x += 0.003;
    }
  });

  return (
    <Group ref={meshRef}>
      {positions.map((pos, i) => (
        <Mesh key={i} position={pos as [number, number, number]}>
          <BoxGeometry args={[0.4, 0.4, 0.4]} />
          <MeshStandardMaterial color="white" emissive="white" emissiveIntensity={0.2} />
        </Mesh>
      ))}
    </Group>
  );
};

interface ThreeSceneProps {
  paused?: boolean;
  enableRotation?: boolean;
}

export const ThreeScene: React.FC<ThreeSceneProps> = ({ paused = false, enableRotation = true }) => {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} style={{ background: 'transparent' }}>
      <AmbientLight intensity={0.5} />
      <PointLight position={[10, 10, 10]} />
      <SpotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} />
      
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <FloatingPixels paused={paused} enableRotation={enableRotation} />
      </Float>

      <Environment preset="city" />
    </Canvas>
  );
};
