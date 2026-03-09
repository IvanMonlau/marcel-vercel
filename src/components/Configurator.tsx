import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  X, Users, Filter, CheckCircle2, Plus, Minus, Calendar, Clock, 
  ChevronRight, ChevronLeft, Settings, Info 
} from 'lucide-react';
import { MENU_ITEMS } from '../data';
import type { Allergen } from '../data';

interface ConfiguratorProps {
  initialGuests: number;
  onClose: () => void;
}

const Configurator: React.FC<ConfiguratorProps> = ({ initialGuests, onClose }) => {
  const [step, setStep] = useState(1);
  const [guests, setGuests] = useState(initialGuests);
  const [activeAllergenFilters, setActiveAllergenFilters] = useState<Allergen[]>([]);
  const [selectedItems, setSelectedItems] = useState<{ [key: string]: number }>({});
  const [logistics, setLogistics] = useState({
    date: '',
    time: '',
    setupService: false,
    compostableTableware: true,
    notes: ''
  });

  // Step 1: Guests and Allergens
  const handleGuestChange = (delta: number) => {
    const newGuests = Math.max(1, guests + delta);
    setGuests(newGuests);
  };

  const toggleAllergenFilter = (allergen: Allergen) => {
    setActiveAllergenFilters(prev => 
      prev.includes(allergen) 
        ? prev.filter(a => a !== allergen) 
        : [...prev, allergen]
    );
  };

  // Step 2-4: Product Selection
  const handleItemQuantityChange = (itemId: string, delta: number) => {
    setSelectedItems(prev => {
      const currentQuantity = prev[itemId] || 0;
      const newQuantity = Math.max(0, currentQuantity + delta);
      if (newQuantity === 0) {
        const { [itemId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: newQuantity };
    });
  };

  // Step 5: Logistics
  const handleLogisticsChange = (field: keyof typeof logistics, value: any) => {
    setLogistics(prev => ({ ...prev, [field]: value }));
  };

  // Navigation
  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleConfirm = () => {
    setStep(6);
  };

  // Filter menu items by allergens
  const filteredMenuItems = MENU_ITEMS.filter(item => 
    !activeAllergenFilters.some(filter => item.allergens.includes(filter))
  );

  // Calculate total price
  const calculateTotal = () => {
    let total = 0;
    Object.entries(selectedItems).forEach(([itemId, quantity]) => {
      const item = MENU_ITEMS.find(i => i.id === itemId);
      if (item) {
        total += item.price * quantity;
      }
    });
    if (logistics.setupService) {
      total += 45;
    }
    return total;
  };

  // Recommendation banner logic
  const getRecommendation = () => {
    const hasSavory = Object.keys(selectedItems).some(itemId => {
      const item = MENU_ITEMS.find(i => i.id === itemId);
      return item?.category === 'savory';
    });
    const hasSweet = Object.keys(selectedItems).some(itemId => {
      const item = MENU_ITEMS.find(i => i.id === itemId);
      return item?.category === 'sweet';
    });
    const hasDrink = Object.keys(selectedItems).some(itemId => {
      const item = MENU_ITEMS.find(i => i.id === itemId);
      return item?.category === 'drink';
    });

    if (!hasSavory && !hasSweet && !hasDrink) {
      return "Añade platos para ver nuestra recomendación.";
    }

    if (hasSavory && !hasSweet) {
      return "Parece un Lunch o Comida ligera.";
    }

    if (!hasSavory && hasSweet) {
      return "Perfecto para una Merienda o Desayuno dulce.";
    }

    return "Un Catering equilibrado, ideal para Coffee Break completo.";
  };

  // Render step content
  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="max-w-xl mx-auto">
            <h2 className="font-oswald text-3xl text-[#4E342E] mb-8">¿Para cuántas personas?</h2>
            
            {/* Guests Input */}
            <div className="flex items-center gap-4 mb-12">
              <button 
                onClick={() => handleGuestChange(-5)}
                className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center 
                         font-oswald text-xl transition-colors"
              >
                <Minus className="w-6 h-6" />
              </button>
              <input 
                type="number" 
                value={guests}
                onChange={(e) => setGuests(Math.max(1, parseInt(e.target.value) || 1))}
                className="text-4xl font-oswald text-center w-32 border-none bg-transparent"
              />
              <button 
                onClick={() => handleGuestChange(5)}
                className="w-12 h-12 bg-[#7CB342] hover:bg-[#8BC34A] rounded-full flex items-center justify-center 
                         font-oswald text-xl text-white transition-colors"
              >
                <Plus className="w-6 h-6" />
              </button>
            </div>

            {/* Allergen Filters */}
            <div className="bg-white rounded-sm border border-gray-200 p-6">
              <h3 className="font-oswald text-xl text-[#4E342E] mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filtro de Alérgenos
              </h3>
              <p className="font-open-sans text-gray-500 mb-6">
                Selecciona los alérgenos que quieres EVITAR
              </p>
              <div className="flex flex-wrap gap-3">
                {(['gluten', 'lactose', 'nuts', 'vegetarian', 'vegan'] as Allergen[]).map(allergen => (
                  <button
                    key={allergen}
                    onClick={() => toggleAllergenFilter(allergen)}
                    className={`px-4 py-2 rounded-full border-2 transition-all duration-200 
                      ${activeAllergenFilters.includes(allergen) 
                        ? 'bg-red-500 border-red-500 text-white shadow-md' 
                        : 'bg-white border-gray-300 text-gray-400'
                      }`}
                  >
                    {allergen}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            {/* Recommendation Banner */}
            <div className="bg-[#4E342E] text-white p-4 rounded-sm mb-8 flex items-start gap-3">
              <Info className="w-6 h-6 text-[#AED581] mt-1 flex-shrink-0" />
              <p className="font-open-sans">{getRecommendation()}</p>
            </div>

            <h2 className="font-oswald text-3xl text-[#4E342E] mb-8">Selección Salada</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMenuItems.filter(item => item.category === 'savory').map(item => (
                <ProductCard 
                  key={item.id}
                  item={item}
                  quantity={selectedItems[item.id] || 0}
                  onQuantityChange={handleItemQuantityChange}
                />
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            {/* Recommendation Banner */}
            <div className="bg-[#4E342E] text-white p-4 rounded-sm mb-8 flex items-start gap-3">
              <Info className="w-6 h-6 text-[#AED581] mt-1 flex-shrink-0" />
              <p className="font-open-sans">{getRecommendation()}</p>
            </div>

            <h2 className="font-oswald text-3xl text-[#4E342E] mb-8">Selección Dulce</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMenuItems.filter(item => item.category === 'sweet').map(item => (
                <ProductCard 
                  key={item.id}
                  item={item}
                  quantity={selectedItems[item.id] || 0}
                  onQuantityChange={handleItemQuantityChange}
                />
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            {/* Recommendation Banner */}
            <div className="bg-[#4E342E] text-white p-4 rounded-sm mb-8 flex items-start gap-3">
              <Info className="w-6 h-6 text-[#AED581] mt-1 flex-shrink-0" />
              <p className="font-open-sans">{getRecommendation()}</p>
            </div>

            <h2 className="font-oswald text-3xl text-[#4E342E] mb-8">Bebidas y Café</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMenuItems.filter(item => item.category === 'drink').map(item => (
                <ProductCard 
                  key={item.id}
                  item={item}
                  quantity={selectedItems[item.id] || 0}
                  onQuantityChange={handleItemQuantityChange}
                />
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="max-w-2xl mx-auto">
            <h2 className="font-oswald text-3xl text-[#4E342E] mb-8">Detalles de Entrega</h2>
            
            <div className="bg-white rounded-sm border-t-4 border-[#7CB342] p-6">
              {/* Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block font-oswald text-lg mb-2">Fecha</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input 
                      type="date"
                      value={logistics.date}
                      onChange={(e) => handleLogisticsChange('date', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-sm 
                               focus:outline-none focus:border-[#7CB342] transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-oswald text-lg mb-2">Hora</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input 
                      type="time"
                      value={logistics.time}
                      onChange={(e) => handleLogisticsChange('time', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-sm 
                               focus:outline-none focus:border-[#7CB342] transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Services */}
              <div className="space-y-4 mb-8">
                <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-sm hover:bg-gray-50 cursor-pointer transition-colors">
                  <input 
                    type="checkbox"
                    checked={logistics.setupService}
                    onChange={(e) => handleLogisticsChange('setupService', e.target.checked)}
                    className="w-5 h-5 text-[#7CB342] rounded"
                  />
                  <div>
                    <div className="font-oswald font-bold">Montaje Profesional (+45€)</div>
                    <div className="font-open-sans text-sm text-gray-500">
                      Nuestro equipo monta la mesa, dispone la comida y decora el espacio.
                    </div>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-sm hover:bg-gray-50 cursor-pointer transition-colors">
                  <input 
                    type="checkbox"
                    checked={logistics.compostableTableware}
                    onChange={(e) => handleLogisticsChange('compostableTableware', e.target.checked)}
                    className="w-5 h-5 text-[#7CB342] rounded"
                  />
                  <div>
                    <div className="font-oswald font-bold">Menaje Compostable (Incluido)</div>
                    <div className="font-open-sans text-sm text-gray-500">
                      Incluir platos, vasos y servilletas de material biodegradable.
                    </div>
                  </div>
                </label>
              </div>

              {/* Notes */}
              <div>
                <label className="block font-oswald text-lg mb-2">Notas Adicionales</label>
                <textarea 
                  value={logistics.notes}
                  onChange={(e) => handleLogisticsChange('notes', e.target.value)}
                  placeholder="Instrucciones de aparcamiento, alergias específicas no listadas..."
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-sm h-24
                           focus:outline-none focus:border-[#7CB342] transition-colors
                           font-open-sans"
                />
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 bg-[#7CB342] rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
              <CheckCircle2 className="w-10 h-10 text-white" />
            </div>
            <h2 className="font-oswald text-4xl text-[#4E342E] mb-4">¡Todo Listo!</h2>
            <p className="font-open-sans text-lg text-[#4E342E]/80 mb-12">
              Hemos recibido tu configuración. Un gestor te contactará en menos de 2 horas...
            </p>
            <button 
              onClick={onClose}
              className="bg-[#4E342E] hover:bg-[#5D4037] text-white font-oswald text-lg uppercase tracking-wide 
                       px-8 py-3 rounded-sm transition-colors duration-200"
            >
              Volver al Inicio
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  // Render sidebar summary
  const renderSidebarSummary = () => {
    if (step === 6) return null;

    return (
      <div className="hidden lg:block w-96 bg-white border-l border-gray-200 shadow-[-4px_0_20px_rgba(0,0,0,0.05)]">
        <div className="p-6">
          <h3 className="font-oswald text-xl uppercase text-[#4E342E] mb-6 border-b border-[#AED581] pb-2">
            Tu Catering
          </h3>

          <div className="mb-6">
            <div className="font-oswald font-bold mb-2">Personas: {guests}</div>
          </div>

          {/* Selected Items */}
          <div className="mb-6">
            <h4 className="font-oswald text-lg mb-3">Productos Seleccionados</h4>
            {Object.keys(selectedItems).length === 0 ? (
              <p className="font-open-sans text-gray-500 italic text-center py-8">
                Tu caja está vacía
              </p>
            ) : (
              <div className="space-y-4 max-h-60 overflow-y-auto">
                {Object.entries(selectedItems).map(([itemId, quantity]) => {
                  const item = MENU_ITEMS.find(i => i.id === itemId);
                  if (!item) return null;
                  return (
                    <div key={itemId} className="flex justify-between items-start">
                      <div>
                        <div className="font-oswald font-bold">{item.name}</div>
                        <div className="font-open-sans text-sm text-gray-500">
                          x{quantity} ({item.price}€/ud)
                        </div>
                      </div>
                      <div className="font-oswald font-bold text-[#7CB342]">
                        {item.price * quantity}€
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Setup Service */}
          {logistics.setupService && (
            <div className="mb-6 border-t border-dashed border-gray-200 pt-4">
              <div className="flex justify-between items-center">
                <div className="font-oswald font-bold">Montaje</div>
                <div className="font-oswald font-bold text-[#7CB342]">45€</div>
              </div>
            </div>
          )}
        </div>

        {/* Total Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <div className="font-oswald text-sm uppercase text-gray-500">Total Estimado</div>
            <div className="font-oswald text-3xl font-bold text-[#4E342E]">
              {calculateTotal().toFixed(2)}€
            </div>
          </div>

          <div className="flex gap-2">
            {step > 1 && (
              <button 
                onClick={handlePrevious}
                className="flex-1 bg-white border border-gray-300 text-[#4E342E] font-oswald font-bold py-3 px-4 rounded-sm
                         hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" />
                Atrás
              </button>
            )}
            <button 
              onClick={step === 5 ? handleConfirm : handleNext}
              className="flex-[2] bg-[#7CB342] hover:bg-[#8BC34A] text-white font-oswald font-bold py-3 px-4 rounded-sm
                       transition-colors duration-200 flex items-center justify-center gap-2"
            >
              {step === 5 ? 'Confirmar Pedido' : 'Siguiente'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-[#FAF9F6]"
    >
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose}
            className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <h2 className="font-oswald text-xl uppercase tracking-wide">Configurador de Catering</h2>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-4 hidden md:flex">
          {[1, 2, 3, 4, 5].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                ${s < step ? 'bg-[#4E342E] text-white' : 
                  s === step ? 'bg-[#7CB342] text-white shadow-md scale-110' : 
                  'bg-gray-100 text-gray-400'}
              `}>
                {s === 1 && <Users className="w-5 h-5" />}
                {s === 2 && <Settings className="w-5 h-5" />}
                {s === 3 && <CheckCircle2 className="w-5 h-5" />}
                {s === 4 && <Settings className="w-5 h-5" />}
                {s === 5 && <Calendar className="w-5 h-5" />}
              </div>
              {s < 5 && (
                <div className={`w-8 h-1 transition-colors duration-300
                  ${s < step ? 'bg-[#4E342E]' : 'bg-gray-100'}
                `} />
              )}
            </div>
          ))}
        </div>

        {/* Total Price */}
        <div className="hidden md:block text-right">
          <div className="font-oswald text-sm text-gray-500">Total Estimado</div>
          <div className="font-oswald text-2xl text-[#7CB342]">
            {calculateTotal().toFixed(2)}€
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-80px)]">
        <div className="flex-1 overflow-y-auto p-6 md:p-12">
          {renderStepContent()}
        </div>

        {renderSidebarSummary()}
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-10">
        <div className="flex gap-2">
          {step > 1 && (
            <button 
              onClick={handlePrevious}
              className="flex-1 bg-white border border-gray-300 text-[#4E342E] font-oswald font-bold py-3 px-4 rounded-sm
                       hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <ChevronLeft className="w-5 h-5" />
              Atrás
            </button>
          )}
          <button 
            onClick={step === 5 ? handleConfirm : handleNext}
            className={`flex-2 font-oswald font-bold py-3 px-4 rounded-sm
                       transition-colors duration-200 flex items-center justify-center gap-2
                       ${step === 5 ? 'bg-[#4E342E] hover:bg-[#5D4037]' : 'bg-[#7CB342] hover:bg-[#8BC34A]'}
                       text-white`}
          >
            {step === 5 ? 'Confirmar Pedido' : 'Siguiente'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Product Card Component
interface ProductCardProps {
  item: any;
  quantity: number;
  onQuantityChange: (itemId: string, delta: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ item, quantity, onQuantityChange }) => {
  return (
    <div className={`bg-white rounded-sm overflow-hidden transition-all duration-300
      ${quantity > 0 ? 'border-2 border-[#7CB342] bg-[#7CB342]/5' : 'border-2 border-gray-200'}
    `}>
      <div className="relative">
        <img 
          src={item.image}
          alt={item.name}
          className="w-full h-40 object-cover"
        />
        {quantity > 0 && (
          <div className="absolute top-3 right-3 bg-[#7CB342] text-white rounded-full w-8 h-8 flex items-center justify-center font-oswald font-bold">
            {quantity}
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-oswald text-lg font-bold text-[#4E342E]">{item.name}</h3>
          <div className="font-oswald font-bold text-[#7CB342]">{item.price}€</div>
        </div>
        
        <p className="font-open-sans text-sm text-gray-500 mb-4">{item.description}</p>
        
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Users className="w-4 h-4" />
            <span>{item.serves} pax</span>
          </div>
          {item.allergens.length > 0 && (
            <div className="flex gap-1">
              {item.allergens.map((allergen: string) => (
                <span key={allergen} className="px-2 py-1 bg-red-100 text-red-400 text-xs uppercase rounded-full border border-red-200">
                  {allergen}
                </span>
              ))}
            </div>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <button 
            onClick={() => onQuantityChange(item.id, -1)}
            disabled={quantity === 0}
            className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center 
                     disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="font-oswald text-xl font-bold">{quantity}</span>
          <button 
            onClick={() => onQuantityChange(item.id, 1)}
            className="w-8 h-8 bg-[#4E342E] hover:bg-[#5D4037] text-white rounded-full flex items-center justify-center 
                     transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Configurator;
