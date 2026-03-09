import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PacksSection from './components/PacksSection';
import MenuGrid from './components/MenuGrid';
import Footer from './components/Footer';
import Configurator from './components/Configurator';
import { PRESET_PACKS } from './data';

function App() {
  const [showConfigurator, setShowConfigurator] = useState(false);
  const [guests, setGuests] = useState(20);

  useEffect(() => {
    const handleOpenConfigurator = () => {
      setShowConfigurator(true);
    };

    document.addEventListener('openConfigurator', handleOpenConfigurator);
    
    return () => {
      document.removeEventListener('openConfigurator', handleOpenConfigurator);
    };
  }, []);

  const handleOpenConfigurator = () => {
    setShowConfigurator(true);
  };

  const handlePackSelect = (packId: string) => {
    const pack = PRESET_PACKS.find(p => p.id === packId);
    if (pack) {
      setGuests(pack.guests);
      setShowConfigurator(true);
    }
  };

  const closeHandler = () => {
    setShowConfigurator(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#4E342E] font-open-sans">
      <Header />
      <main>
        <Hero onStartOrder={handleOpenConfigurator} />
        <PacksSection onSelectPack={handlePackSelect} />
        <MenuGrid />
        
        {/* CTA Section to Configurator */}
        <section className="py-24 bg-[#4E342E] relative overflow-hidden">
          {/* Background pattern overlay */}
          <div className="absolute inset-0 opacity-10" 
               style={{ 
                 backgroundImage: 'url(https://www.transparenttextures.com/patterns/cubes.png)' 
               }}
          />
          
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-oswald uppercase text-white mb-6">
              ¿Buscas algo <span className="text-[#AED581]">único</span>?
            </h2>
            <p className="text-xl text-gray-300 font-open-sans mb-12">
              Personaliza cada detalle de tu catering con nuestro configurador interactivo...
            </p>
            <button 
              onClick={handleOpenConfigurator}
              className="bg-[#7CB342] hover:bg-[#8BC34A] text-white font-oswald text-2xl font-bold py-5 px-10 
                       shadow-[0_6px_0_#558B2F] hover:shadow-[0_4px_0_#558B2F] hover:translate-y-[2px]
                       active:shadow-none active:translate-y-[6px] transition-all duration-200
                       flex items-center gap-3 mx-auto"
            >
              <svg className="w-8 h-8 animate-spin-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Configurar Catering
              <svg className="w-8 h-8 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </section>
      </main>
      <Footer />
      
      {showConfigurator && (
        <Configurator initialGuests={guests} onClose={closeHandler} />
      )}
    </div>
  );
}

export default App;
