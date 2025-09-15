import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function SchoolBuilding() {
  const buildingRef = useRef<THREE.Group>(null);
  const domeRef = useRef<THREE.Mesh>(null);
  const minaretRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (buildingRef.current) {
      // Gentle floating animation
      buildingRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
    
    if (domeRef.current) {
      // Subtle dome rotation
      domeRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  // Materials
  const buildingMaterial = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    metalness: 0.1,
    roughness: 0.3,
  });

  const domeMaterial = new THREE.MeshStandardMaterial({
    color: "#81d4fa",
    metalness: 0.6,
    roughness: 0.2,
  });

  const accentMaterial = new THREE.MeshStandardMaterial({
    color: "#ffd700",
    metalness: 0.8,
    roughness: 0.1,
  });

  const roofMaterial = new THREE.MeshStandardMaterial({
    color: "#0277bd",
    metalness: 0.4,
    roughness: 0.3,
  });

  return (
    <group ref={buildingRef} position={[0, -2, -2]} scale={0.8}>
      {/* Main Building Base */}
      <mesh material={buildingMaterial} position={[0, 1, 0]} castShadow>
        <boxGeometry args={[4, 2, 3]} />
      </mesh>

      {/* Main Dome */}
      <mesh ref={domeRef} material={domeMaterial} position={[0, 3, 0]} castShadow>
        <sphereGeometry args={[1.2, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>

      {/* Dome Crown */}
      <mesh material={accentMaterial} position={[0, 4, 0]} castShadow>
        <coneGeometry args={[0.3, 0.8, 8]} />
      </mesh>

      {/* Side Buildings */}
      <mesh material={buildingMaterial} position={[-3, 0.5, 0]} castShadow>
        <boxGeometry args={[2, 1, 2]} />
      </mesh>
      
      <mesh material={buildingMaterial} position={[3, 0.5, 0]} castShadow>
        <boxGeometry args={[2, 1, 2]} />
      </mesh>

      {/* Minarets */}
      <group ref={minaretRef}>
        {/* Left Minaret */}
        <mesh material={buildingMaterial} position={[-2.5, 2.5, -1]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 3, 8]} />
        </mesh>
        <mesh material={roofMaterial} position={[-2.5, 4.2, -1]} castShadow>
          <coneGeometry args={[0.4, 0.8, 8]} />
        </mesh>
        <mesh material={accentMaterial} position={[-2.5, 4.8, -1]} castShadow>
          <sphereGeometry args={[0.1, 8, 8]} />
        </mesh>

        {/* Right Minaret */}
        <mesh material={buildingMaterial} position={[2.5, 2.5, -1]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 3, 8]} />
        </mesh>
        <mesh material={roofMaterial} position={[2.5, 4.2, -1]} castShadow>
          <coneGeometry args={[0.4, 0.8, 8]} />
        </mesh>
        <mesh material={accentMaterial} position={[2.5, 4.8, -1]} castShadow>
          <sphereGeometry args={[0.1, 8, 8]} />
        </mesh>
      </group>

      {/* Arches and Details */}
      <group>
        {/* Front Arches */}
        <mesh material={accentMaterial} position={[0, 1, 1.5]} castShadow>
          <torusGeometry args={[0.5, 0.1, 8, 16, Math.PI]} />
        </mesh>
        <mesh material={accentMaterial} position={[-1, 1, 1.5]} castShadow>
          <torusGeometry args={[0.3, 0.08, 8, 16, Math.PI]} />
        </mesh>
        <mesh material={accentMaterial} position={[1, 1, 1.5]} castShadow>
          <torusGeometry args={[0.3, 0.08, 8, 16, Math.PI]} />
        </mesh>
      </group>

      {/* Ground Platform */}
      <mesh material={buildingMaterial} position={[0, -0.5, 0]} receiveShadow>
        <cylinderGeometry args={[5, 5, 0.2, 16]} />
      </mesh>
    </group>
  );
}
