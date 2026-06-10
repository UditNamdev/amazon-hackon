// ─── Helpers ──────────────────────────────────────────────────────────────────
const mkProduct = (id, title, image, price, oldPrice, rating, reviews, prime = true, badge = null) => ({
  id,
  title,
  image,
  price,
  oldPrice,
  discount: oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : null,
  rating,        // 1–5, supports .5
  reviews,
  prime,
  badge,         // e.g. "Best Seller", "New", "Limited Deal"
  href: `/product/${id}`,
})

// ─── Electronics ──────────────────────────────────────────────────────────────
export const electronics = [
  mkProduct('e1', 'Samsung Galaxy S24 5G (256GB) — Phantom Black',
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&q=75&auto=format&fit=crop',
    74999, 89999, 4.5, 12840, true, 'Best Seller'),
  mkProduct('e2', 'Apple iPhone 15 128GB — Black',
    'https://images.unsplash.com/photo-1697552706760-18ed78dfef70?w=400&q=75&auto=format&fit=crop',
    79900, 99900, 4.7, 9210, true, 'Amazon\'s Choice'),
  mkProduct('e3', 'OnePlus 12R 5G 256GB — Iron Gray',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=75&auto=format&fit=crop',
    39999, 49999, 4.4, 6780, true, null),
  mkProduct('e4', 'boAt Airdopes 141 TWS Earbuds',
    'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=75&auto=format&fit=crop',
    1299, 2990, 4.2, 54200, true, 'Best Seller'),
  mkProduct('e5', 'Sony WH-1000XM5 Noise Cancelling Headphones',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=75&auto=format&fit=crop',
    24990, 34990, 4.6, 8430, true, 'Limited Deal'),
  mkProduct('e6', 'Samsung 55" 4K QLED Smart TV (2024)',
    'https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=400&q=75&auto=format&fit=crop',
    54990, 79999, 4.4, 3210, true, null),
  mkProduct('e7', 'Logitech MX Master 3S Wireless Mouse',
    'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=75&auto=format&fit=crop',
    8495, 11995, 4.7, 15600, true, 'Amazon\'s Choice'),
  mkProduct('e8', 'Canon EOS 200D II DSLR Camera (Body Only)',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=75&auto=format&fit=crop',
    44990, 54990, 4.5, 2870, false, null),
]

// ─── Laptops & Monitors ───────────────────────────────────────────────────────
export const laptops = [
  mkProduct('l1', 'Apple MacBook Air M2 (2023) 8GB/256GB — Midnight',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=75&auto=format&fit=crop',
    96900, 119900, 4.8, 7340, true, 'Best Seller'),
  mkProduct('l2', 'ASUS VivoBook 15 Intel Core i5 12th Gen Laptop',
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=75&auto=format&fit=crop',
    52990, 69990, 4.3, 5120, true, null),
  mkProduct('l3', 'HP Pavilion 15 AMD Ryzen 5 7530U 16GB/512GB',
    'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&q=75&auto=format&fit=crop',
    61990, 79990, 4.4, 3490, true, 'Limited Deal'),
  mkProduct('l4', 'Dell 27" 4K UHD IPS Monitor (P2723QE)',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=75&auto=format&fit=crop',
    38990, 49990, 4.5, 2100, true, null),
  mkProduct('l5', 'Lenovo IdeaPad Slim 3 Intel i3 13th Gen 8GB',
    'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=75&auto=format&fit=crop',
    34990, 44990, 4.1, 8920, true, null),
  mkProduct('l6', 'LG 24" Full HD IPS Monitor with AMD FreeSync',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=75&auto=format&fit=crop',
    12990, 18999, 4.3, 6780, false, 'Amazon\'s Choice'),
]

