export type Allergen = 'gluten' | 'lactose' | 'nuts' | 'vegetarian' | 'vegan';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: 'savory' | 'sweet' | 'drink';
  price: number;
  serves: number; // personas que sirve
  minOrder: number;
  allergens: Allergen[];
  image: string; // URL de unsplash
  piecesPerUnit?: number; // ej: 20 sandwiches
};

export type Pack = {
  id: string;
  title: string;
  guests: number;
  items: string[];
  price: number;
  image: string;
};

export const MENU_ITEMS: MenuItem[] = [
  // SALADO (4 items)
  {
    id: 'sav-1',
    name: 'Bandeja Mini Sandwiches Gourmet',
    description: 'Surtido de mini sandwiches variados: jamón ibérico, queso brie, salmón y vegetal.',
    category: 'savory',
    price: 35,
    serves: 10,
    minOrder: 1,
    allergens: ['gluten', 'lactose'],
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800',
    piecesPerUnit: 20
  },
  {
    id: 'sav-2',
    name: 'Caja Croquetas Artesanas',
    description: 'Croquetas cremosas de jamón y boletus. Crujientes por fuera, melosas por dentro.',
    category: 'savory',
    price: 28.50,
    serves: 8,
    minOrder: 1,
    allergens: ['gluten', 'lactose'],
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800',
    piecesPerUnit: 24
  },
  {
    id: 'sav-3',
    name: 'Empanadillas Argentinas',
    description: 'Surtido de carne suave, pollo y humita (maíz y bechamel).',
    category: 'savory',
    price: 32,
    serves: 8,
    minOrder: 1,
    allergens: ['gluten', 'lactose'],
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6381326?auto=format&fit=crop&q=80&w=800',
    piecesPerUnit: 12
  },
  {
    id: 'sav-4',
    name: 'Brochetas Caprese',
    description: 'Mozzarella fresca, tomate cherry y albahaca con aceite de oliva.',
    category: 'savory',
    price: 25,
    serves: 10,
    minOrder: 1,
    allergens: ['lactose', 'vegetarian'],
    image: 'https://images.unsplash.com/photo-1598170846899-7b79c84e16c3?auto=format&fit=crop&q=80&w=800',
    piecesPerUnit: 20
  },

  // DULCE (3 items)
  {
    id: 'swt-1',
    name: 'Bandeja Mini Bollería',
    description: 'Mini croissants, napolitanas de chocolate y caracolas.',
    category: 'sweet',
    price: 24,
    serves: 10,
    minOrder: 1,
    allergens: ['gluten', 'lactose', 'vegetarian'],
    image: 'https://images.unsplash.com/photo-1621041733754-a6a961729a2c?auto=format&fit=crop&q=80&w=800',
    piecesPerUnit: 24
  },
  {
    id: 'swt-2',
    name: 'Brochetas de Fruta Fresca',
    description: 'Fruta de temporada cortada y presentada en brochetas fáciles de comer.',
    category: 'sweet',
    price: 30,
    serves: 12,
    minOrder: 1,
    allergens: ['vegan', 'vegetarian'],
    image: 'https://images.unsplash.com/photo-1621335658008-0c496e9a3cff?auto=format&fit=crop&q=80&w=800',
    piecesPerUnit: 20
  },
  {
    id: 'swt-3',
    name: 'Brownie Bites',
    description: 'Dados de brownie de chocolate intenso con nueces.',
    category: 'sweet',
    price: 28,
    serves: 10,
    minOrder: 1,
    allergens: ['gluten', 'lactose', 'nuts', 'vegetarian'],
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800',
    piecesPerUnit: 24
  },

  // BEBIDAS (3 items)
  {
    id: 'drk-1',
    name: 'Termo Café Arábica 3L',
    description: 'Café recién hecho. Incluye leche, azúcar, sacarina y vasos compostables.',
    category: 'drink',
    price: 22,
    serves: 12,
    minOrder: 1,
    allergens: ['vegan', 'vegetarian'],
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'drk-2',
    name: 'Zumo de Naranja Natural',
    description: 'Botellas individuales de zumo recién exprimido.',
    category: 'drink',
    price: 3.50,
    serves: 1,
    minOrder: 5,
    allergens: ['vegan', 'vegetarian'],
    image: 'https://images.unsplash.com/photo-1613121806537-6a010a7e23fa?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'drk-3',
    name: 'Agua Mineral',
    description: 'Botella de agua 50cl.',
    category: 'drink',
    price: 1.50,
    serves: 1,
    minOrder: 5,
    allergens: ['vegan', 'vegetarian'],
    image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&q=80&w=800'
  }
];

export const PRESET_PACKS: Pack[] = [
  {
    id: 'pack-1',
    title: 'Coffee Break Básico',
    guests: 20,
    items: ['sav-1', 'swt-1', 'drk-1', 'drk-1'],
    price: 145,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'pack-2',
    title: 'Pausa Media Mañana',
    guests: 40,
    items: ['sav-1', 'sav-1', 'sav-2', 'swt-1', 'swt-1', 'swt-2', 'drk-1', 'drk-1', 'drk-1', 'drk-3'],
    price: 380,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'pack-3',
    title: 'Merienda Completa',
    guests: 60,
    items: ['sav-1', 'sav-1', 'sav-1', 'sav-4', 'sav-4', 'swt-1', 'swt-1', 'swt-3', 'swt-3', 'drk-1', 'drk-1', 'drk-1', 'drk-1', 'drk-3'],
    price: 590,
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800'
  }
];
