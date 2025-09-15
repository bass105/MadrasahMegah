import { useState, useRef, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, Text3D, Center, useTexture } from '@react-three/drei';
import { History, Trophy, GraduationCap, Users, BookOpen, Award, Star, Calendar } from 'lucide-react';
import * as THREE from 'three';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  category: 'founding' | 'achievement' | 'milestone' | 'expansion';
}

const timelineData: TimelineEvent[] = [
  {
    year: '1999',
    title: 'Pendirian Madrasah',
    description: 'Berdirinya Madrasah Aliyah AL-MANSHURIYAH dengan visi menjadi lembaga pendidikan Islam terdepan',
    icon: History,
    color: '#3B82F6',
    category: 'founding'
  },
  {
    year: '2003',
    title: 'Program IPA Pertama',
    description: 'Peluncuran program unggulan Ilmu Pengetahuan Alam dengan fasilitas laboratorium modern',
    icon: BookOpen,
    color: '#10B981',
    category: 'expansion'
  },
  {
    year: '2007',
    title: 'Prestasi Olimpiade Sains',
    description: 'Siswa meraih medali emas pertama dalam Olimpiade Sains Nasional bidang Matematika',
    icon: Trophy,
    color: '#F59E0B',
    category: 'achievement'
  },
  {
    year: '2012',
    title: '100 Alumni Sukses',
    description: 'Mencapai milestone 100 alumni yang berhasil masuk perguruan tinggi terkemuka',
    icon: GraduationCap,
    color: '#8B5CF6',
    category: 'milestone'
  },
  {
    year: '2015',
    title: 'Program Tahfidz',
    description: 'Pembukaan program Tahfidz Al-Quran dengan target hafalan 30 juz',
    icon: BookOpen,
    color: '#06B6D4',
    category: 'expansion'
  },
  {
    year: '2018',
    title: 'Juara Debat Arab',
    description: 'Tim debat bahasa Arab meraih juara nasional tingkat SMA se-Indonesia',
    icon: Award,
    color: '#EF4444',
    category: 'achievement'
  },
  {
    year: '2020',
    title: 'Pembelajaran Digital',
    description: 'Implementasi sistem pembelajaran digital terintegrasi selama pandemi',
    icon: Users,
    color: '#F97316',
    category: 'expansion'
  },
  {
    year: '2024',
    title: '500+ Alumni Sukses',
    description: 'Pencapaian gemilang dengan 500+ alumni yang berkarir di berbagai bidang',
    icon: Star,
    color: '#EC4899',
    category: 'milestone'
  }
];

function Timeline3DPoint({ event, index, isActive, onClick }: {
  event: TimelineEvent;
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Position along curved timeline
  const position = useMemo(() => {
    const angle = (index / (timelineData.length - 1)) * Math.PI * 2;
    const radius = 8;
    return [
      Math.cos(angle) * radius,
      Math.sin(index * 0.5) * 2,
      Math.sin(angle) * radius
    ] as [number, number, number];
  }, [index]);

  return (
    <Float
      speed={isActive ? 2 : 1}
      rotationIntensity={isActive ? 0.6 : 0.2}
      floatIntensity={isActive ? 0.8 : 0.3}
    >
      <group position={position}>
        {/* Main Timeline Point */}
        <mesh
          ref={meshRef}
          onClick={onClick}
          onPointerOver={() => document.body.style.cursor = 'pointer'}
          onPointerOut={() => document.body.style.cursor = 'auto'}
        >
          <sphereGeometry args={[isActive ? 0.8 : 0.5, 32, 32]} />
          <meshStandardMaterial
            color={event.color}
            transparent
            opacity={isActive ? 1 : 0.8}
            emissive={event.color}
            emissiveIntensity={isActive ? 0.3 : 0.1}
          />
        </mesh>

        {/* Year Label */}
        <Center position={[0, -1.5, 0]}>
          <Text3D
            font="/fonts/Inter_Bold.json"
            size={0.3}
            height={0.05}
            curveSegments={12}
          >
            {event.year}
            <meshStandardMaterial
              color={isActive ? event.color : '#64748B'}
              transparent
              opacity={isActive ? 1 : 0.7}
            />
          </Text3D>
        </Center>

        {/* Connecting Line to Center */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, Math.sqrt(position[0] * position[0] + position[2] * position[2]) * 0.3, 8]} />
          <meshStandardMaterial
            color={event.color}
            transparent
            opacity={isActive ? 0.6 : 0.3}
          />
        </mesh>

        {/* Glow Effect for Active */}
        {isActive && (
          <mesh>
            <sphereGeometry args={[1.2, 32, 32]} />
            <meshBasicMaterial
              color={event.color}
              transparent
              opacity={0.2}
            />
          </mesh>
        )}
      </group>
    </Float>
  );
}

