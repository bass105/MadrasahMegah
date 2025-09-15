import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function IslamicPatterns() {
  const pattern1Ref = useRef<THREE.Group>(null);
  const pattern2Ref = useRef<THREE.Group>(null);
  const pattern3Ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (pattern1Ref.current) {
      pattern1Ref.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
    if (pattern2Ref.current) {
      pattern2Ref.current.rotation.z = -state.clock.elapsedTime * 0.15;
    }
    if (pattern3Ref.current) {
      pattern3Ref.current.rotation.z = state.clock.elapsedTime * 0.05;
    }
  });

  // Create geometric pattern materials
  const patternMaterial1 = new THREE.MeshStandardMaterial({
    color: "#81d4fa",
    transparent: true,
    opacity: 0.7,
    metalness: 0.5,
    roughness: 0.2,
  });

  const patternMaterial2 = new THREE.MeshStandardMaterial({
    color: "#b3e5fc",
    transparent: true,
    opacity: 0.6,
    metalness: 0.3,
    roughness: 0.3,
  });

  const patternMaterial3 = new THREE.MeshStandardMaterial({
    color: "#ffd700",
    transparent: true,
    opacity: 0.5,
    metalness: 0.8,
    roughness: 0.1,
  });

  // Create octagonal star pattern
  const createStarGeometry = () => {
    const shape = new THREE.Shape();
    const points = 8;
    const outerRadius = 1;
    const innerRadius = 0.5;

    for (let i = 0; i < points * 2; i++) {
      const angle = (i * Math.PI) / points;
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;

      if (i === 0) {
        shape.moveTo(x, y);
      } else {
        shape.lineTo(x, y);
      }
    }
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
    });
  };

  // Create hexagonal pattern
  const createHexGeometry = () => {
    const shape = new THREE.Shape();
    const points = 6;
    const radius = 0.8;

    for (let i = 0; i <= points; i++) {
      const angle = (i * Math.PI * 2) / points;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;

      if (i === 0) {
        shape.moveTo(x, y);
      } else {
        shape.lineTo(x, y);
      }
    }

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
    });
  };

  const starGeometry = createStarGeometry();
  const hexGeometry = createHexGeometry();

  return (
    <group position={[0, 0, -5]}>
      {/* Pattern Layer 1 - Large Stars */}
      <group ref={pattern1Ref}>
        <mesh geometry={starGeometry} material={patternMaterial1} position={[-3, 2, 0]} />
        <mesh geometry={starGeometry} material={patternMaterial1} position={[3, -1, 0]} />
        <mesh geometry={starGeometry} material={patternMaterial1} position={[0, 3, 1]} />
      </group>

      {/* Pattern Layer 2 - Medium Hexagons */}
      <group ref={pattern2Ref}>
        <mesh geometry={hexGeometry} material={patternMaterial2} position={[2, 1, 0.5]} />
        <mesh geometry={hexGeometry} material={patternMaterial2} position={[-2, -2, 0.5]} />
        <mesh geometry={hexGeometry} material={patternMaterial2} position={[1, -3, 1.5]} />
        <mesh geometry={hexGeometry} material={patternMaterial2} position={[-1, 1, -0.5]} />
      </group>

      {/* Pattern Layer 3 - Small Details */}
      <group ref={pattern3Ref}>
        <mesh geometry={hexGeometry} material={patternMaterial3} position={[4, 0, 2]} scale={0.5} />
        <mesh geometry={hexGeometry} material={patternMaterial3} position={[-4, 2, 2]} scale={0.5} />
        <mesh geometry={starGeometry} material={patternMaterial3} position={[0, -4, 1]} scale={0.6} />
        <mesh geometry={starGeometry} material={patternMaterial3} position={[-3, -1, -1]} scale={0.4} />
      </group>
    </group>
  );
}
