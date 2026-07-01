import { Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: "nike-tech-tracksuit",
    name: "Nike Tech Fleece Full Tracksuit",
    price: 9499,
    regular_price: 11999,
    on_sale: true,
    isNew: true,
    images: [
      {
        src: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800",
        alt: "Nike Tech Fleece Full Tracksuit Slate Grey"
      }
    ],
    description: "The legendary premium full tracksuit set combining structural comfort and clean athletic styling. Made with double-sided spacer fleece fabric that provides exceptional lightweight warmth, complete with iconic bonded zipper chest pockets, sleek drawstring hood, and custom tapered cuffed joggers.",
    short_description: "Premium fleece full tracksuit set with double-sided spacer insulation.",
    categories: ["Dry-Fit Apparel", "New Drops"],
    stock_status: "instock",
    rating: 4.9,
    attributes: [
      {
        name: "Color",
        options: ["Heather Grey", "Stealth Black", "Navy Blue"]
      },
      {
        name: "Size",
        options: ["S", "M", "L", "XL"]
      }
    ],
    reviews: [
      {
        id: "rev1",
        author: "Zain Malik",
        rating: 5,
        date: "2026-06-15",
        content: "Absolutely amazing fit! Extremely soft fabric and keeps you warm while looking super stylish. Same premium quality as turbobrandsfactory."
      }
    ]
  },
  {
    id: "adidas-tiro-trousers",
    name: "Adidas Tiro 21 Training Pants",
    price: 4499,
    regular_price: 5499,
    on_sale: true,
    images: [
      {
        src: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800",
        alt: "Adidas Tiro 21 Training Pants Black"
      }
    ],
    description: "The iconic football training track trousers featuring the signature triple stripes. Engineered with AEROREADY sweat-wicking dry-fit fabric to keep you dry and comfortable during intensive runs or gym sessions. Features secure zippered side pockets, a ribbed calf section, and tapered ankle zippers for quick transitions.",
    short_description: "Sweat-wicking AEROREADY football training trousers with tapered ankles.",
    categories: ["Dry-Fit Apparel"],
    stock_status: "instock",
    rating: 4.8,
    attributes: [
      {
        name: "Color",
        options: ["Core Black", "Shadow Navy"]
      },
      {
        name: "Size",
        options: ["S", "M", "L", "XL"]
      }
    ],
    reviews: []
  },
  {
    id: "ua-tech-tee",
    name: "Under Armour Tech Dry-Fit Tee",
    price: 3499,
    on_sale: false,
    images: [
      {
        src: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800",
        alt: "Under Armour Tech Dry-Fit Tee White"
      }
    ],
    description: "Designed for ultimate range of motion and high heat dispersion. Made from proprietary UA Tech dry-fit fabric that feels exceptionally natural and ultra-soft on the skin. Includes built-in quick-drying, anti-odor technology to keep you feeling crisp and smelling fresh all day.",
    short_description: "Ultra-soft UA Tech dry-fit athletic shirt with anti-odor mesh fibers.",
    categories: ["Dry-Fit Apparel"],
    stock_status: "instock",
    rating: 4.7,
    attributes: [
      {
        name: "Color",
        options: ["Chalk White", "Stealth Black", "Active Royal"]
      },
      {
        name: "Size",
        options: ["S", "M", "L", "XL"]
      }
    ],
    reviews: [
      {
        id: "rev2",
        author: "Hamza Shah",
        rating: 5,
        date: "2026-06-20",
        content: "Extremely breathable, lightweight, and dry. Ideal for hot Pakistani summers!"
      }
    ]
  },
  {
    id: "jordan-1-chicago",
    name: "Air Jordan 1 Retro High OG 'Chicago'",
    price: 17999,
    regular_price: 21999,
    on_sale: true,
    isNew: true,
    images: [
      {
        src: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&q=80&w=800",
        alt: "Air Jordan 1 Retro High Chicago Profile"
      }
    ],
    description: "The pinnacle of basketball heritage and urban streetwear. Crafted with premium high-grade leather panels, authentic high-contrast red and black color-blocking, a nylon mesh tongue, signature debossed Air Jordan Wings logo, and a classic rubber sole with an encapsulated Air cushioning unit.",
    short_description: "Premium leather retro high-top basketball sneaker in legendary colors.",
    categories: ["Shoes", "New Drops"],
    stock_status: "instock",
    rating: 5.0,
    attributes: [
      {
        name: "Color",
        options: ["Varsity Red/White-Black"]
      },
      {
        name: "Size",
        options: ["US 8", "US 9", "US 10", "US 11"]
      }
    ],
    reviews: [
      {
        id: "rev3",
        author: "Sheraz Khan",
        rating: 5,
        date: "2026-05-12",
        content: "Stunning replica quality! Leather is extremely soft and matches original down to the stitch. Worth every single rupee."
      }
    ]
  },
  {
    id: "adidas-samba-og",
    name: "Adidas Samba OG 'Core Black'",
    price: 15999,
    on_sale: false,
    images: [
      {
        src: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800",
        alt: "Adidas Samba OG Suede Toe"
      }
    ],
    description: "Born on the football pitch, now a global streetwear icon. The classic Samba OG features a premium soft leather upper, distinctive rich suede overlays on the T-toe, classic gold-foil 'Samba' branding, authentic triple stripes, and the vintage gum rubber outsole for timeless retro styling.",
    short_description: "Classic leather low-profile sneaker with iconic suede toe detail.",
    categories: ["Shoes"],
    stock_status: "instock",
    rating: 4.8,
    attributes: [
      {
        name: "Color",
        options: ["Core Black / White", "Cloud White / Black"]
      },
      {
        name: "Size",
        options: ["US 8", "US 9", "US 10", "US 11"]
      }
    ],
    reviews: []
  },
  {
    id: "nike-dunk-panda",
    name: "Nike Dunk Low 'Panda'",
    price: 14999,
    regular_price: 16999,
    on_sale: true,
    images: [
      {
        src: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800",
        alt: "Nike Dunk Low Panda Profile"
      }
    ],
    description: "The absolute modern cornerstone of street sneaker culture. Features highly polished, clean black-and-white color-blocked premium leather panels, a heavily padded low-cut collar for all-day comfort, clean retro midsole stitching, and a durable rubber cupsole with classic hoops pivot circles.",
    short_description: "Iconic retro black-and-white low-top lifestyle sneakers.",
    categories: ["Shoes"],
    stock_status: "instock",
    rating: 4.9,
    attributes: [
      {
        name: "Color",
        options: ["White/Black"]
      },
      {
        name: "Size",
        options: ["US 8", "US 9", "US 10", "US 11"]
      }
    ],
    reviews: []
  },
  {
    id: "yeezy-boost-350",
    name: "Adidas Yeezy Boost 350 V2 'Onyx'",
    price: 23999,
    on_sale: false,
    images: [
      {
        src: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800",
        alt: "Adidas Yeezy Boost 350 Onyx Triple Black"
      }
    ],
    description: "Experience the ultimate summit of performance cushion and street luxury. Sourced with a premium re-engineered Primeknit upper featuring monofilament side stripes, paired with the legendary full-length Adidas BOOST energy-returning midsole completely encased in a semi-translucent rib TPU shell.",
    short_description: "Re-engineered Primeknit lifestyle sneaker with full-length Boost cushioning.",
    categories: ["Shoes", "New Drops"],
    stock_status: "instock",
    rating: 4.9,
    attributes: [
      {
        name: "Color",
        options: ["Onyx Black", "Slate Grey", "Bone White"]
      },
      {
        name: "Size",
        options: ["US 8", "US 9", "US 10", "US 11"]
      }
    ],
    reviews: []
  },
  {
    id: "ua-fleece-hoodie",
    name: "Under Armour Storm Fleece Hoodie",
    price: 6499,
    regular_price: 7999,
    on_sale: true,
    images: [
      {
        src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
        alt: "Under Armour Storm Fleece Hoodie"
      }
    ],
    description: "High-performance training hoodie engineered with Under Armour Storm water-repellent technology. Features a soft, highly brushed fleece interior that locks in body heat for premium comfort, a front kangaroo storage pouch, and a drawcord adjustable scuba hood structure.",
    short_description: "Water-repellent training fleece hoodie with brushed insulated interior.",
    categories: ["Dry-Fit Apparel"],
    stock_status: "instock",
    rating: 4.6,
    attributes: [
      {
        name: "Color",
        options: ["Charcoal Grey", "Pitch Black", "Cyber Blue"]
      },
      {
        name: "Size",
        options: ["S", "M", "L", "XL"]
      }
    ],
    reviews: []
  },
  {
    id: "nike-af1-white",
    name: "Nike Air Force 1 '07 Triple White",
    price: 15499,
    on_sale: false,
    images: [
      {
        src: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=800",
        alt: "Nike Air Force 1 '07 Triple White Side view"
      }
    ],
    description: "The pristine legendary classic in crisp triple-white premium leather. Designed with durable stitched leather overlays, a clean metal lace deubré, comfortable padded low-cut ankle collar, and the original Nike Air sole unit in the heel for resilient cushioning and unmatched heritage look.",
    short_description: "Pristine triple-white premium leather low-top heritage sneakers.",
    categories: ["Shoes"],
    stock_status: "instock",
    rating: 4.8,
    attributes: [
      {
        name: "Color",
        options: ["Triple White"]
      },
      {
        name: "Size",
        options: ["US 8", "US 9", "US 10", "US 11"]
      }
    ],
    reviews: []
  },
  {
    id: "yeezy-slide-onyx",
    name: "Adidas Yeezy Slide 'Onyx'",
    price: 7499,
    regular_price: 8999,
    on_sale: true,
    images: [
      {
        src: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&q=80&w=800",
        alt: "Adidas Yeezy Slide Onyx Profile"
      }
    ],
    description: "The absolute summit of minimalist luxury casual wear. Formulated with lightweight, high-durability injected EVA foam. The comfortable soft top layer in the footbed offers immediate step-in cushioning, while the heavy-traction deep serrated outsole grooves ensure supreme grip.",
    short_description: "Ultra-cushioned injected EVA foam slides with deep groove outsoles.",
    categories: ["Shoes"],
    stock_status: "instock",
    rating: 4.7,
    attributes: [
      {
        name: "Color",
        options: ["Onyx Black", "Pure Ochre", "Resin Green"]
      },
      {
        name: "Size",
        options: ["US 8", "US 9", "US 10", "US 11"]
      }
    ],
    reviews: []
  }
];
