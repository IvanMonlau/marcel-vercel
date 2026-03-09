import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onStartOrder: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStartOrder }) => {
  return (
    <section className="relative bg-[#FAF9F6] overflow-hidden">
      {/* Decorative diagonal strip */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#AED581]/10 skew-x-12 transform" />

      <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left content - Text */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="font-oswald text-[#7CB342] text-xl tracking-widest uppercase font-bold">
              Catering en Barcelona
            </div>
            
            <h1 className="font-oswald text-5xl md:text-7xl text-[#4E342E] leading-[0.95]">
              SABOR<br />
              ARTESANAL,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7CB342] to-[#558B2F]">
                SERVICIO EXPRESS
              </span>
            </h1>
            
            <p className="font-open-sans text-lg text-[#4E342E]/80 max-w-lg">
              Elevamos tu evento con nuestra gastronomía de diseño. Ingredientes frescos, presentación impecable y entrega puntual en toda Barcelona.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onStartOrder}
                className="bg-[#7CB342] hover:bg-[#8BC34A] text-white font-oswald text-lg uppercase tracking-wide 
                         px-8 py-3 shadow-[0_6px_0_#558B2F] hover:shadow-[0_4px_0_#558B2F] hover:translate-y-[2px]
                         active:shadow-none active:translate-y-[6px] transition-all duration-200
                         flex items-center gap-2"
              >
                Hacer Pedido
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button 
                className="border-2 border-[#4E342E] hover:bg-[#4E342E] hover:text-white text-[#4E342E] 
                         font-oswald text-lg uppercase tracking-wide px-8 py-3 transition-colors duration-200
                         flex items-center gap-2"
              >
                Ver Menú
              </button>
            </div>
          </motion.div>

          {/* Right content - Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-sm shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800"
                alt="Catering gourmet food spread"
                className="w-full h-auto rounded-sm"
              />
            </div>
            
            {/* Origami decorative border effect */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-[#AED581] rounded-sm" />
            <div className="absolute -bottom-4 -right-4 w-full h-full bg-[#7CB342] rounded-sm" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