// ─── Gaming ───────────────────────────────────────────────────────────────────
export const gaming = [
  mkProduct('g1', 'ASUS ROG Strix G16 RTX 4060 Gaming Laptop',
    'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&q=75&auto=format&fit=crop',
    119990, 149990, 4.6, 1840, true, 'Best Seller'),
  mkProduct('g2', 'Razer BlackWidow V3 Mechanical Gaming Keyboard',
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=75&auto=format&fit=crop',
    8999, 13999, 4.5, 4320, true, null),
  mkProduct('g3', 'SteelSeries Arctis Nova Pro Gaming Headset',
    'https://images.unsplash.com/photo-1612444530582-fc66183b16f7?w=400&q=75&auto=format&fit=crop',
    17999, 22999, 4.4, 2980, true, 'Limited Deal'),
  mkProduct('g4', 'Logitech G Pro X Superlight 2 Gaming Mouse',
    'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=75&auto=format&fit=crop',
    11999, 15999, 4.7, 6210, true, null),
  mkProduct('g5', 'MSI MAG 27CQ6F 27" Curved Gaming Monitor',
    'https://images.unsplash.com/photo-1542393545-10f5b85e14fc?w=400&q=75&auto=format&fit=crop',
    21990, 29990, 4.3, 1560, false, null),
  mkProduct('g6', 'PlayStation 5 Slim Disc Edition',
    'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&q=75&auto=format&fit=crop',
    54990, 59990, 4.8, 14300, true, 'Amazon\'s Choice'),
  mkProduct('g7', 'Xbox Wireless Controller — Robot White',
    'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=75&auto=format&fit=crop',
    5490, 6990, 4.5, 8870, true, null),
]

// ─── Home Appliances ──────────────────────────────────────────────────────────
export const appliances = [
  mkProduct('a1', 'Samsung 253L 3-Star Frost Free Double Door Refrigerator',
    'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&q=75&auto=format&fit=crop',
    25990, 33990, 4.4, 3120, true, 'Best Seller'),
  mkProduct('a2', 'IFB 6.5 kg 5-Star Fully-Automatic Front Load Washing Machine',
    'https://images.unsplash.com/photo-1626806787461-102c1a7f1c62?w=400&q=75&auto=format&fit=crop',
    29990, 39990, 4.3, 2870, true, null),
  mkProduct('a3', 'LG 1.5 Ton 5-Star DUAL Inverter Split AC',
    'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=75&auto=format&fit=crop',
    42990, 54990, 4.5, 4230, true, 'Limited Deal'),
  mkProduct('a4', 'Bosch 25L Convection Microwave Oven',
    'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=75&auto=format&fit=crop',
    12990, 17990, 4.3, 5640, true, null),
  mkProduct('a5', 'Dyson V12 Detect Slim Absolute Vacuum Cleaner',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=75&auto=format&fit=crop',
    44900, 52900, 4.6, 1890, false, 'Amazon\'s Choice'),
  mkProduct('a6', 'Philips Air Purifier AC1215/20 True HEPA Filter',
    'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&q=75&auto=format&fit=crop',
    8990, 12990, 4.2, 7840, true, null),
  mkProduct('a7', 'Havells Nemo 400mm Ceiling Fan — Pearl White',
    'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=400&q=75&auto=format&fit=crop',
    3290, 4290, 4.1, 9200, false, null),
]

// ─── Fashion ──────────────────────────────────────────────────────────────────
export const fashion = [
  mkProduct('f1', 'Nike Air Max 270 Running Shoes — Men\'s',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=75&auto=format&fit=crop',
    8495, 12995, 4.5, 9870, true, 'Best Seller'),
  mkProduct('f2', 'Fossil Gen 6 Smartwatch for Men',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=75&auto=format&fit=crop',
    19995, 27995, 4.3, 3450, true, null),
  mkProduct('f3', 'Levi\'s Men\'s 511 Slim Fit Jeans',
    'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=75&auto=format&fit=crop',
    2399, 3999, 4.4, 12300, true, 'Amazon\'s Choice'),
  mkProduct('f4', 'H&M Men\'s Regular Fit Bomber Jacket',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=75&auto=format&fit=crop',
    3499, 5499, 4.2, 4210, false, null),
  mkProduct('f5', 'Casio G-Shock GA-2100 Analog-Digital Watch',
    'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=400&q=75&auto=format&fit=crop',
    6495, 8495, 4.6, 6780, true, 'Limited Deal'),
  mkProduct('f6', 'Puma Men\'s Ferrari Race DC EVO Sneakers',
    'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=75&auto=format&fit=crop',
    4999, 7999, 4.3, 2890, true, null),
]

// ─── "Viewed" — mix of categories ────────────────────────────────────────────
export const recentlyViewed = [
  electronics[0], laptops[0], gaming[0], appliances[0],
  fashion[0], electronics[3], laptops[2], gaming[5],
]

// ─── Trending deals — mix ─────────────────────────────────────────────────────
export const trendingDeals = [
  electronics[4], gaming[3], appliances[2], fashion[1],
  laptops[1], electronics[6], appliances[4], gaming[1],
  fashion[4], electronics[2],
]
