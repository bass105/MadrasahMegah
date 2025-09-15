import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Users, 
  Send,
  CheckCircle,
  Instagram,
  Facebook,
  Youtube
} from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: MapPin,
      title: "Alamat",
      content: "Jl. Pendidikan Raya No. 123\nKelurahan Pendidikan, Kecamatan Ilmu\nKota Pendidikan, Jawa Barat 12345",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Phone,
      title: "Telepon",
      content: "(021) 1234-5678\n(021) 8765-4321\nWhatsApp: +62 812-3456-7890",
      color: "from-emerald-500 to-teal-500"
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@ma-almanshuriyah.sch.id\nadmisi@ma-almanshuriyah.sch.id\nhumas@ma-almanshuriyah.sch.id",
      color: "from-purple-500 to-violet-500"
    },
    {
      icon: Clock,
      title: "Jam Operasional",
      content: "Senin - Jumat: 07:00 - 16:00\nSabtu: 07:00 - 12:00\nMinggu: Libur",
      color: "from-orange-500 to-red-500"
    }
  ];

  const socialMedia = [
    { icon: Instagram, name: "Instagram", handle: "@ma_almanshuriyah", color: "from-pink-500 to-rose-500" },
    { icon: Facebook, name: "Facebook", handle: "MA Al-Manshuriyah", color: "from-blue-500 to-indigo-500" },
    { icon: Youtube, name: "YouTube", handle: "MA Al-Manshuriyah Official", color: "from-red-500 to-pink-500" }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <div ref={ref} className="min-h-screen py-20 px-4 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50/95 via-blue-50/90 to-indigo-50/95" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold luxury-text text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-6">
            Hubungi Kami
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl md:text-2xl text-slate-700 max-w-4xl mx-auto leading-relaxed">
            Mari bergabung dengan keluarga besar MA AL-MANSHURIYAH dan wujudkan masa depan gemilang bersama kami
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold luxury-text text-slate-800 mb-8">
              Informasi Kontak
            </h3>

            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 * index, duration: 0.6 }}
                whileHover={{ scale: 1.02, x: 10 }}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-blue-100 hover:border-blue-200 transition-all duration-300"
              >
                <div className="flex items-start">
                  <div className={`p-3 bg-gradient-to-r ${info.color} rounded-xl mr-4 flex-shrink-0`}>
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 mb-2">{info.title}</h4>
                    <p className="text-slate-600 whitespace-pre-line leading-relaxed">
                      {info.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-blue-100"
            >
              <h4 className="font-bold text-slate-800 mb-4 flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Media Sosial
              </h4>
              <div className="space-y-3">
                {socialMedia.map((social, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="flex items-center w-full p-3 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300"
                  >
                    <div className={`p-2 bg-gradient-to-r ${social.color} rounded-lg mr-3`}>
                      <social.icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-slate-800">{social.name}</div>
                      <div className="text-sm text-slate-600">{social.handle}</div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-blue-100"
          >
            {!isSubmitted ? (
              <>
                <h3 className="text-3xl font-bold luxury-text text-slate-800 mb-8">
                  Kirim Pesan
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full p-4 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white/80"
                        placeholder="Masukkan nama lengkap"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full p-4 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white/80"
                        placeholder="nama@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Nomor Telepon
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full p-4 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white/80"
                        placeholder="08xxxxxxxxxx"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Subjek *
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full p-4 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white/80"
                      >
                        <option value="">Pilih subjek</option>
                        <option value="pendaftaran">Informasi Pendaftaran</option>
                        <option value="program">Tanya Program Studi</option>
                        <option value="fasilitas">Informasi Fasilitas</option>
                        <option value="biaya">Informasi Biaya</option>
                        <option value="lainnya">Lainnya</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Pesan *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full p-4 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white/80 resize-none"
                      placeholder="Tuliskan pesan Anda di sini..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold py-4 px-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Kirim Pesan
                  </motion.button>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.6 }}
                  className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Terima Kasih!</h3>
                <p className="text-slate-600 leading-relaxed">
                  Pesan Anda telah berhasil dikirim. Tim kami akan segera menghubungi Anda dalam waktu 1x24 jam.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-blue-100"
        >
          <h3 className="text-3xl font-bold luxury-text text-slate-800 mb-6 text-center">
            Lokasi Sekolah
          </h3>
          <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center border border-blue-200">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-blue-500 mx-auto mb-4" />
              <p className="text-lg font-semibold text-slate-700 mb-2">
                Interactive Map akan ditampilkan di sini
              </p>
              <p className="text-slate-600">
                Jl. Pendidikan Raya No. 123, Kota Pendidikan
              </p>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="text-center mt-16 pt-8 border-t border-blue-200"
        >
          <p className="text-slate-600">
            © 2024 Madrasah Aliyah AL-MANSHURIYAH. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm mt-2">
            "Terdepan dalam Pendidikan Islam, Unggul dalam Prestasi"
          </p>
        </motion.div>
      </div>
    </div>
  );
}
