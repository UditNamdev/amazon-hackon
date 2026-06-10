// 30 realistic smartphone products for the Product Listing page

const mk = (id, brand, title, image, price, oldPrice, rating, reviews, storage, ram, sponsored = false, prime = true) => ({
  id,
  brand,
  title,
  image,
  price,
  oldPrice,
  discount: oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0,
  rating,
  reviews,
  storage,
  ram,
  sponsored,
  prime,
  inStock: true,
  delivery: 'FREE delivery Tomorrow',
  href: `/product/${id}`,
})

export const smartphones = [
  mk('sp1', 'Samsung',
    'Samsung Galaxy S24 5G (256GB, 8GB RAM) — Onyx Black, AI-Enabled Android Smartphone',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80&auto=format&fit=crop',
    74999, 89999, 4.5, 12840, '256GB', '8GB', true),

  mk('sp2', 'Samsung',
    'Samsung Galaxy A55 5G (128GB, 8GB RAM) — Awesome Iceblue, Super AMOLED Display',
    'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=500&q=80&auto=format&fit=crop',
    34999, 44999, 4.3, 8760, '128GB', '8GB', false),

  mk('sp3', 'Samsung',
    'Samsung Galaxy M35 5G (256GB, 6GB RAM) — Midnight Black, 50MP Triple Camera',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80&auto=format&fit=crop',
    18999, 24999, 4.2, 6540, '256GB', '6GB', false),

  mk('sp4', 'Samsung',
    'Samsung Galaxy F55 5G (128GB, 8GB RAM) — Apricot Crush, 50MP No-Shake Cam',
    'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500&q=80&auto=format&fit=crop',
    26999, 32999, 4.1, 3450, '128GB', '8GB', false, false),

  mk('sp5', 'OnePlus',
    'OnePlus 12R 5G (256GB, 16GB RAM) — Iron Gray, 4600mAh, 100W SUPERVOOC',
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80&auto=format&fit=crop',
    39999, 49999, 4.4, 6780, '256GB', '16GB', true),

  mk('sp6', 'OnePlus',
    'OnePlus Nord CE4 5G (256GB, 8GB RAM) — Celadon Marble, Snapdragon 7s Gen 3',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80&auto=format&fit=crop',
    24999, 29999, 4.3, 4320, '256GB', '8GB', false),

  mk('sp7', 'OnePlus',
    'OnePlus 12 5G (512GB, 16GB RAM) — Silky Black, Hasselblad Camera, 100W Fast Charge',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80&auto=format&fit=crop',
    64999, 74999, 4.6, 9120, '512GB', '16GB', false),

  mk('sp8', 'OnePlus',
    'OnePlus Nord 4 5G (256GB, 8GB RAM) — Obsidian Midnight, 50MP Sony IMX890',
    'https://images.unsplash.com/photo-1524508762098-b5b4b5c74e83?w=500&q=80&auto=format&fit=crop',
    29999, 35999, 4.2, 5670, '256GB', '8GB', false, false),

  mk('sp9', 'Redmi',
    'Redmi Note 13 Pro+ 5G (256GB, 12GB RAM) — Midnight Black, 200MP Camera',
    'https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=500&q=80&auto=format&fit=crop',
    29999, 39999, 4.5, 14300, '256GB', '12GB', true),

  mk('sp10', 'Redmi',
    'Redmi 13C 5G (128GB, 4GB RAM) — Stardust Black, MediaTek Dimensity 6100+',
    'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500&q=80&auto=format&fit=crop',
    9999, 13999, 4.0, 22100, '128GB', '4GB', false),

  mk('sp11', 'Redmi',
    'Redmi Note 13 5G (256GB, 8GB RAM) — Arctic White, Snapdragon 7s Gen 2',
    'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&q=80&auto=format&fit=crop',
    18999, 24999, 4.3, 18450, '256GB', '8GB', false),

  mk('sp12', 'Redmi',
    'Redmi A3 (64GB, 4GB RAM) — Star Blue, 6.71" HD+ Display, 5000mAh Battery',
    'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=500&q=80&auto=format&fit=crop',
    6999, 9999, 3.9, 9870, '64GB', '4GB', false, false),

  mk('sp13', 'Realme',
    'realme 12 Pro+ 5G (256GB, 12GB RAM) — Submarine Blue, 50MP Periscope Telephoto',
    'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=500&q=80&auto=format&fit=crop',
    27999, 35999, 4.4, 7650, '256GB', '12GB', true),

  mk('sp14', 'Realme',
    'realme Narzo 70 Pro 5G (256GB, 8GB RAM) — Glass Gold, Dimensity 7050, AMOLED',
    'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&q=80&auto=format&fit=crop',
    19999, 25999, 4.2, 5430, '256GB', '8GB', false),

  mk('sp15', 'Realme',
    'realme C67 5G (128GB, 6GB RAM) — Dark Purple, 50MP AI Triple Camera',
    'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&q=80&auto=format&fit=crop',
    12999, 17999, 4.0, 11200, '128GB', '6GB', false),

  mk('sp16', 'Realme',
    'realme GT 6T 5G (256GB, 16GB RAM) — Fluid Silver, Snapdragon 7+ Gen 3, 120Hz AMOLED',
    'https://images.unsplash.com/photo-1596558450255-7c0b7be9d56a?w=500&q=80&auto=format&fit=crop',
    31999, 39999, 4.5, 4210, '256GB', '16GB', false),

  mk('sp17', 'Vivo',
    'vivo V40 5G (256GB, 8GB RAM) — Ganges Blue, ZEISS Optics, 4D Game Vibration',
    'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&q=80&auto=format&fit=crop',
    34999, 44999, 4.3, 6890, '256GB', '8GB', true),

  mk('sp18', 'Vivo',
    'vivo Y200 5G (128GB, 8GB RAM) — Sequoia Green, 44W FlashCharge, 50MP Camera',
    'https://images.unsplash.com/photo-1565536421961-1e462819b3b3?w=500&q=80&auto=format&fit=crop',
    21999, 27999, 4.1, 5120, '128GB', '8GB', false),

  mk('sp19', 'Vivo',
    'vivo T3x 5G (128GB, 6GB RAM) — Crimson Bliss, Snapdragon 6 Gen 1, 6000mAh',
    'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=500&q=80&auto=format&fit=crop',
    13999, 18999, 4.0, 8760, '128GB', '6GB', false, false),

  mk('sp20', 'Vivo',
    'vivo X100 Pro 5G (256GB, 16GB RAM) — Asteroid Black, ZEISS APO Telephoto Camera',
    'https://images.unsplash.com/photo-1508921108053-9f757ead87b7?w=500&q=80&auto=format&fit=crop',
    89999, 109999, 4.7, 3240, '256GB', '16GB', false),

  mk('sp21', 'Oppo',
    'OPPO Reno 12 Pro 5G (256GB, 12GB RAM) — Space Brown, Dimensity 7300-Energy',
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=500&q=80&auto=format&fit=crop',
    36999, 44999, 4.3, 4560, '256GB', '12GB', true),

  mk('sp22', 'Oppo',
    'OPPO A3 Pro 5G (256GB, 8GB RAM) — Moonlight Purple, IP69 Rated, 67W SUPERVOOC',
    'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=500&q=80&auto=format&fit=crop',
    22999, 28999, 4.1, 3870, '256GB', '8GB', false),

  mk('sp23', 'Oppo',
    'OPPO F27 Pro+ 5G (256GB, 8GB RAM) — Dusk Violet, IP68+IP69, MediaTek Dimensity 6300',
    'https://images.unsplash.com/photo-1551355738-a3bfc4a02cfe?w=500&q=80&auto=format&fit=crop',
    29999, 36999, 4.2, 2980, '256GB', '8GB', false, false),

  mk('sp24', 'Oppo',
    'OPPO Reno 11 5G (256GB, 8GB RAM) — Rock Grey, 32MP Front Camera, 67W Flash Charge',
    'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=500&q=80&auto=format&fit=crop',
    29999, 37999, 4.0, 5670, '256GB', '8GB', false),

  mk('sp25', 'Samsung',
    'Samsung Galaxy Z Flip6 5G (256GB, 12GB RAM) — Crafted Black, FlexHinge Design',
    'https://images.unsplash.com/photo-1610945264803-c22b62831e5d?w=500&q=80&auto=format&fit=crop',
    109999, 129999, 4.5, 2310, '256GB', '12GB', false),

  mk('sp26', 'Redmi',
    'Redmi Note 12 Pro 5G (128GB, 6GB RAM) — Stardust Purple, 67W Turbo Charge',
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80&auto=format&fit=crop',
    16999, 22999, 4.2, 31200, '128GB', '6GB', false),

  mk('sp27', 'Realme',
    'realme P1 Pro 5G (256GB, 8GB RAM) — Peacock Green, Dimensity 7050, 45W Charging',
    'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=500&q=80&auto=format&fit=crop',
    17999, 22999, 4.1, 7890, '256GB', '8GB', false),

  mk('sp28', 'Vivo',
    'vivo Y58 5G (128GB, 8GB RAM) — Titanium Gold, 5G Ready, 44W Flash Charge, 5000mAh',
    'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500&q=80&auto=format&fit=crop',
    17999, 21999, 3.9, 4320, '128GB', '8GB', false, false),

  mk('sp29', 'OnePlus',
    'OnePlus Nord CE 3 Lite 5G (256GB, 8GB RAM) — Chromatic Gray, 108MP Camera',
    'https://images.unsplash.com/photo-1612851503671-f6c2316b0ad5?w=500&q=80&auto=format&fit=crop',
    18999, 24999, 4.0, 15670, '256GB', '8GB', false),

  mk('sp30', 'Samsung',
    'Samsung Galaxy A15 5G (128GB, 8GB RAM) — Blue Black, 50MP Triple Camera, IP Certified',
    'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&q=80&auto=format&fit=crop',
    14999, 19999, 4.1, 19870, '128GB', '8GB', false),
]

export const BRANDS   = ['Samsung', 'OnePlus', 'Redmi', 'Realme', 'Vivo', 'Oppo']
export const STORAGES = ['32GB', '64GB', '128GB', '256GB', '512GB+']
export const RAMS     = ['4GB', '6GB', '8GB', '12GB', '16GB']
export const PRICE_RANGES = [
  { label: 'Under ₹10,000',        min: 0,     max: 10000  },
  { label: '₹10,000 – ₹20,000',   min: 10000, max: 20000  },
  { label: '₹20,000 – ₹30,000',   min: 20000, max: 30000  },
  { label: '₹30,000+',             min: 30000, max: Infinity },
]
export const SORT_OPTIONS = [
  { value: 'featured',   label: 'Featured'           },
  { value: 'priceLow',   label: 'Price: Low to High'  },
  { value: 'priceHigh',  label: 'Price: High to Low'  },
  { value: 'rated',      label: 'Avg. Customer Review' },
  { value: 'newest',     label: 'Newest Arrivals'      },
]
