import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars, PerspectiveCamera, Line } from '@react-three/drei';
import * as THREE from 'three';

const NeuralConnections = ({ count = 40 }) => {
  const group = useRef<THREE.Group>(null!);
  const lines = useMemo(() => {
    const l = [];
    for (let i = 0; i < count; i++) {
      const start = new THREE.Vector3((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
      const end = new THREE.Vector3((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
      l.push({ start, end });
    }
    return l;
  }, [count]);

  useFrame(() => {
    group.current.rotation.y += 0.001;
    group.current.rotation.z += 0.0005;
  });

  return (
    <group ref={group}>
      {lines.map((line, i) => (
        <group key={i}>
          <mesh position={line.start}>
            <sphereGeometry args={[0.02, 6, 6]} />
            <meshBasicMaterial color="#38ADA9" transparent opacity={0.6} />
          </mesh>
          <Line
            points={[line.start, line.end]}
            color="#38ADA9"
            lineWidth={0.3}
            transparent
            opacity={0.15}
          />
        </group>
      ))}
    </group>
  );
};

const SainpseSphere = () => {
  const mesh = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    mesh.current.rotation.x = Math.cos(time / 5) * 0.15;
    mesh.current.rotation.y = Math.sin(time / 3) * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <Sphere ref={mesh} args={[2.2, 100, 100]}>
        <MeshDistortMaterial
          color="#38ADA9"
          emissive="#38ADA9"
          emissiveIntensity={0.2}
          wireframe
          transparent
          opacity={0.1}
          distort={0.45}
          speed={2}
        />
      </Sphere>
      {/* Inner subtle glow core */}
      <mesh>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshBasicMaterial color="#38ADA9" transparent opacity={0.05} />
      </mesh>
    </Float>
  );
};

export const SainpseCore3D = () => {
  return (
    <div className="w-full h-full min-h-[400px]">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <ambientLight intensity={0.2} />
        <pointLight position={[5, 10, 10]} color="#38ADA9" intensity={0.5} />
        <SainpseSphere />
        <NeuralConnections count={50} />
        <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={0.5} />
      </Canvas>
    </div>
  );
};
