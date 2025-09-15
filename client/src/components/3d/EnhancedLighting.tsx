import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useHelper } from "@react-three/drei";
import * as THREE from "three";

export default function EnhancedLighting() {
  // Detect mobile/low-end devices for performance optimization
  const isLowEndDevice = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const dpr = window.devicePixelRatio || 1;
    const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const lowMemory = (navigator as any).deviceMemory && (navigator as any).deviceMemory < 4;
    return isMobile || dpr > 2 || lowMemory;
  }, []);

  // Adaptive shadow map sizes based on device capability
  const shadowMapSize = isLowEndDevice ? 1024 : 2048;
  const mainDirectionalRef = useRef<THREE.DirectionalLight>(null);
  const fillLightRef = useRef<THREE.DirectionalLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const spotLightRef = useRef<THREE.SpotLight>(null);
  const pointLight1Ref = useRef<THREE.PointLight>(null);
  const pointLight2Ref = useRef<THREE.PointLight>(null);

  // Uncomment for debugging light positions in development
  // useHelper(mainDirectionalRef, THREE.DirectionalLightHelper, 1, "red");
  // useHelper(spotLightRef, THREE.SpotLightHelper, "yellow");

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    // Dynamic main directional light movement
    if (mainDirectionalRef.current) {
      mainDirectionalRef.current.position.x = Math.sin(time * 0.1) * 15;
      mainDirectionalRef.current.position.z = Math.cos(time * 0.1) * 15;
      mainDirectionalRef.current.intensity = 1.2 + Math.sin(time * 0.3) * 0.3;
    }

    // Animated fill light
    if (fillLightRef.current) {
      fillLightRef.current.position.x = -Math.cos(time * 0.15) * 12;
      fillLightRef.current.position.y = 8 + Math.sin(time * 0.2) * 2;
      fillLightRef.current.intensity = 0.6 + Math.cos(time * 0.4) * 0.2;
    }

    // Key light animation
    if (keyLightRef.current) {
      keyLightRef.current.position.y = 10 + Math.sin(time * 0.25) * 3;
      keyLightRef.current.intensity = 0.8 + Math.sin(time * 0.5) * 0.3;
    }

    // Ambient light breathing effect
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = 0.4 + Math.sin(time * 0.6) * 0.1;
    }

    // Animated spot light
    if (spotLightRef.current) {
      spotLightRef.current.position.x = Math.cos(time * 0.3) * 8;
      spotLightRef.current.position.z = Math.sin(time * 0.3) * 8;
      spotLightRef.current.intensity = 0.8 + Math.sin(time * 0.7) * 0.4;
    }

    // Floating point lights
    if (pointLight1Ref.current) {
      pointLight1Ref.current.position.x = Math.cos(time * 0.4) * 6;
      pointLight1Ref.current.position.y = 3 + Math.sin(time * 0.5) * 2;
      pointLight1Ref.current.position.z = Math.sin(time * 0.4) * 6;
      pointLight1Ref.current.intensity = 0.5 + Math.sin(time * 0.8) * 0.3;
    }

    if (pointLight2Ref.current) {
      pointLight2Ref.current.position.x = -Math.sin(time * 0.35) * 7;
      pointLight2Ref.current.position.y = 4 + Math.cos(time * 0.6) * 2;
      pointLight2Ref.current.position.z = -Math.cos(time * 0.35) * 7;
      pointLight2Ref.current.intensity = 0.6 + Math.cos(time * 0.9) * 0.3;
    }
  });

  useEffect(() => {
    // Configure shadow mapping for better quality
    if (mainDirectionalRef.current) {
      const light = mainDirectionalRef.current;
      light.shadow.camera.near = 0.1;
      light.shadow.camera.far = 50;
      light.shadow.camera.left = -20;
      light.shadow.camera.right = 20;
      light.shadow.camera.top = 20;
      light.shadow.camera.bottom = -20;
      light.shadow.bias = -0.0001;
      light.shadow.normalBias = 0.05;
    }

    if (spotLightRef.current) {
      const light = spotLightRef.current;
      light.shadow.camera.near = 0.1;
      light.shadow.camera.far = 30;
      light.shadow.bias = -0.0001;
    }
  }, []);

  return (
    <group>
      {/* Main Directional Light - Sun/Primary Light */}
      <directionalLight
        ref={mainDirectionalRef}
        position={[12, 15, 8]}
        intensity={isLowEndDevice ? 1.0 : 1.2}
        color="#ffffff"
        castShadow
        shadow-mapSize={[shadowMapSize, shadowMapSize]}
        shadow-camera-near={0.1}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />

      {/* Fill Light - Softer secondary lighting (no shadow on low-end) */}
      <directionalLight
        ref={fillLightRef}
        position={[-10, 8, -5]}
        intensity={0.6}
        color="#e0f2fe"
        castShadow={!isLowEndDevice}
        shadow-mapSize={[shadowMapSize / 2, shadowMapSize / 2]}
      />

      {/* Key Light - Dramatic accent */}
      <directionalLight
        ref={keyLightRef}
        position={[5, 12, -8]}
        intensity={0.8}
        color="#81d4fa"
      />

      {/* Enhanced Ambient Light */}
      <ambientLight
        ref={ambientLightRef}
        intensity={0.4}
        color="#e0f2fe"
      />

      {/* Dramatic Spot Light (no shadow on low-end devices) */}
      <spotLight
        ref={spotLightRef}
        position={[0, 15, 0]}
        angle={Math.PI / 4}
        penumbra={0.5}
        intensity={isLowEndDevice ? 0.6 : 0.8}
        color="#b3e5fc"
        castShadow={!isLowEndDevice}
        shadow-mapSize={[shadowMapSize / 2, shadowMapSize / 2]}
        target-position={[0, 0, 0]}
      />

      {/* Floating Point Lights for Accent */}
      <pointLight
        ref={pointLight1Ref}
        position={[6, 3, 6]}
        intensity={0.5}
        color="#81d4fa"
        distance={12}
        decay={2}
      />

      <pointLight
        ref={pointLight2Ref}
        position={[-7, 4, -7]}
        intensity={0.6}
        color="#ffd700"
        distance={10}
        decay={2}
      />

      {/* Additional Rim Lighting */}
      <pointLight
        position={[0, -5, -15]}
        intensity={0.3}
        color="#b3e5fc"
        distance={25}
        decay={1}
      />

      <pointLight
        position={[15, 2, 0]}
        intensity={0.4}
        color="#e0f2fe"
        distance={20}
        decay={1.5}
      />

      <pointLight
        position={[-15, 2, 0]}
        intensity={0.4}
        color="#81d4fa"
        distance={20}
        decay={1.5}
      />

      {/* Subtle Ground Lighting */}
      <hemisphereLight
        args={["#e0f2fe", "#0277bd", 0.2]}
      />

      {/* Volumetric Light Effect - Directional lights for atmosphere */}
      <directionalLight
        position={[0, 20, -20]}
        intensity={0.1}
        color="#ffffff"
      />

      <directionalLight
        position={[20, 5, 20]}
        intensity={0.15}
        color="#81d4fa"
      />

      <directionalLight
        position={[-20, 5, 20]}
        intensity={0.15}
        color="#b3e5fc"
      />
    </group>
  );
}