/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Camera, 
  HardDrive, 
  Network, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  CreditCard, 
  CheckCircle2, 
  ChevronRight,
  Menu,
  X,
  Shield,
  Eye,
  Settings
} from "lucide-react";
import { useState } from "react";

const PRODUCTS = [
  {
    id: "cameras",
    title: "Cámaras de Seguridad",
    description: "Cámaras IP, analógicas y térmicas de alta resolución para todo tipo de ambientes.",
    icon: <Camera className="w-8 h-8" />,
    features: ["Visión Nocturna", "Resolución 4K", "Detección de Movimiento"]
  },
  {
    id: "dvr",
    title: "Sistemas DVR / NVR",
    description: "Grabadores de video digital de alto rendimiento con almacenamiento expandible.",
    icon: <HardDrive className="w-8 h-8" />,
    features: ["Acceso Remoto", "Compresión H.265+", "Soporte Multi-canal"]
  },
  {
    id: "networks",
    title: "Infraestructura de Redes",
    description: "Soluciones completas de conectividad para sistemas de vigilancia robustos.",
    icon: <Network className="w-8 h-8" />,
    features: ["Switches PoE", "Cableado Estructurado", "Enlaces Inalámbricos"]
  }
];

const SERVICES = [
  {
    title: "Venta de Equipos",
    description: "Contamos con las mejores marcas del mercado en seguridad electrónica."
  },
  {
    title: "Instalación Profesional",
    description: "Técnicos expertos garantizan el mejor ángulo y configuración para su seguridad."
  },
  {
    title: "Mantenimiento",
    description: "Servicio preventivo y correctivo para que su sistema nunca deje de grabar."
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white font-sans selection:bg-orange-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0A0A0B]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-orange-600 p-2 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tighter uppercase">
                Camaras <span className="text-orange-600">Pro</span>
              </span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-gray-400">
              <a href="#productos" className="hover:text-white transition-colors">Productos</a>
              <a href="#servicios" className="hover:text-white transition-colors">Servicios</a>
              <a href="#contacto" className="hover:text-white transition-colors">Contacto</a>
              <a 
                href="https://wa.me/51987456123" 
                className="bg-white text-black px-6 py-2 rounded-full hover:bg-orange-600 hover:text-white transition-all"
              >
                Cotizar Ahora
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-[#0A0A0B] border-b border-white/10 px-4 py-6 flex flex-col gap-4"
          >
            <a href="#productos" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Productos</a>
            <a href="#servicios" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Servicios</a>
            <a href="#contacto" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Contacto</a>
            <a href="https://wa.me/51987456123" className="bg-orange-600 text-white px-6 py-3 rounded-lg text-center font-bold">
              WhatsApp: 987 456 123
            </a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-orange-500 text-xs font-bold uppercase tracking-[0.2em] mb-6">
                <ShieldCheck className="w-4 h-4" />
                Seguridad Profesional en Cusco
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold leading-[0.9] mb-8 tracking-tighter">
                PROTEGE LO QUE MÁS <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-300">
                  VALORAS.
                </span>
              </h1>
              <p className="text-xl text-gray-400 mb-10 max-w-lg leading-relaxed">
                Expertos en venta e instalación de sistemas de video vigilancia de alta tecnología. Seguridad inteligente para tu hogar o negocio.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-orange-600 rounded-full font-bold hover:bg-orange-700 transition-all flex items-center gap-2 group">
                  Ver Catálogo <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="flex items-center gap-4 px-6 py-4 rounded-full border border-white/10 bg-white/5">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0A0A0B] bg-gray-800 flex items-center justify-center text-[10px]">
                        <CheckCircle2 className="w-4 h-4 text-orange-500" />
                      </div>
                    ))}
                  </div>
                  <span className="text-sm font-medium text-gray-300">+500 Clientes Satisfechos</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 group">
                <img 
                  src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=1000" 
                  alt="Security Camera Setup"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-transparent" />
                
                {/* Floating UI Element */}
                <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center">
                        <Eye className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Estado del Sistema</p>
                        <p className="text-sm font-bold">Monitoreo 24/7 Activo</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-green-500">Live</span>
                    </div>
                  </div>
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="h-full bg-orange-600"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="productos" className="py-24 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-xs font-bold text-orange-500 uppercase tracking-[0.4em] mb-4">Nuestro Catálogo</h2>
            <p className="text-4xl lg:text-5xl font-bold tracking-tight">EQUIPAMIENTO DE ÉLITE</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {PRODUCTS.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-[#0A0A0B] border border-white/10 hover:border-orange-600/50 transition-all group"
              >
                <div className="w-16 h-16 rounded-2xl bg-orange-600/10 flex items-center justify-center text-orange-500 mb-8 group-hover:scale-110 transition-transform">
                  {product.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{product.title}</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  {product.description}
                </p>
                <ul className="space-y-3">
                  {product.features.map(feature => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-orange-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-24 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-xs font-bold text-orange-500 uppercase tracking-[0.4em] mb-4">¿Por qué elegirnos?</h2>
              <p className="text-4xl font-bold mb-8 tracking-tight">INSTALACIÓN Y SOPORTE <br />SIN COMPROMISOS</p>
              <div className="space-y-8">
                {SERVICES.map((service, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-orange-500 font-bold">
                      0{idx + 1}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-2">{service.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-2xl bg-gray-800 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-50" alt="Tech Support" referrerPolicy="no-referrer" />
                </div>
                <div className="p-6 rounded-2xl bg-orange-600 text-white">
                  <p className="text-3xl font-bold mb-1">100%</p>
                  <p className="text-xs font-bold uppercase tracking-widest opacity-80">Garantía de Calidad</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <Settings className="w-8 h-8 text-orange-500 mb-4" />
                  <p className="font-bold mb-1">Configuración</p>
                  <p className="text-xs text-gray-400">Personalizada según su necesidad</p>
                </div>
                <div className="aspect-[3/4] rounded-2xl bg-gray-800 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-50" alt="Installation" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Info Section */}
      <section id="contacto" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Location */}
            <div className="p-10 rounded-3xl bg-white/5 border border-white/10">
              <MapPin className="w-10 h-10 text-orange-500 mb-6" />
              <h3 className="text-xl font-bold mb-4 uppercase tracking-widest">Ubicación</h3>
              <p className="text-gray-400 leading-relaxed">
                Cusco, Perú <br />
                Atención a todo el departamento y provincias.
              </p>
            </div>

            {/* Contact */}
            <div className="p-10 rounded-3xl bg-white/5 border border-white/10">
              <Phone className="w-10 h-10 text-orange-500 mb-6" />
              <h3 className="text-xl font-bold mb-4 uppercase tracking-widest">Teléfonos</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Central: 987 456 123
              </p>
              <a href="tel:987456123" className="text-orange-500 font-bold hover:underline">Llamar ahora</a>
            </div>

            {/* Payments */}
            <div className="p-10 rounded-3xl bg-white/5 border border-white/10">
              <CreditCard className="w-10 h-10 text-orange-500 mb-6" />
              <h3 className="text-xl font-bold mb-4 uppercase tracking-widest">Métodos de Pago</h3>
              <div className="flex flex-wrap gap-3">
                {["YAPE", "PLIN", "EFECTIVO"].map(method => (
                  <span key={method} className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-xs font-bold tracking-widest">
                    {method}
                  </span>
                ))}
              </div>
              <p className="mt-6 text-xs text-gray-500 leading-relaxed">
                Aceptamos transferencias y pagos directos para su comodidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-orange-600" />
            <span className="text-sm font-bold uppercase tracking-widest">
              Camaras <span className="text-orange-600">Pro</span>
            </span>
          </div>
          <p className="text-xs text-gray-500 uppercase tracking-[0.2em]">
            © 2026 Camaras Pro Cusco. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Camera className="w-5 h-5" /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><ShieldCheck className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>

      {/* Floating CTA */}
      <a 
        href="https://wa.me/51987456123"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-green-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2"
      >
        <Phone className="w-6 h-6" />
        <span className="hidden md:inline font-bold pr-2">WhatsApp</span>
      </a>
    </div>
  );
}
