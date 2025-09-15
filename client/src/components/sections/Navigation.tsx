import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useNavigation } from "@/lib/stores/useNavigation";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "Tentang", href: "#about" },
  { id: "programs", label: "Program", href: "#programs" },
  { id: "timeline", label: "Perjalanan", href: "#timeline" },
  { id: "facilities", label: "Fasilitas", href: "#facilities" },
  { id: "contact", label: "Kontak", href: "#contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { activeSection, setActiveSection } = useNavigation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string, id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Main Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/90 backdrop-blur-lg shadow-lg border-b border-blue-100"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl luxury-text">M</span>
              </div>
              <div className="hidden md:block">
                <h1 className="text-xl font-bold luxury-text text-slate-800">
                  MA AL-MANSHURIYAH
                </h1>
                <p className="text-sm text-slate-600">Excellence in Islamic Education</p>
              </div>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleNavClick(item.href, item.id)}
                  className={cn(
                    "px-4 py-2 rounded-full transition-all duration-300 font-medium",
                    activeSection === item.id
                      ? "bg-blue-500 text-white shadow-lg"
                      : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                  )}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg bg-white/80 backdrop-blur-sm shadow-lg"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: isOpen ? 1 : 0,
            height: isOpen ? "auto" : 0,
          }}
          className="md:hidden bg-white/95 backdrop-blur-lg border-t border-blue-100 overflow-hidden"
        >
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                whileHover={{ x: 10 }}
                onClick={() => handleNavClick(item.href, item.id)}
                className={cn(
                  "w-full text-left px-4 py-3 rounded-lg transition-all duration-300",
                  activeSection === item.id
                    ? "bg-blue-500 text-white"
                    : "text-slate-700 hover:bg-blue-50"
                )}
              >
                {item.label}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
        />
      )}
    </>
  );
}
