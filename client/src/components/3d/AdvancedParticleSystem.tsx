import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface ParticleData {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  rotation: THREE.Vector3;
  rotationSpeed: THREE.Vector3;
  scale: number;
  life: number;
  maxLife: number;
  color: THREE.Color;
  opacity: number;
}

export default function AdvancedParticleSystem() {
  const particlesRef = useRef<THREE.Points>(null);
  const sparklesRef = useRef<THREE.Group>(null);
  const lightOrbsRef = useRef<THREE.Group>(null);
  
  // Advanced particle system with Islamic geometric shapes
  const particleCount = 150;

  // Precompute random values for stable renders (avoid Math.random in JSX)
  const geometricShapeData = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      basePosition: [
        Math.cos((i * Math.PI * 2) / 8) * 12,
        0,
        Math.sin((i * Math.PI * 2) / 8) * 12,
      ] as [number, number, number],
      randomOffset: [
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4,
      ] as [number, number, number],
      rotation: [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI,
      ] as [number, number, number],
      shapeType: i % 3,
    }));
  }, []);

  // Precompute colors to avoid repeated allocations
  const orbColors = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => 
      new THREE.Color().setHSL(0.55 + (i * 0.05), 0.9, 0.7)
    );
  }, []);
  
  // Create particle data
  const particleData = useMemo(() => {
    const data: ParticleData[] = [];
    
    for (let i = 0; i < particleCount; i++) {
      data.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 40,
          (Math.random() - 0.5) * 30,
          (Math.random() - 0.5) * 30
        ),
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.01,
          (Math.random() - 0.5) * 0.02
        ),
        rotation: new THREE.Vector3(
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2
        ),
        rotationSpeed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02
        ),
        scale: 0.3 + Math.random() * 0.7,
        life: Math.random() * 1000,
        maxLife: 1000 + Math.random() * 500,
        color: new THREE.Color().setHSL(
          0.55 + Math.random() * 0.1, // Blue hues
          0.7 + Math.random() * 0.3,
          0.5 + Math.random() * 0.3
        ),
        opacity: 0.1 + Math.random() * 0.3
      });
    }
    
    return data;
  }, []);

  // Create geometry for floating particles
  const particleGeometry = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    
    particleData.forEach((particle, i) => {
      positions[i * 3] = particle.position.x;
      positions[i * 3 + 1] = particle.position.y;
      positions[i * 3 + 2] = particle.position.z;
      
      colors[i * 3] = particle.color.r;
      colors[i * 3 + 1] = particle.color.g;
      colors[i * 3 + 2] = particle.color.b;
      
      sizes[i] = particle.scale;
    });
    
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    return geometry;
  }, [particleData]);

  const particleMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) }
      },
      vertexShader: `
        attribute float size;
        attribute vec3 color;
        
        uniform float uTime;
        uniform float uPixelRatio;
        
        varying vec3 vColor;
        varying float vAlpha;
        
        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          
          // Add some wave motion
          modelPosition.y += sin(uTime + modelPosition.x * 0.5) * 0.2;
          modelPosition.x += cos(uTime + modelPosition.z * 0.5) * 0.1;
          
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectedPosition = projectionMatrix * viewPosition;
          
          gl_Position = projectedPosition;
          gl_PointSize = clamp(size * uPixelRatio * 100.0 / -viewPosition.z, 5.0, 50.0);
          
          vColor = color;
          vAlpha = 0.3 + 0.2 * sin(uTime * 2.0 + position.x);
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        
        void main() {
          // Create a soft circular particle
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float strength = 1.0 - distanceToCenter * 2.0;
          strength = max(0.0, strength);
          
          // Add some sparkle effect
          float sparkle = step(0.9, strength);
          strength = mix(strength * 0.3, 1.0, sparkle);
          
          vec3 color = mix(vColor, vec3(1.0), sparkle * 0.5);
          
          gl_FragColor = vec4(color, strength * vAlpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, []);

  // Update particles
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    // Update shader uniforms
    if (particleMaterial.uniforms.uTime) {
      particleMaterial.uniforms.uTime.value = time;
    }
    
    // Update particle positions
    if (particlesRef.current && particlesRef.current.geometry) {
      const positions = particlesRef.current.geometry.attributes.position;
      const colors = particlesRef.current.geometry.attributes.color;
      
      particleData.forEach((particle, i) => {
        // Update life
        particle.life += 1;
        if (particle.life > particle.maxLife) {
          particle.life = 0;
          // Respawn particle
          particle.position.set(
            (Math.random() - 0.5) * 40,
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 30
          );
        }
        
        // Update position
        particle.position.add(particle.velocity);
        particle.rotation.add(particle.rotationSpeed);
        
        // Boundary checks
        if (Math.abs(particle.position.x) > 20) particle.velocity.x *= -1;
        if (Math.abs(particle.position.y) > 15) particle.velocity.y *= -1;
        if (Math.abs(particle.position.z) > 15) particle.velocity.z *= -1;
        
        // Update buffer attributes
        positions.setXYZ(i, particle.position.x, particle.position.y, particle.position.z);
        
        // Animate colors
        const hue = 0.55 + 0.1 * Math.sin(time * 0.5 + i * 0.1);
        particle.color.setHSL(hue, 0.8, 0.6);
        colors.setXYZ(i, particle.color.r, particle.color.g, particle.color.b);
      });
      
      positions.needsUpdate = true;
      colors.needsUpdate = true;
    }
    
    // Animate light orbs
    if (lightOrbsRef.current) {
      lightOrbsRef.current.rotation.y = time * 0.1;
      lightOrbsRef.current.rotation.x = Math.sin(time * 0.3) * 0.1;
    }
    
    // Animate sparkles
    if (sparklesRef.current) {
      sparklesRef.current.rotation.z = time * 0.05;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Advanced Particle System */}
      <points
        ref={particlesRef}
        geometry={particleGeometry}
        material={particleMaterial}
      />
      
      {/* Floating Light Orbs */}
      <group ref={lightOrbsRef}>
        {Array.from({ length: 12 }, (_, i) => (
          <Float
            key={`orb-${i}`}
            speed={1 + i * 0.1}
            rotationIntensity={0.2}
            floatIntensity={0.3}
          >
            <mesh
              position={[
                Math.cos((i * Math.PI * 2) / 12) * (8 + Math.sin(i) * 3),
                Math.sin((i * Math.PI) / 6) * 5,
                Math.sin((i * Math.PI * 2) / 12) * (8 + Math.cos(i) * 3),
              ]}
            >
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshBasicMaterial
                color={orbColors[i]}
                transparent
                opacity={0.6}
              />
            </mesh>
          </Float>
        ))}
      </group>
      
      {/* Enhanced Sparkles */}
      <group ref={sparklesRef}>
        <Sparkles
          count={200}
          scale={[30, 20, 30]}
          size={2}
          speed={0.4}
          opacity={0.6}
          color="#81d4fa"
        />
        <Sparkles
          count={100}
          scale={[25, 15, 25]}
          size={3}
          speed={0.2}
          opacity={0.4}
          color="#ffd700"
        />
      </group>
      
      {/* Floating Islamic Geometric Shapes */}
      {geometricShapeData.map((shape, i) => (
        <Float
          key={`geo-${i}`}
          speed={0.8 + i * 0.1}
          rotationIntensity={0.4}
          floatIntensity={0.2}
        >
          <mesh
            position={[
              shape.basePosition[0] + shape.randomOffset[0],
              shape.basePosition[1] + shape.randomOffset[1],
              shape.basePosition[2] + shape.randomOffset[2],
            ]}
            rotation={shape.rotation}
          >
            {shape.shapeType === 0 ? (
              <octahedronGeometry args={[0.4]} />
            ) : shape.shapeType === 1 ? (
              <tetrahedronGeometry args={[0.5]} />
            ) : (
              <icosahedronGeometry args={[0.3]} />
            )}
            <meshStandardMaterial
              color={new THREE.Color().setHSL(0.55 + (i * 0.08), 0.7, 0.6)}
              transparent
              opacity={0.3}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        </Float>
      ))}
      
      {/* Dynamic Light Rays */}
      <group rotation={[0, 0, 0]}>
        {Array.from({ length: 16 }, (_, i) => (
          <Float
            key={`ray-${i}`}
            speed={0.3 + i * 0.05}
            rotationIntensity={0.1}
            floatIntensity={0.1}
          >
            <mesh
              position={[
                Math.cos((i * Math.PI * 2) / 16) * 15,
                0,
                Math.sin((i * Math.PI * 2) / 16) * 15,
              ]}
              rotation={[0, (i * Math.PI * 2) / 16, 0]}
            >
              <planeGeometry args={[0.05, 6]} />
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
    </group>
  );
}