/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Environment, Box, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const WindParticles = ({ count = 100 }) => {
  const points = useRef<THREE.Group>(null);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = Math.random() * 5;
      const z = (Math.random() - 0.5) * 20;
      temp.push({ x, y, z, speed: 0.05 + Math.random() * 0.1 });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    points.current.children.forEach((child, i) => {
      child.position.x += particles[i].speed;
      if (child.position.x > 10) child.position.x = -10;
    });
  });

  return (
    <group ref={points}>
      {particles.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color="#1E40AF" transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  );
};

const Building = ({ position, scale }: { position: [number, number, number], scale: [number, number, number] }) => {
  return (
    <Box position={position} args={scale}>
      <meshStandardMaterial color="#2d2d2d" metalness={0.2} roughness={0.8} />
    </Box>
  );
};

const UrbanGrid = () => {
  const buildings = useMemo(() => {
    const temp = [];
    for (let x = -3; x <= 3; x++) {
      for (let z = -3; z <= 3; z++) {
        if (Math.random() > 0.3) {
          const height = 1 + Math.random() * 4;
          temp.push({
            position: [x * 2.5, height / 2, z * 2.5] as [number, number, number],
            scale: [1.5, height, 1.5] as [number, number, number]
          });
        }
      }
    }
    return temp;
  }, []);

  return (
    <group>
      {buildings.map((b, i) => (
        <Building key={i} position={b.position} scale={b.scale} />
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
    </group>
  );
};

export const HeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [10, 10, 10], fov: 45 }}>
        <color attach="background" args={['#F1F5F9']} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <UrbanGrid />
          <WindParticles count={200} />
        </Float>

        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

export const UrbanMorphologyScene: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[400px]">
      <Canvas camera={{ position: [5, 5, 5], fov: 40 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[5, 5, 5]} />
        
        <group position={[0, -1, 0]}>
          <Box args={[2, 3, 2]} position={[0, 1.5, 0]}>
            <meshStandardMaterial color="#1E40AF" opacity={0.8} transparent />
          </Box>
          <Box args={[2.2, 0.1, 2.2]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#2d2d2d" />
          </Box>
          
          <WindParticles count={50} />
        </group>
        
        <Environment preset="warehouse" />
      </Canvas>
    </div>
  );
};