function Timeline3DScene({ activeIndex, onEventClick }: {
  activeIndex: number;
  onEventClick: (index: number) => void;
}) {
  return (
    <>
      {/* Central Hub */}
      <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.2}>
        <mesh position={[0, 0, 0]}>
          <octahedronGeometry args={[1]} />
          <meshStandardMaterial
            color="#3B82F6"
            transparent
            opacity={0.6}
            emissive="#3B82F6"
            emissiveIntensity={0.2}
          />
        </mesh>
      </Float>

      {/* Timeline Points */}
      {timelineData.map((event, index) => (
        <Timeline3DPoint
          key={index}
          event={event}
          index={index}
          isActive={activeIndex === index}
          onClick={() => onEventClick(index)}
        />
      ))}

      {/* Ambient Particles */}
      {Array.from({ length: 20 }, (_, i) => (
        <Float
          key={i}
          speed={0.5 + i * 0.1}
          rotationIntensity={0.1}
          floatIntensity={0.3}
        >
          <mesh position={[
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 20
          ]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial
              color="#81D4FA"
              transparent
              opacity={0.4}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function Timeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const activeEvent = timelineData[activeIndex];

  const categoryColors = {
    founding: 'from-blue-500 to-blue-600',
    achievement: 'from-yellow-500 to-orange-500',
    milestone: 'from-purple-500 to-pink-500',
    expansion: 'from-green-500 to-teal-500'
  };

  return (
    <div ref={ref} className="min-h-screen py-20 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-blue-900/90 to-indigo-900/95" />
      
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <Calendar className="w-8 h-8 text-blue-400 mr-4" />
            <h2 className="text-5xl md:text-6xl font-black luxury-text text-white">
              Perjalanan
            </h2>
            <Calendar className="w-8 h-8 text-blue-400 ml-4" />
          </div>
          <p className="text-xl text-blue-200 font-medium max-w-3xl mx-auto leading-relaxed">
            Saksikan perjalanan gemilang 25+ tahun Madrasah Aliyah AL-MANSHURIYAH dalam timeline interaktif 3D
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D Timeline Scene */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-[600px] relative"
          >
            <Canvas
              camera={{ position: [15, 10, 15], fov: 45 }}
              gl={{ antialias: true, alpha: true }}
            >
              <ambientLight intensity={0.4} />
              <pointLight position={[10, 10, 10]} intensity={0.8} />
              <spotLight
                position={[0, 20, 0]}
                angle={0.3}
                penumbra={1}
                intensity={1}
                castShadow
              />
              <Timeline3DScene
                activeIndex={activeIndex}
                onEventClick={setActiveIndex}
              />
            </Canvas>

            {/* 3D Scene Overlay Controls */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-center space-x-2">
              {timelineData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeIndex === index 
                      ? 'bg-blue-400 scale-125' 
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Event Details Panel */}
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Event Card */}
            <div className={`bg-gradient-to-br ${categoryColors[activeEvent.category]} rounded-3xl p-8 shadow-2xl border border-white/20`}>
              <div className="flex items-center mb-6">
                <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm mr-4">
                  <activeEvent.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">
                    {activeEvent.year}
                  </div>
                  <div className="text-white/80 text-sm uppercase tracking-wide">
                    {activeEvent.category.replace(/([A-Z])/g, ' $1').trim()}
                  </div>
                </div>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {activeEvent.title}
              </h3>
              
              <p className="text-white/90 text-lg leading-relaxed">
                {activeEvent.description}
              </p>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <button
                onClick={() => setActiveIndex((prev) => 
                  prev === 0 ? timelineData.length - 1 : prev - 1
                )}
                className="flex items-center space-x-2 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-2xl text-white transition-all duration-300 border border-white/20"
              >
                <span>← Sebelumnya</span>
              </button>
              
              <div className="text-white/60 text-sm">
                {activeIndex + 1} / {timelineData.length}
              </div>
              
              <button
                onClick={() => setActiveIndex((prev) => 
                  prev === timelineData.length - 1 ? 0 : prev + 1
                )}
                className="flex items-center space-x-2 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-2xl text-white transition-all duration-300 border border-white/20"
              >
                <span>Berikutnya →</span>
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Total Events', value: timelineData.length },
                { label: 'Years Active', value: '25+' },
                { label: 'Major Milestones', value: timelineData.filter(e => e.category === 'milestone').length }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20"
                >
                  <div className="text-2xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-white/70 text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}