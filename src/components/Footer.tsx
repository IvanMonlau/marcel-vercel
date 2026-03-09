import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#4E342E] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <div className="mb-4">
              <img 
                src="https://i.imgur.com/your-logo-url.png" // Replace with actual logo URL
                alt="Origami Express Logo" 
                className="h-16 brightness-0 invert"
              />
            </div>
            <p className="font-open-sans text-gray-300">
              Catering corporativo y eventos con diseño, sabor y puntualidad en Barcelona.
            </p>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="font-oswald text-xl text-[#AED581] mb-6 uppercase">Contacto</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#7CB342] mt-1" />
                <span className="font-open-sans text-gray-300">Carrer de l'Origami 123, Barcelona</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#7CB342]" />
                <span className="font-open-sans text-gray-300">+34 93 123 45 67</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#7CB342]" />
                <span className="font-open-sans text-gray-300">hola@origamiexpress.cat</span>
              </div>
            </div>
          </div>

          {/* Social Media Section */}
          <div>
            <h3 className="font-oswald text-xl text-[#AED581] mb-6 uppercase">Síguenos</h3>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                 className="bg-white/10 hover:bg-[#7CB342] p-3 rounded-sm transition-colors duration-200">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                 className="bg-white/10 hover:bg-[#7CB342] p-3 rounded-sm transition-colors duration-200">
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8">
          <p className="font-open-sans text-center text-gray-400">
            © {new Date().getFullYear()} Catering Origami Express. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
