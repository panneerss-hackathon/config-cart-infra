#!/usr/bin/env node
/**
 * seed.js — ConfigCart real-data seeder
 * Seeds categories, products, and sample users via the live API.
 *
 * Usage:
 *   node seed.js                         # targets http://localhost:8080
 *   API_URL=http://localhost:8080 node seed.js
 */

const API_URL = (process.env.API_URL || 'http://localhost:8080').replace(/\/$/, '');
const TENANT_ID = 'default-tenant';

// ── Helpers ─────────────────────────────────────────────────────────────────

async function req(method, path, body, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json();
  if (!json.success) throw new Error(`${method} ${path} failed: ${json.message}`);
  return json.data;
}

function log(msg)   { console.log(`  ${msg}`); }
function ok(msg)    { console.log(`  ✓ ${msg}`); }
function section(t) { console.log(`\n── ${t} ${'─'.repeat(44 - t.length)}`); }

// ── Seed data ────────────────────────────────────────────────────────────────

const CATEGORIES = [
  { name: 'Electronics',    slug: 'electronics',    displayOrder: 1,
    imageUrl: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80' },
  { name: "Men's Fashion",  slug: 'mens-fashion',   displayOrder: 2,
    imageUrl: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=400&q=80' },
  { name: "Women's Fashion",slug: 'womens-fashion',  displayOrder: 3,
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80' },
  { name: 'Home & Living',  slug: 'home-living',    displayOrder: 4,
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80' },
  { name: 'Books',          slug: 'books',          displayOrder: 5,
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80' },
  { name: 'Sports & Fitness', slug: 'sports-fitness', displayOrder: 6,
    imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80' },
];

const PRODUCTS = (catIds) => [
  // ── Electronics ───────────────────────────────────────────────────────────
  {
    categoryId: catIds['electronics'], sku: 'ELEC-IP15-001',
    name: 'iPhone 15 Pro Max 256GB Natural Titanium',
    slug: 'iphone-15-pro-max-256gb',
    description: 'The latest iPhone 15 Pro Max features a titanium design, A17 Pro chip, and an advanced camera system with 5x optical zoom. Experience the most powerful iPhone ever made.',
    basePrice: 159900, salePrice: 149900, currency: 'INR', featured: true,
    imageUrls: [
      'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=800&q=80',
      'https://images.unsplash.com/photo-1696446701796-da61339df034?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['electronics'], sku: 'ELEC-MBA-002',
    name: 'MacBook Air M2 8GB 256GB Midnight',
    slug: 'macbook-air-m2-8gb-256gb',
    description: 'Supercharged by the M2 chip, MacBook Air is thin and light, with a 13.6" Liquid Retina display, MagSafe charging, and up to 18 hours of battery life.',
    basePrice: 114900, salePrice: 109900, currency: 'INR', featured: true,
    imageUrls: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['electronics'], sku: 'ELEC-SONY-003',
    name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    slug: 'sony-wh1000xm5-headphones',
    description: 'Industry-leading noise cancellation. Up to 30-hour battery life. Lightweight design at 250g. Eight microphones and AI for clear calls. Multipoint connection — connect to two devices at once.',
    basePrice: 29990, salePrice: 24990, currency: 'INR', featured: true,
    imageUrls: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['electronics'], sku: 'ELEC-SGS24-004',
    name: 'Samsung Galaxy S24+ 256GB Onyx Black',
    slug: 'samsung-galaxy-s24-plus',
    description: 'Galaxy AI is here. Galaxy S24+ features ProVisual Engine, Snapdragon 8 Gen 3, and a 50MP main camera with stunning nightography. 4700 mAh battery with 45W fast charging.',
    basePrice: 99999, salePrice: 89999, currency: 'INR', featured: false,
    imageUrls: [
      'https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=800&q=80',
    ],
  },

  // ── Men's Fashion ─────────────────────────────────────────────────────────
  {
    categoryId: catIds['mens-fashion'], sku: 'MEN-OXF-005',
    name: 'Classic Oxford Button-Down Shirt',
    slug: 'classic-oxford-button-down-shirt',
    description: '100% premium cotton Oxford cloth. Slim fit with a spread collar. Wrinkle-resistant finish. Machine washable. Perfect for office or casual outings.',
    basePrice: 1499, salePrice: 1199, currency: 'INR', featured: false,
    imageUrls: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['mens-fashion'], sku: 'MEN-CHN-006',
    name: 'Slim Fit Stretch Chinos',
    slug: 'slim-fit-stretch-chinos',
    description: 'Crafted from stretch cotton twill for all-day comfort. Slim fit through the seat and thigh, with a tapered leg. Available in multiple colours.',
    basePrice: 1999, salePrice: 1599, currency: 'INR', featured: false,
    imageUrls: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['mens-fashion'], sku: 'MEN-LTH-007',
    name: 'Genuine Leather Derby Shoes',
    slug: 'genuine-leather-derby-shoes',
    description: 'Full-grain leather upper with a leather lining. Cushioned insole for comfort. Durable rubber outsole. A versatile classic that pairs with both formal and casual wear.',
    basePrice: 3499, salePrice: null, currency: 'INR', featured: false,
    imageUrls: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['mens-fashion'], sku: 'MEN-SWT-008',
    name: 'Merino Wool Crew Neck Sweater',
    slug: 'merino-wool-crew-neck-sweater',
    description: 'Made from 100% extra-fine Merino wool. Naturally temperature-regulating and soft against the skin. Slim fit, ribbed cuffs and hem. Dry-clean or hand-wash.',
    basePrice: 2499, salePrice: 1999, currency: 'INR', featured: true,
    imageUrls: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
    ],
  },

  // ── Women's Fashion ───────────────────────────────────────────────────────
  {
    categoryId: catIds['womens-fashion'], sku: 'WOM-DRS-009',
    name: 'Floral Midi Wrap Dress',
    slug: 'floral-midi-wrap-dress',
    description: 'Flattering wrap silhouette in a vibrant floral print. Midi length with a flowy skirt. V-neckline and adjustable tie waist. Viscose fabric for a comfortable, breathable feel.',
    basePrice: 1799, salePrice: 1399, currency: 'INR', featured: true,
    imageUrls: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['womens-fashion'], sku: 'WOM-DJK-010',
    name: 'Distressed Denim Jacket',
    slug: 'distressed-denim-jacket',
    description: 'Classic denim jacket with a modern distressed finish. Button-up front with two chest pockets. Relaxed fit. Pairs perfectly with dresses, jeans, or skirts.',
    basePrice: 2999, salePrice: 2499, currency: 'INR', featured: false,
    imageUrls: [
      'https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['womens-fashion'], sku: 'WOM-HEL-011',
    name: 'Block Heel Pointed-Toe Pumps',
    slug: 'block-heel-pointed-toe-pumps',
    description: 'Elegant pointed-toe design with a stable 6cm block heel. Faux suede upper with cushioned insole. Perfect for the office or evenings out.',
    basePrice: 2199, salePrice: 1799, currency: 'INR', featured: false,
    imageUrls: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['womens-fashion'], sku: 'WOM-BAG-012',
    name: 'Premium Leather Tote Bag',
    slug: 'premium-leather-tote-bag',
    description: 'Spacious tote crafted from genuine pebbled leather. Dual shoulder straps with interior zip pocket and card slots. Fits a 13" laptop. The perfect work-to-weekend bag.',
    basePrice: 3999, salePrice: 3299, currency: 'INR', featured: true,
    imageUrls: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
    ],
  },

  // ── Home & Living ─────────────────────────────────────────────────────────
  {
    categoryId: catIds['home-living'], sku: 'HOM-COF-013',
    name: 'Nespresso Vertuo Plus Coffee Machine',
    slug: 'nespresso-vertuo-plus-coffee-machine',
    description: 'Enjoy barista-quality coffee at home. Centrifusion™ technology extracts 30 unique blends. Brew 5 cup sizes from espresso to alto. 1.1L water tank. Ready in 15 seconds.',
    basePrice: 15999, salePrice: 12999, currency: 'INR', featured: true,
    imageUrls: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['home-living'], sku: 'HOM-CND-014',
    name: 'Luxury Soy Scented Candle Gift Set (3 Pack)',
    slug: 'luxury-soy-scented-candle-set',
    description: 'Hand-poured 100% soy wax candles with lead-free wicks. Three signature scents: Vanilla Sandalwood, Citrus Blossom, and Fresh Linen. 40-hour burn time each. Gift-box packaged.',
    basePrice: 1299, salePrice: 999, currency: 'INR', featured: false,
    imageUrls: [
      'https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['home-living'], sku: 'HOM-DIN-015',
    name: 'Nordic Ceramic Dinner Set (18 Pieces)',
    slug: 'nordic-ceramic-dinner-set-18pc',
    description: '18-piece dinner set for 6: dinner plates, side plates, and bowls. Dishwasher and microwave safe. Minimalist Nordic design in matte white. Chip-resistant stoneware.',
    basePrice: 5999, salePrice: 4499, currency: 'INR', featured: false,
    imageUrls: [
      'https://images.unsplash.com/photo-1603204077779-bed963ea7d0e?w=800&q=80',
    ],
  },

  // ── Books ─────────────────────────────────────────────────────────────────
  {
    categoryId: catIds['books'], sku: 'BOK-CLN-016',
    name: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    slug: 'clean-code-robert-martin',
    description: 'Robert C. Martin\'s timeless guide to writing readable, maintainable code. Covers naming, functions, comments, formatting, objects, error handling, unit tests, classes, and systems. A must-read for every programmer.',
    basePrice: 699, salePrice: 549, currency: 'INR', featured: true,
    imageUrls: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['books'], sku: 'BOK-ATM-017',
    name: 'Atomic Habits: An Easy & Proven Way to Build Good Habits',
    slug: 'atomic-habits-james-clear',
    description: 'James Clear\'s #1 New York Times bestseller. A revolutionary system to get 1% better every day. Practical strategies that will teach you how to form good habits, break bad ones, and master the tiny behaviours that lead to remarkable results.',
    basePrice: 499, salePrice: 399, currency: 'INR', featured: true,
    imageUrls: [
      'https://images.unsplash.com/photo-1535398089889-dd807df1dfaa?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['books'], sku: 'BOK-PGM-018',
    name: 'The Pragmatic Programmer: 20th Anniversary Edition',
    slug: 'pragmatic-programmer-20th-anniversary',
    description: 'David Thomas and Andrew Hunt revisit their classic book for today\'s needs. New content on topics including career development, architecture, agile development, and more. Indispensable for modern software developers.',
    basePrice: 749, salePrice: 599, currency: 'INR', featured: false,
    imageUrls: [
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=80',
    ],
  },

  // ── Sports & Fitness ──────────────────────────────────────────────────────
  {
    categoryId: catIds['sports-fitness'], sku: 'SPT-YGM-019',
    name: 'Premium Non-Slip Yoga Mat (6mm)',
    slug: 'premium-non-slip-yoga-mat',
    description: 'Extra-thick 6mm TPE yoga mat with superior non-slip texture on both sides. Includes carrying strap. Eco-friendly, odour-resistant material. 183cm × 61cm. Suitable for yoga, pilates, and HIIT.',
    basePrice: 1999, salePrice: 1499, currency: 'INR', featured: false,
    imageUrls: [
      'https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['sports-fitness'], sku: 'SPT-DBL-020',
    name: 'Adjustable Dumbbell Set 5–25 kg (Pair)',
    slug: 'adjustable-dumbbell-set-5-25kg',
    description: 'Space-saving adjustable dumbbell pair. Quick-adjust dial selects weight in 2.5kg increments from 5kg to 25kg. Anti-roll design with contoured handle for a secure grip. Replaces 10 sets of weights.',
    basePrice: 8999, salePrice: 7499, currency: 'INR', featured: true,
    imageUrls: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    ],
  },
  {
    categoryId: catIds['sports-fitness'], sku: 'SPT-RUN-021',
    name: 'UltraStride Pro Running Shoes',
    slug: 'ultrastride-pro-running-shoes',
    description: 'Engineered mesh upper for breathability and a sock-like fit. Energy-return foam midsole for responsive cushioning. Rubber outsole with multi-directional traction. Lightweight at 260g.',
    basePrice: 4999, salePrice: 3999, currency: 'INR', featured: true,
    imageUrls: [
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&q=80',
    ],
  },
];

const SAMPLE_CUSTOMERS = [
  { firstName: 'Priya', lastName: 'Sharma', email: 'priya.sharma@example.com', password: 'Customer@1234', phone: '9876543210' },
  { firstName: 'Rahul', lastName: 'Verma',  email: 'rahul.verma@example.com',  password: 'Customer@1234', phone: '9876543211' },
  { firstName: 'Ananya', lastName: 'Iyer', email: 'ananya.iyer@example.com',  password: 'Customer@1234', phone: '9876543212' },
];

// ── Main seeder ──────────────────────────────────────────────────────────────

async function main() {
  console.log('');
  console.log('╔══════════════════════════════════════════════╗');
  console.log('║       ConfigCart — Data Seeder               ║');
  console.log('╚══════════════════════════════════════════════╝');
  console.log(`  Target: ${API_URL}`);

  // 1. Admin login
  section('Admin Login');
  const auth = await req('POST', '/api/v1/auth/login', {
    email: 'admin@configcart.com',
    password: 'Admin@1234',
  });
  const token = auth.accessToken;
  ok(`Logged in as ${auth.user.email}`);

  // 2. Categories
  section('Categories (6)');
  const catIds = {};
  for (const cat of CATEGORIES) {
    try {
      const created = await req('POST', '/api/v1/products/categories', {
        tenantId: TENANT_ID,
        name: cat.name,
        slug: cat.slug,
        imageUrl: cat.imageUrl,
        displayOrder: cat.displayOrder,
      }, token);
      catIds[cat.slug] = created.id;
      ok(`${cat.name}  (${created.id})`);
    } catch (e) {
      log(`⚠ ${cat.name}: ${e.message} — skipping`);
    }
  }

  // 3. Products
  section('Products (21)');
  let created = 0;
  const products = PRODUCTS(catIds);
  for (const p of products) {
    try {
      await req('POST', '/api/v1/products', {
        tenantId: TENANT_ID,
        categoryId: p.categoryId,
        sku: p.sku,
        name: p.name,
        slug: p.slug,
        description: p.description,
        basePrice: p.basePrice,
        salePrice: p.salePrice || null,
        currency: p.currency,
        featured: p.featured,
        imageUrls: p.imageUrls,
      }, token);
      ok(`${p.name}`);
      created++;
    } catch (e) {
      log(`⚠ ${p.name}: ${e.message} — skipping`);
    }
  }
  log(`Created ${created}/${products.length} products`);

  // 4. Sample customers
  section('Sample Customers (3)');
  for (const c of SAMPLE_CUSTOMERS) {
    try {
      await req('POST', '/api/v1/auth/register', c);
      ok(`${c.firstName} ${c.lastName} <${c.email}>`);
    } catch (e) {
      log(`⚠ ${c.email}: ${e.message} — skipping`);
    }
  }

  // 5. Summary
  console.log('');
  console.log('══════════════════════════════════════════════');
  console.log('  Seeding complete!');
  console.log('');
  console.log('  Admin:     admin@configcart.com / Admin@1234');
  console.log('  Customer:  priya.sharma@example.com / Customer@1234');
  console.log('             rahul.verma@example.com  / Customer@1234');
  console.log('             ananya.iyer@example.com  / Customer@1234');
  console.log('══════════════════════════════════════════════');
  console.log('');
}

main().catch((err) => {
  console.error('\n✗ Seeder failed:', err.message);
  process.exit(1);
});
