import { motion } from 'framer-motion';
import { Users, CheckCircle2, ArrowRight } from 'lucide-react';
import { PRESET_PACKS } from '../data';

interface PacksSectionProps {
  onSelectPack: (packId: string) => void;
}

const PacksSection: React.FC<PacksSectionProps> = ({ onSelectPack }) => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-oswald text-3xl md:text-4xl text-[#4E342E] mb-4">
            Packs <span className="text-[#7CB342]">Listos para llevar</span>
          </h2>
          <p className="font-open-sans text-lg text-[#4E342E]/80 max-w-2xl mx-auto">
            Soluciones completas diseñadas por nuestros expertos para hacer tu evento perfecto
          </p>
          <div className="w-24 h-1 bg-[#7CB342] mx-auto mt-6" />
        </div>

        {/* Packs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRESET_PACKS.map((pack, index) => (
            <motion.div
              key={pack.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-sm shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Pack Image */}
              <div className="relative h-48">
                <img 
                  src={pack.image}
                  alt={pack.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-[#7CB342] text-white px-4 py-2 rounded-full flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span className="font-oswald font-bold">{pack.guests} Pax</span>
                </div>
              </div>

              {/* Pack Content */}
              <div className="p-6 border-t-4 border-[#7CB342]">
                <h3 className="font-oswald text-2xl text-[#4E342E] mb-2">{pack.title}</h3>
                <div className="font-oswald text-3xl text-[#7CB342] font-bold mb-4">
                  {pack.price}€
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2 text-[#4E342E]/80">
                    <CheckCircle2 className="w-5 h-5 text-[#7CB342]" />
                    <span>Selección equilibrada de salado y dulce</span>
                  </li>
                  <li className="flex items-center gap-2 text-[#4E342E]/80">
                    <CheckCircle2 className="w-5 h-5 text-[#7CB342]" />
                    <span>Bebidas incluidas</span>
                  </li>
                  <li className="flex items-center gap-2 text-[#4E342E]/80">
                    <CheckCircle2 className="w-5 h-5 text-[#7CB342]" />
                    <span>Menaje ecológico incluido</span>
                  </li>
                </ul>

                {/* CTA Button */}
                <button 
                  onClick={() => onSelectPack(pack.id)}
                  className="w-full bg-[#4E342E] hover:bg-[#7CB342] text-white font-oswald text-lg uppercase tracking-wide 
                           py-3 px-4 rounded-sm transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  Pedir Este Pack
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PacksSection;
