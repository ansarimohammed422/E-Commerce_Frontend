export const products = [
  // Bags
  {
    id: 'b1',
    name: 'Handcrafted Leather Tote Bag',
    price: 89.99,
    imageUrls: [
      'https://picsum.photos/seed/leather_tote_main/800/800',
      'https://picsum.photos/seed/leather_tote_angle/600/600',
      'https://picsum.photos/seed/leather_tote_detail/600/600'
    ],
    description: 'A spacious and stylish tote bag, handcrafted from premium quality genuine leather. Perfect for everyday use, with durable straps and a classic design.',
    category: 'Bags',
    sku: 'BAG-TOT-LTH-001',
    availability: 'In Stock',
    materials: 'Genuine Full-Grain Leather, Solid Brass Hardware, Cotton Lining',
    dimensions: '14" H x 16" W x 6" D | Strap drop: 10"',
    careInstructions: 'Wipe clean with a soft, damp cloth. Condition leather periodically. Avoid prolonged exposure to direct sunlight.',
    reviews: [
      { id: 1, user: 'Fashionista', rating: 5, comment: 'Absolutely love this tote! The leather is so soft.' },
    ]
  },
  {
    id: 'b2',
    name: 'Canvas Shopper Bag - Eco Print',
    price: 24.50,
    imageUrls: ['https://picsum.photos/seed/canvas_shopper/600/600'],
    description: 'Eco-friendly canvas shopper with a unique botanical print. Lightweight, durable, and ideal for groceries or a day out.',
    category: 'Bags',
    sku: 'BAG-SHP-CNV-002',
    availability: 'In Stock',
    reviews: []
  },
  {
    id: 'b3',
    name: 'Small Wooden Handle Clutch',
    price: 45.00,
    imageUrls: ['https://picsum.photos/seed/wood_clutch/600/600'],
    description: 'Elegant clutch bag featuring a beautiful polished wooden handle. Compact yet spacious enough for essentials.',
    category: 'Bags',
    sku: 'BAG-CLT-WDH-003',
    availability: 'Ships in 2-3 days',
    reviews: [
        { id: 2, user: 'StyleMaven', rating: 4, comment: 'Very chic, the wooden handle is a nice touch.'}
    ]
  },

  // Wooden Items
  {
    id: 'w1',
    name: 'Acacia Wood Coaster Set (4 pcs)',
    price: 19.99,
    imageUrls: [
      'https://picsum.photos/seed/wood_coasters_main/800/800',
      'https://picsum.photos/seed/wood_coasters_set/600/600',
      'https://picsum.photos/seed/wood_coasters_single/600/600'
    ],
    description: 'Set of four handcrafted coasters made from beautiful acacia wood. Protects your surfaces while adding a touch of natural elegance.',
    category: 'Wooden Items',
    sku: 'WDN-CST-ACA-001',
    availability: 'In Stock',
    materials: 'Solid Acacia Wood, Natural Oil Finish',
    dimensions: 'Each coaster: 4" Diameter x 0.4" H',
    careInstructions: 'Wipe clean with a damp cloth. Do not soak. Not dishwasher safe.',
    reviews: [
      { id: 3, user: 'Homebody', rating: 5, comment: 'These coasters are gorgeous and well-made!' }
    ]
  },
  {
    id: 'w2',
    name: 'Hand-Carved Wooden Bowl - Medium',
    price: 39.00,
    imageUrls: ['https://picsum.photos/seed/wood_bowl/600/600'],
    description: 'A unique, hand-carved decorative bowl made from sustainably sourced teak wood. Perfect as a centerpiece or for holding small items.',
    category: 'Wooden Items',
    sku: 'WDN-BWL-TEK-002',
    availability: 'In Stock',
    reviews: []
  },
  {
    id: 'w3',
    name: 'Wooden Desk Organizer',
    price: 28.75,
    imageUrls: ['https://picsum.photos/seed/wood_organizer/600/600'],
    description: 'Keep your desk tidy with this elegant wooden organizer. Features compartments for pens, notes, and other small office supplies.',
    category: 'Wooden Items',
    sku: 'WDN-ORG-DSK-003',
    availability: 'Out of Stock',
    reviews: [
      { id: 4, user: 'OfficePro', rating: 4, comment: 'Helps keep my desk neat. Looks good too.' }
    ]
  },

  // Wooden Boxes
  {
    id: 'x1',
    name: 'Engraved Keepsake Wooden Box',
    price: 55.00,
    imageUrls: [
      'https://picsum.photos/seed/wood_keepsake_box_closed/800/800',
      'https://picsum.photos/seed/wood_keepsake_box_open/600/600',
      'https://picsum.photos/seed/wood_keepsake_box_detail/600/600'
    ],
    description: 'Beautifully crafted wooden box with custom engraving options. Ideal for storing precious keepsakes, jewelry, or photos.',
    category: 'Wooden Boxes',
    sku: 'BOX-KSP-ENG-001',
    availability: 'In Stock',
    materials: 'Solid Pine Wood, Metal Clasp',
    dimensions: 'External: 8" L x 6" W x 4" H | Internal: 7" L x 5" W x 3" H',
    careInstructions: 'Dust with a soft, dry cloth. Avoid harsh chemicals.',
    reviews: [
      { id: 5, user: 'SentimentalSoul', rating: 5, comment: 'The engraving was perfect! Such a lovely box.' }
    ]
  },
  {
    id: 'x2',
    name: 'Small Cedarwood Jewelry Box',
    price: 32.50,
    imageUrls: ['https://picsum.photos/seed/wood_jewelry_box/600/600'],
    description: 'Aromatic cedarwood jewelry box with a soft velvet lining. Perfect for rings, earrings, and small trinkets.',
    category: 'Wooden Boxes',
    sku: 'BOX-JWL-CDR-002',
    availability: 'In Stock',
    reviews: []
  },
  {
    id: 'x3',
    name: 'Rustic Wooden Recipe Box',
    price: 29.99,
    imageUrls: ['https://picsum.photos/seed/wood_recipe_box/600/600'],
    description: 'Charming rustic wooden box designed to hold recipe cards. A great addition to any kitchen, keeping your favorite recipes organized.',
    category: 'Wooden Boxes',
    sku: 'BOX-REC-RST-003',
    availability: 'Ships in 2-3 days',
    reviews: []
  }
];