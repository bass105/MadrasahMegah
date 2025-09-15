import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Float } from "@react-three/drei";
import * as THREE from "three";
import IslamicPatterns from "./IslamicPatterns";
import SchoolBuilding from "./SchoolBuilding";
import AdvancedParticleSystem from "./AdvancedParticleSystem";
import EnhancedLighting from "./EnhancedLighting";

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
      {/* Enhanced Lighting System */}
      <EnhancedLighting />

      {/* Environment */}
      <Environment preset="sunset" />

      {/* Advanced Particle System */}
      <AdvancedParticleSystem />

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
