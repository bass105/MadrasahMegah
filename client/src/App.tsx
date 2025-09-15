import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import "@fontsource/inter";

// Import components
import Scene from "./components/3d/Scene";
import Navigation from "./components/sections/Navigation";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Programs from "./components/sections/Programs";
import Timeline from "./components/sections/Timeline";
import Facilities from "./components/sections/Facilities";
import Contact from "./components/sections/Contact";
import ScrollIndicator from "./components/ui/scroll-indicator";
import Fallback2D from "./components/Fallback2D";
import WebGLErrorBoundary from "./components/WebGLErrorBoundary";
import { detectWebGL } from "./lib/webgl-detection";

// Main App component
function App() {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Detect WebGL support on mount
    const hasWebGL = detectWebGL();
    setWebglSupported(hasWebGL);
    setIsLoading(false);
    
    console.log(`WebGL Detection Result: ${hasWebGL ? 'Supported' : 'Not Supported'}`);
  }, []);

  // Show loading state while checking WebGL
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-cyan-100">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Memuat website...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden">
      {/* Background - 3D with WebGL or 2D Fallback */}
      <div className="fixed inset-0 z-0">
        {webglSupported ? (
          <WebGLErrorBoundary>
            <Canvas
              shadows
              dpr={[1, 1.5]} // Conservative DPR for better compatibility
              camera={{
                position: [0, 5, 15],
                fov: 45,
                near: 0.1,
                far: 1000
              }}
              gl={{
                antialias: true,
                powerPreference: "low-power", // More conservative power preference
                alpha: true,
                stencil: false, // Disable stencil buffer for better compatibility
                depth: true
              }}
            >
              <color attach="background" args={["#e0f2fe"]} />
              <Suspense fallback={null}>
                <Scene />
              </Suspense>
            </Canvas>
          </WebGLErrorBoundary>
        ) : (
          <Fallback2D />
        )}
      </div>

      {/* Navigation */}
      <Navigation />
      
      {/* Page Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section id="home" className="min-h-screen">
          <Hero />
        </section>

        {/* About Section */}
        <section id="about" className="min-h-screen">
          <About />
        </section>

        {/* Programs Section */}
        <section id="programs" className="min-h-screen">
          <Programs />
        </section>

        {/* Timeline Section */}
        <section id="timeline" className="min-h-screen">
          <Timeline />
        </section>

        {/* Facilities Section */}
        <section id="facilities" className="min-h-screen">
          <Facilities />
        </section>

        {/* Contact Section */}
        <section id="contact" className="min-h-screen">
          <Contact />
        </section>
      </div>

      {/* Scroll Indicator */}
      <ScrollIndicator />
    </div>
  );
}

export default App;
