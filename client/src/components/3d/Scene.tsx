import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Float } from "@react-three/drei";
import * as THREE from "three";
import IslamicPatterns from "./IslamicPatterns";
import SchoolBuilding from "./SchoolBuilding";

export default function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle rotation animation
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.6} color="#e0f2fe" />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        color="#ffffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#81d4fa" />

      {/* Environment */}
      <Environment preset="sunset" />

      {/* Main Scene Group */}
      <group ref={groupRef}>
        {/* Islamic Patterns */}
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
          <IslamicPatterns />
        </Float>

        {/* School Building */}
        <Float speed={1} rotationIntensity={0.3} floatIntensity={0.3}>
          <SchoolBuilding />
        </Float>
      </group>

      {/* Controls */}
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableRotate={true}
        autoRotate={true}
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 3}
      />
    </>
  );
}
