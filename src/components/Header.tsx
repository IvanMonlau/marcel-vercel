import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleOpenConfigurator = () => {
    document.dispatchEvent(new CustomEvent('openConfigurator'));
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#AED581]/30 h-20">
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center">
          <img 
            src="https://i.imgur.com/your-logo-url.png" // Replace with actual logo URL
            alt="Origami Express Logo" 
            className="h-16"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#menu" className="font-oswald text-lg uppercase tracking-wide text-[#4E342E] hover:text-[#7CB342] transition-colors">
            Menú
          </a>
          <a href="#about" className="font-oswald text-lg uppercase tracking-wide text-[#4E342E] hover:text-[#7CB342] transition-colors">
            Nosotros
          </a>
          <a href="#contact" className="font-oswald text-lg uppercase tracking-wide text-[#4E342E] hover:text-[#7CB342] transition-colors">
            Contacto
          </a>
          <button 
            onClick={handleOpenConfigurator}
            className="bg-[#7CB342] hover:bg-[#8BC34A] text-white font-oswald text-lg uppercase tracking-wide 
                     px-6 py-2 shadow-[0_4px_0_#558B2F] hover:shadow-[0_2px_0_#558B2F] hover:translate-y-[2px]
                     active:shadow-none active:translate-y-[4px] transition-all duration-200"
          >
            Pedir Ahora
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#AED581]/30">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <a href="#menu" className="font-oswald text-lg uppercase tracking-wide text-[#4E342E] hover:text-[#7CB342] transition-colors">
              Menú
            </a>
            <a href="#about" className="font-oswald text-lg uppercase tracking-wide text-[#4E342E] hover:text-[#7CB342] transition-colors">
              Nosotros
            </a>
            <a href="#contact" className="font-oswald text-lg uppercase tracking-wide text-[#4E342E] hover:text-[#7CB342] transition-colors">
              Contacto
            </a>
            <button 
              onClick={handleOpenConfigurator}
              className="bg-[#7CB342] hover:bg-[#8BC34A] text-white font-oswald text-lg uppercase tracking-wide 
                       px-6 py-2 shadow-[0_4px_0_#558B2F] hover:shadow-[0_2px_0_#558B2F] hover:translate-y-[2px]
                       active:shadow-none active:translate-y-[4px] transition-all duration-200"
            >
              Pedir Ahora
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
