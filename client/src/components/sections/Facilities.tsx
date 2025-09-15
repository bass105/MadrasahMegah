import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  Building, 
  BookOpen, 
  Laptop, 
  Microscope, 
  Music, 
  Dumbbell,
  Users,
  Wifi,
  Car,
  Utensils
} from "lucide-react";

export default function Facilities() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedFacility, setSelectedFacility] = useState(0);

  const facilities = [
    {
      icon: Building,
      title: "Gedung Utama",
      description: "Bangunan megah berlantai 4 dengan arsitektur Islami modern yang nyaman dan representatif.",
      features: ["30 Ruang Kelas Ber-AC", "Aula Serbaguna 500 Orang", "Ruang Guru & Staff", "Ruang Kepala Sekolah"],
      image: "🏛️",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: BookOpen,
      title: "Perpustakaan Digital",
      description: "Perpustakaan modern dengan koleksi buku fisik dan digital yang lengkap serta ruang baca yang nyaman.",
      features: ["20.000+ Buku Koleksi", "E-Library System", "Ruang Baca Sunyi", "Internet Corner"],
      image: "📚",
      color: "from-emerald-500 to-teal-500"
    },
    {
      icon: Laptop,
      title: "Laboratorium Komputer",
      description: "Lab komputer dengan spesifikasi tinggi dan software terkini untuk mendukung pembelajaran TIK.",
      features: ["40 Unit PC Modern", "Software Programming", "Internet High Speed", "Proyektor Smart"],
      image: "💻",
      color: "from-purple-500 to-violet-500"
    },
    {
      icon: Microscope,
      title: "Laboratorium IPA",
      description: "Lab Fisika, Kimia, dan Biologi dengan peralatan lengkap dan standar keamanan tinggi.",
      features: ["Lab Fisika Modern", "Lab Kimia Lengkap", "Lab Biologi", "Alat Praktikum Canggih"],
      image: "🔬",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Music,
      title: "Studio Multimedia",
      description: "Studio produksi multimedia untuk pengembangan kreativitas siswa di bidang audio visual.",
      features: ["Recording Studio", "Video Editing Suite", "Photography Corner", "Broadcasting Room"],
      image: "🎵",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: Dumbbell,
      title: "Fasilitas Olahraga",
      description: "Kompleks olahraga lengkap untuk mengembangkan fisik dan mental siswa yang sehat.",
      features: ["Lapangan Futsal", "Lapangan Basket", "Ruang Fitness", "Hall Badminton"],
      image: "🏃‍♂️",
      color: "from-indigo-500 to-blue-500"
    }
  ];

  const supportFacilities = [
    { icon: Wifi, name: "WiFi Campus", desc: "Internet cepat di seluruh area" },
    { icon: Car, name: "Area Parkir", desc: "Parkir luas dan aman" },
    { icon: Utensils, name: "Kantin Halal", desc: "Makanan bergizi dan halal" },
    { icon: Users, name: "Musholla", desc: "Tempat ibadah yang nyaman" }
  ];

  return (
    <div ref={ref} className="min-h-screen py-20 px-4 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/95 via-purple-50/90 to-pink-50/95" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold luxury-text text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-pink-600 mb-6">
            Fasilitas Modern
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-pink-500 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl md:text-2xl text-slate-700 max-w-4xl mx-auto leading-relaxed">
            Fasilitas pembelajaran terdepan untuk mendukung pengembangan potensi siswa secara optimal
          </p>
        </motion.div>

        {/* Main Facilities Showcase */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {/* Facility Navigation */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-1"
          >
            <h3 className="text-2xl font-bold luxury-text text-slate-800 mb-6">
              Jelajahi Fasilitas
            </h3>
            <div className="space-y-3">
              {facilities.map((facility, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02, x: 10 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedFacility(index)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 ${
                    selectedFacility === index
                      ? 'bg-white shadow-lg border-l-4 border-indigo-500'
                      : 'bg-white/60 hover:bg-white/80'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${facility.color} mr-4`}>
                      <facility.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800">{facility.title}</div>
                      <div className="text-sm text-slate-600 truncate">{facility.description}</div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Facility Details */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-indigo-100 h-full">
              <motion.div
                key={selectedFacility}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Facility Header */}
                <div className="flex items-center mb-6">
                  <div className="text-6xl mr-6">
                    {facilities[selectedFacility].image}
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold luxury-text text-slate-800 mb-2">
                      {facilities[selectedFacility].title}
                    </h3>
                    <p className="text-lg text-slate-600">
                      {facilities[selectedFacility].description}
                    </p>
                  </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {facilities[selectedFacility].features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="flex items-center p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100"
                    >
                      <div className={`w-3 h-3 bg-gradient-to-r ${facilities[selectedFacility].color} rounded-full mr-3`} />
                      <span className="text-slate-700 font-medium">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Support Facilities */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold luxury-text text-center text-slate-800 mb-12">
            Fasilitas Pendukung
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportFacilities.map((support, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-indigo-100 text-center group hover:border-indigo-200 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <support.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-slate-800 mb-2">{support.name}</h4>
                <p className="text-sm text-slate-600">{support.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Virtual Tour CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-center bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl p-12 text-white shadow-2xl"
        >
          <h3 className="text-3xl md:text-4xl font-bold luxury-text mb-6">
            Ingin Melihat Lebih Dekat?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Kunjungi sekolah kami untuk melihat langsung fasilitas yang menakjubkan ini
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-indigo-600 font-bold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              Jadwalkan Kunjungan
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-indigo-600 transition-all duration-300"
            >
              Hubungi Kami
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
