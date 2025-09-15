import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Fallback2D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Animated geometric shapes
  const shapes = [
    { x: 10, y: 20, size: 60, delay: 0 },
    { x: 80, y: 30, size: 40, delay: 0.5 },
    { x: 20, y: 70, size: 50, delay: 1 },
    { x: 85, y: 80, size: 35, delay: 1.5 },
    { x: 60, y: 15, size: 45, delay: 2 },
    { x: 40, y: 50, size: 55, delay: 2.5 },
  ];

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Main Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-blue-100 to-cyan-100" />
      
      {/* Animated Background Pattern */}
      <div className="absolute inset-0">
        {/* Large Background Circles */}
        <div className="absolute inset-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
            animate={{ 
              opacity: 0.1, 
              scale: 1, 
              rotate: 360 
            }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-blue-300 to-cyan-300"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 180 }}
            animate={{ 
              opacity: 0.08, 
              scale: 1, 
              rotate: -180 
            }}
            transition={{ 
              duration: 25, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-to-r from-indigo-300 to-blue-300"
          />
        </div>

        {/* Floating Islamic Geometric Shapes */}
        {shapes.map((shape, index) => (
          <motion.div
            key={index}
            initial={{ 
              opacity: 0, 
              y: 100, 
              rotate: 0,
              scale: 0 
            }}
            animate={{ 
              opacity: [0.1, 0.3, 0.1],
              y: [-20, 20, -20],
              rotate: 360,
              scale: 1 
            }}
            transition={{ 
              duration: 8 + index,
              repeat: Infinity,
              delay: shape.delay,
              ease: "easeInOut" 
            }}
            className="absolute pointer-events-none"
            style={{ 
              left: `${shape.x}%`, 
              top: `${shape.y}%`,
              width: `${shape.size}px`,
              height: `${shape.size}px`
            }}
          >
            {/* Octagonal Star Shape */}
            <div 
              className="w-full h-full bg-gradient-to-r from-blue-400/20 to-cyan-400/20 backdrop-blur-sm border border-blue-300/30"
              style={{
                clipPath: `polygon(
                  30% 0%, 70% 0%, 100% 30%, 100% 70%, 
                  70% 100%, 30% 100%, 0% 70%, 0% 30%
                )`
              }}
            />
          </motion.div>
        ))}

        {/* Floating Hexagonal Patterns */}
        {Array.from({ length: 8 }, (_, i) => (
          <motion.div
            key={`hex-${i}`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0.05, 0.15, 0.05],
              scale: [0.8, 1.2, 0.8],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 12 + i * 2,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut" 
            }}
            className="absolute pointer-events-none w-16 h-16"
            style={{ 
              left: `${Math.random() * 90}%`, 
              top: `${Math.random() * 90}%`,
            }}
          >
            <div 
              className="w-full h-full bg-gradient-to-r from-gold-400/20 to-yellow-400/20 backdrop-blur-sm border border-gold-300/30"
              style={{
                clipPath: `polygon(
                  25% 0%, 75% 0%, 100% 50%, 75% 100%, 
                  25% 100%, 0% 50%
                )`
              }}
            />
          </motion.div>
        ))}

        {/* Subtle Grid Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* 2D Fallback Notice */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute top-6 left-1/2 transform -translate-x-1/2 z-50"
      >
        <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-blue-200">
          <p className="text-sm text-slate-600 text-center flex items-center">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
            Website 3D memerlukan WebGL - Anda melihat versi 2D yang dioptimalkan
          </p>
        </div>
      </motion.div>

      {/* Animated Light Rays */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 6 }, (_, i) => (
          <motion.div
            key={`ray-${i}`}
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ 
              opacity: [0, 0.1, 0],
              scaleY: [0, 1, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              delay: i * 0.7,
              ease: "easeInOut" 
            }}
            className="absolute w-1 bg-gradient-to-t from-transparent via-blue-300/30 to-transparent"
            style={{
              left: `${10 + i * 15}%`,
              top: '20%',
              height: '60%',
              transformOrigin: 'bottom center'
            }}
          />
        ))}
      </div>

      {/* Pulsing Ambient Light Effect */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: [0.02, 0.08, 0.02],
        }}
        transition={{ 
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut" 
        }}
        className="absolute inset-0 bg-gradient-radial from-blue-300/20 via-transparent to-transparent"
        style={{
          background: `radial-gradient(
            circle at 50% 50%,
            rgba(129, 212, 250, 0.1) 0%,
            rgba(129, 212, 250, 0.05) 30%,
            transparent 60%
          )`
        }}
      />
    </div>
  );
}