/**
 * SWEET CRAVINGS - BAKERY PRODUCTS CATALOG
 * Prices in Indian Rupees (₹)
 */

const PRODUCTS_DATA = [
  // Birthday Cakes
  {
    id: 'bday-1',
    name: 'Belgian Dark Truffle Cake',
    category: 'birthday-cakes',
    categoryName: 'Birthday Cakes',
    price: 899,
    rating: 4.9,
    reviews: 164,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    description: 'Decadent 70% pure Belgian dark chocolate ganache layered with moist cocoa sponge and gold dusted curls.',
    badge: 'Bestseller',
    servings: '6-8 Servings (1 kg)',
    ingredients: ['Belgian Dark Chocolate', 'Dutch Cocoa', 'Farm Butter', 'Bourbon Vanilla', 'Organic Flour']
  },
  {
    id: 'bday-2',
    name: 'Royal Red Velvet Jubilee',
    category: 'birthday-cakes',
    categoryName: 'Birthday Cakes',
    price: 849,
    rating: 4.8,
    reviews: 120,
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80',
    description: 'Velvety crimson sponge layered with silky Philadelphia cream cheese frosting and white chocolate pearls.',
    badge: 'Popular',
    servings: '6-8 Servings (1 kg)',
    ingredients: ['Pure Cocoa', 'Cream Cheese', 'Organic Buttermilk', 'Cane Sugar', 'Natural Beet Extract']
  },
  {
    id: 'bday-3',
    name: 'Fresh Strawberry Chantilly',
    category: 'birthday-cakes',
    categoryName: 'Birthday Cakes',
    price: 949,
    rating: 5.0,
    reviews: 94,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80',
    description: 'Delicate vanilla sponge ribbons with organic Mahabaleshwar strawberries and whipped Bourbon cream.',
    badge: 'Seasonal',
    servings: '6-8 Servings (1 kg)',
    ingredients: ['Fresh Strawberries', 'Chantilly Cream', 'Cake Flour', 'Organic Eggs', 'Natural Honey']
  },

  // Wedding Cakes
  {
    id: 'wed-1',
    name: 'Opulent 3-Tier Rose Ivory Cake',
    category: 'wedding-cakes',
    categoryName: 'Wedding Cakes',
    price: 4499,
    rating: 5.0,
    reviews: 48,
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
    description: 'Grand three-tiered celebration showpiece with delicate sugar lace, edible pearls, and French vanilla bean sponge.',
    badge: 'Masterpiece',
    servings: '30-35 Servings (3.5 kg)',
    ingredients: ['Madagascar Vanilla Bean', 'White Chocolate Silk', 'Fondant Sugar Lace', 'Salted Buttercream']
  },
  {
    id: 'wed-2',
    name: 'Gold Leaf Cascading Floral Cake',
    category: 'wedding-cakes',
    categoryName: 'Wedding Cakes',
    price: 3899,
    rating: 4.9,
    reviews: 36,
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=80',
    description: 'Two-tier romantic wedding cake embellished with 24-karat edible gold foil and handcrafted pastel roses.',
    badge: 'Artisan',
    servings: '20-25 Servings (2.5 kg)',
    ingredients: ['Almond Joconde Sponge', 'White Ganache', '24K Edible Gold', 'Rose Extract', 'Buttercream']
  },

  // Cupcakes
  {
    id: 'cup-1',
    name: 'Pink Raspberry Rose (Box of 6)',
    category: 'cupcakes',
    categoryName: 'Cupcakes',
    price: 499,
    rating: 4.9,
    reviews: 130,
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=800&q=80',
    description: 'Rosewater infused sponge with fresh raspberry puree center and pastel swirl buttercream.',
    badge: 'Bestseller',
    servings: 'Box of 6',
    ingredients: ['Raspberries', 'Rosewater', 'Unsalted Butter', 'Pastry Flour', 'Vanilla Bean']
  },
  {
    id: 'cup-2',
    name: 'Decadent Choco Lava (Box of 6)',
    category: 'cupcakes',
    categoryName: 'Cupcakes',
    price: 549,
    rating: 5.0,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=800&q=80',
    description: 'Warm molten chocolate core inside dark cocoa muffins, finished with fudge ganache and choco pearls.',
    badge: 'Must Try',
    servings: 'Box of 6',
    ingredients: ['Belgian Cocoa', '70% Dark Chocolate', 'Farm Cream', 'Brown Sugar', 'Butter']
  },
  {
    id: 'cup-3',
    name: 'Salted Caramel Pecan (Box of 6)',
    category: 'cupcakes',
    categoryName: 'Cupcakes',
    price: 529,
    rating: 4.8,
    reviews: 82,
    image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=800&q=80',
    description: 'Brown butter sponge infused with handmade sea salt caramel and crowned with toasted buttered pecans.',
    badge: 'Popular',
    servings: 'Box of 6',
    ingredients: ['Toasted Pecans', 'Salted Dulce De Leche', 'Brown Butter', 'Cream', 'Vanilla']
  },

  // Pastries
  {
    id: 'pas-1',
    name: 'French Butter Croissant',
    category: 'pastries',
    categoryName: 'Pastries',
    price: 149,
    rating: 4.9,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    description: 'Authentic 72-layer flaky honeycomb French croissant baked with pure Normandy churned butter.',
    badge: 'Fresh Daily',
    servings: '1 Piece',
    ingredients: ['Normandy AOP Butter', 'T55 French Flour', 'Whole Milk', 'Yeast', 'Sea Salt']
  },
  {
    id: 'pas-2',
    name: 'Pistachio Mousseline Eclair',
    category: 'pastries',
    categoryName: 'Pastries',
    price: 199,
    rating: 4.8,
    reviews: 95,
    image: 'https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=800&q=80',
    description: 'Crisp golden choux shell brimming with Sicilian pistachio custard, white chocolate dip, and crushed nuts.',
    badge: 'Chef Special',
    servings: '1 Piece',
    ingredients: ['Sicilian Pistachio', 'Choux Pastry', 'Whole Milk', 'White Chocolate', 'Vanilla']
  },
  {
    id: 'pas-3',
    name: 'Glazed Fresh Berry Tart',
    category: 'pastries',
    categoryName: 'Pastries',
    price: 219,
    rating: 5.0,
    reviews: 112,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    description: 'Sweet butter shortcrust filled with silky Tahitian vanilla custard, topped with blueberries and raspberries.',
    badge: 'Popular',
    servings: '1 Piece',
    ingredients: ['Blueberries', 'Raspberries', 'Pâte Sablée Crust', 'Custard Creme', 'Apricot Glaze']
  },

  // Brownies
  {
    id: 'bro-1',
    name: 'Triple Chocolate Fudge Brownie',
    category: 'brownies',
    categoryName: 'Brownies',
    price: 179,
    rating: 5.0,
    reviews: 220,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-dense, chewy chocolate brownie loaded with milk, dark, and white chocolate chunks.',
    badge: 'Bestseller',
    servings: '1 Large Square',
    ingredients: ['Dark Chocolate', 'Milk Choco Chips', 'Brown Sugar', 'Butter', 'Cocoa Powder']
  },
  {
    id: 'bro-2',
    name: 'Salted Caramel Walnut Brownie',
    category: 'brownies',
    categoryName: 'Brownies',
    price: 199,
    rating: 4.8,
    reviews: 88,
    image: 'https://images.unsplash.com/photo-1515037893149-de7f840978e2?auto=format&fit=crop&w=800&q=80',
    description: 'Fudge brownie with ribboned sea salt caramel swirl and slow-roasted California walnuts.',
    badge: 'Popular',
    servings: '1 Large Square',
    ingredients: ['California Walnuts', 'Sea Salt Caramel', 'Fudge Batter', 'Pure Butter']
  },

  // Cookies
  {
    id: 'coo-1',
    name: 'Giant Gooey Choco Chunk Cookie',
    category: 'cookies',
    categoryName: 'Cookies',
    price: 129,
    rating: 5.0,
    reviews: 280,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    description: 'Crisp golden edges with a molten, gooey center packed with oversized Belgian dark chocolate chunks.',
    badge: 'Bestseller',
    servings: '1 Palm-sized Cookie',
    ingredients: ['Belgian Chocolate Chunks', 'Brown Butter', 'Maldon Sea Salt', 'Brown Sugar']
  },
  {
    id: 'coo-2',
    name: 'French Macaron Gift Box (12 Pcs)',
    category: 'cookies',
    categoryName: 'Cookies',
    price: 899,
    rating: 4.9,
    reviews: 140,
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=800&q=80',
    description: 'Assorted authentic Parisian almond macarons: Pistachio, Salted Caramel, Rose, Dark Chocolate & Berry.',
    badge: 'Luxury Gift',
    servings: 'Box of 12 Macarons',
    ingredients: ['Almond Flour', 'Egg Whites', 'Cane Sugar', 'Fruit Ganache', 'Natural Flavours']
  }
];
