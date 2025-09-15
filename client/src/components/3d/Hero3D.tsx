import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import * as THREE from "three";

export default function Hero3D() {
  const groupRef = useRef<THREE.Group>(null);
  const textRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  // Create floating particles
  const particlesGeometry = useMemo(() => {
    const positions = new Float32Array(200 * 3);
    
    for (let i = 0; i < 200; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;     // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20; // z
    }
    
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, []);

  const particlesMaterial = useMemo(() => {
    return new THREE.PointsMaterial({
      color: "#81d4fa",
      size: 0.1,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (groupRef.current) {
      // Gentle rotation for the entire group
      groupRef.current.rotation.y = Math.sin(time * 0.1) * 0.1;
    }

    if (textRef.current) {
      // Floating animation for text
      textRef.current.position.y = Math.sin(time * 0.5) * 0.3;
      textRef.current.rotation.z = Math.sin(time * 0.3) * 0.02;
    }

    if (particlesRef.current) {
      // Animate particles
      particlesRef.current.rotation.y = time * 0.02;
      particlesRef.current.rotation.x = time * 0.01;
    }

    if (sphereRef.current) {
      // Distortion sphere animation
      sphereRef.current.rotation.x = time * 0.1;
      sphereRef.current.rotation.y = time * 0.15;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -5]}>
      {/* Background Distortion Sphere */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.2}>
        <Sphere ref={sphereRef} args={[8, 64, 64]} position={[0, 0, -10]}>
          <MeshDistortMaterial
            color="#e0f2fe"
            transparent
            opacity={0.1}
            distort={0.3}
            speed={1}
          />
        </Sphere>
      </Float>

      {/* Floating Particles */}
      <points ref={particlesRef} geometry={particlesGeometry} material={particlesMaterial} />

      {/* 3D Text Elements */}
      <group ref={textRef}>
        {/* Main Title Background Effect */}
        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
          <Text
            position={[0, 2, -2]}
            fontSize={2}
            color="#81d4fa"
            anchorX="center"
            anchorY="middle"
            font="/fonts/inter.json"
          >
            MADRASAH ALIYAH
          </Text>
        </Float>

        {/* Subtitle 3D Effect */}
        <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
          <Text
            position={[0, 0, -1]}
            fontSize={1.2}
            color="#0277bd"
            anchorX="center"
            anchorY="middle"
            font="/fonts/inter.json"
          >
            AL-MANSHURIYAH
          </Text>
        </Float>

        {/* Tagline */}
        <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.2}>
          <Text
            position={[0, -1.5, 0]}
            fontSize={0.4}
            color="#ffd700"
            anchorX="center"
            anchorY="middle"
            font="/fonts/inter.json"
          >
            Excellence in Islamic Education
          </Text>
        </Float>
      </group>

      {/* Decorative Islamic Geometric Elements */}
      <group position={[0, 0, -3]}>
        {/* Octagonal Stars */}
        <Float speed={1} rotationIntensity={0.3} floatIntensity={0.2}>
          <mesh position={[-4, 3, 1]}>
            <octahedronGeometry args={[0.3]} />
            <meshStandardMaterial
              color="#81d4fa"
              transparent
              opacity={0.7}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        </Float>

        <Float speed={1.3} rotationIntensity={0.4} floatIntensity={0.3}>
          <mesh position={[4, 2, 0.5]}>
            <octahedronGeometry args={[0.4]} />
            <meshStandardMaterial
              color="#b3e5fc"
              transparent
              opacity={0.6}
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
        </Float>

        <Float speed={0.9} rotationIntensity={0.2} floatIntensity={0.4}>
          <mesh position={[-3, -2, 1.5]}>
            <octahedronGeometry args={[0.25]} />
            <meshStandardMaterial
              color="#ffd700"
              transparent
              opacity={0.8}
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
        </Float>

        {/* Torus Elements */}
        <Float speed={1.1} rotationIntensity={0.5} floatIntensity={0.2}>
          <mesh position={[3, -1, -0.5]} rotation={[Math.PI / 4, 0, Math.PI / 3]}>
            <torusGeometry args={[0.5, 0.1, 8, 16]} />
            <meshStandardMaterial
              color="#81d4fa"
              transparent
              opacity={0.5}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        </Float>

        <Float speed={0.7} rotationIntensity={0.3} floatIntensity={0.3}>
          <mesh position={[-2, 1, -1]} rotation={[0, Math.PI / 6, Math.PI / 4]}>
            <torusGeometry args={[0.3, 0.08, 8, 16]} />
            <meshStandardMaterial
              color="#b3e5fc"
              transparent
              opacity={0.6}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
        </Float>
      </group>

      {/* Light Rays Effect */}
      <group>
        {[...Array(8)].map((_, i) => (
          <Float key={i} speed={0.5 + i * 0.1} rotationIntensity={0.1} floatIntensity={0.1}>
            <mesh
              position={[
                Math.cos((i * Math.PI * 2) / 8) * 6,
                Math.sin((i * Math.PI * 2) / 8) * 6,
                -8
              ]}
              rotation={[0, 0, (i * Math.PI * 2) / 8]}
            >
              <planeGeometry args={[0.1, 4]} />
              <meshBasicMaterial
                color="#81d4fa"
                transparent
                opacity={0.1}
                side={THREE.DoubleSide}
              />
            </mesh>
          </Float>
        ))}
      </group>

      {/* Additional Ambient Lighting */}
      <ambientLight intensity={0.2} color="#e0f2fe" />
      <pointLight position={[0, 0, 2]} intensity={0.5} color="#81d4fa" />
    </group>
  );
}
