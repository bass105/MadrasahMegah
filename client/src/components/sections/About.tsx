import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BookOpen, Users, Award, Target, Heart, Star } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const values = [
    {
      icon: BookOpen,
      title: "Pendidikan Berkualitas",
      description: "Menggabungkan kurikulum nasional dengan pembelajaran agama Islam yang mendalam untuk membentuk siswa yang berpengetahuan luas."
    },
    {
      icon: Users,
      title: "Pembinaan Karakter",
      description: "Mengembangkan akhlak mulia dan kepribadian Islami yang kuat sebagai fondasi kehidupan siswa di masa depan."
    },
    {
      icon: Award,
      title: "Prestasi Unggul",
      description: "Meraih berbagai prestasi akademik dan non-akademik tingkat regional dan nasional yang membanggakan."
    },
    {
      icon: Target,
      title: "Visi Masa Depan",
      description: "Mempersiapkan generasi Muslim yang siap menghadapi tantangan zaman dengan tetap berpegang pada nilai-nilai Islam."
    },
    {
      icon: Heart,
      title: "Lingkungan Islami",
      description: "Menciptakan atmosfer sekolah yang kondusif untuk pengembangan spiritual dan intelektual siswa."
    },
    {
      icon: Star,
      title: "Fasilitas Modern",
      description: "Menyediakan sarana dan prasarana pendidikan terkini untuk mendukung proses pembelajaran yang optimal."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div ref={ref} className="min-h-screen flex items-center py-20 px-4 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-blue-50/90 to-cyan-50/95" />
      
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold luxury-text text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-6">
            Tentang Kami
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl md:text-2xl text-slate-700 max-w-4xl mx-auto leading-relaxed">
            Madrasah Aliyah AL-MANSHURIYAH adalah lembaga pendidikan Islam yang berkomitmen 
            untuk mencetak generasi Muslim yang unggul dalam iman, ilmu, dan akhlak.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-blue-100 mb-16"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold luxury-text text-slate-800 mb-6">
                Visi & Misi
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-bold text-blue-600 mb-3">VISI</h4>
                  <p className="text-slate-700 text-lg leading-relaxed">
                    Menjadi lembaga pendidikan Islam terdepan yang menghasilkan generasi Muslim 
                    yang berakhlak mulia, berilmu tinggi, dan berprestasi gemilang.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-blue-600 mb-3">MISI</h4>
                  <ul className="text-slate-700 text-lg space-y-2">
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      Menyelenggarakan pendidikan Islam yang berkualitas dan berkarakter
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      Mengembangkan potensi siswa secara optimal dan holistik
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      Menciptakan lingkungan pembelajaran yang Islami dan kondusif
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white shadow-2xl"
              >
                <div className="text-6xl font-bold luxury-text mb-4">25+</div>
                <div className="text-xl font-semibold mb-2">Tahun Pengabdian</div>
                <div className="text-blue-100">
                  Dalam dunia pendidikan Islam di Indonesia
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Values Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
              className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-blue-100 hover:border-blue-200 transition-all duration-300 group"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full mb-6 group-hover:from-blue-600 group-hover:to-cyan-600 transition-all duration-300">
                <value.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold luxury-text text-slate-800 mb-4">
                {value.title}
              </h3>
              
              <p className="text-slate-600 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 text-lg"
          >
            Lihat Program Kami
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
