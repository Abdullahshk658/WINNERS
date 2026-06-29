import { Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: "3",
    name: "WINNERS AeroDry Tech Training Tee",
    price: 3499,
    on_sale: false,
    images: [
      {
        src: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800",
        alt: "WINNERS AeroDry Tech Training Tee Minimalist White"
      }
    ],
    description: "Stay perfectly dry through the most intense routines. The AeroDry Tech Training Tee is engineered using flat-lock anti-chafing seams and high-ventilation microfiber mesh. Naturally odor-resistant and ultra-lightweight, it pulls sweat away from your skin instantly to keep you comfortable.",
    short_description: "Ultra-ventilation microfiber dry-fit sport tee featuring flat-lock anti-chafing seams.",
    categories: ["Dry-Fit Apparel"],
    stock_status: "instock",
    rating: 4.7,
    attributes: [
      {
        name: "Color",
        options: ["Chalk White", "Stealth Black", "Neon Lime"]
      },
      {
        name: "Size",
        options: ["S", "M", "L", "XL"]
      }
    ],
    reviews: [
      {
        id: "r4",
        author: "Lucas Rivera",
        rating: 5,
        date: "2026-04-20",
        content: "Super breathable and doesn't cling to you when you sweat. The fit is perfect—slightly athletic but not restrictive."
      }
    ]
  },
  {
    id: "4",
    name: "WINNERS Vapor Knit Training Jogger",
    price: 5999,
    regular_price: 6999,
    on_sale: true,
    images: [
      {
        src: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800",
        alt: "WINNERS Vapor Knit Training Jogger Slate Black"
      }
    ],
    description: "Designed for track performance and premium athletic lounging. Crafted from an organic elasticated cotton-poly blend with laser-cut ventilation zones behind the knees. Features an adjustable secure drawcord, waterproof zipper pockets, and moisture-wicking technology to repel water and lock in performance.",
    short_description: "Four-way stretch dry-fit athletic pants with laser-cut ventilation and secure zip pockets.",
    categories: ["Dry-Fit Apparel", "New Drops"],
    stock_status: "instock",
    rating: 4.6,
    attributes: [
      {
        name: "Color",
        options: ["Stealth Black", "Flax Grey"]
      },
      {
        name: "Size",
        options: ["S", "M", "L", "XL"]
      }
    ],
    reviews: []
  },
  {
    id: "9",
    name: "WINNERS Apex Dry-Fit Athletic Trousers",
    price: 4999,
    on_sale: false,
    images: [
      {
        src: "https://images.unsplash.com/photo-1517438984742-1262db08379e?auto=format&fit=crop&q=80&w=800",
        alt: "WINNERS Apex Dry-Fit Athletic Trousers Profile"
      }
    ],
    description: "Premium dry-fit trousers tailored for explosive training or high-mileage runs. Crafted with breathable, flexible, four-way stretch fabric that actively wicks moisture away from the body. Features zip pockets, comfortable rib waistband, and tapered ankle zippers for easy on-and-off transition.",
    short_description: "Tailored four-way stretch dry-fit trousers with tapered ankles and zippered storage.",
    categories: ["Dry-Fit Apparel"],
    stock_status: "instock",
    rating: 4.9,
    isNew: true,
    attributes: [
      {
        name: "Color",
        options: ["Stealth Black", "Slate Grey"]
      },
      {
        name: "Size",
        options: ["S", "M", "L", "XL"]
      }
    ],
    reviews: [
      {
        id: "r5",
        author: "Zain Ahmed",
        rating: 5,
        date: "2026-06-25",
        content: "Outstanding quality. Super lightweight and completely sweat-proof. The tapered design looks incredibly sleek!"
      }
    ]
  },
  {
    id: "6",
    name: "WINNERS Stealth Dry-Fit Compression Vest",
    price: 2799,
    on_sale: false,
    images: [
      {
        src: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800",
        alt: "WINNERS Stealth Dry-Fit Compression Vest"
      }
    ],
    description: "Get unmatched muscle support and heat regulation. Made of highly elastic compression knit that provides graduated pressure to support major upper body muscle groups, this top is treated with dynamic thermoregulation fabric that cools down rapidly as you begin warming up.",
    short_description: "Graduated dry-fit compression knit base layer with active thermoregulating tech.",
    categories: ["Dry-Fit Apparel"],
    stock_status: "instock",
    rating: 4.5,
    attributes: [
      {
        name: "Color",
        options: ["Stealth Black", "Cyber Blue"]
      },
      {
        name: "Size",
        options: ["S", "M", "L", "XL"]
      }
    ],
    reviews: []
  },
  {
    id: "7",
    name: "WINNERS Elite Hydro-Shield Windbreaker",
    price: 8499,
    on_sale: false,
    images: [
      {
        src: "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&q=80&w=800",
        alt: "WINNERS Elite Hydro-Shield Windbreaker in Motion"
      }
    ],
    description: "Don't let the weather dictate your workout. The Hydro-Shield Windbreaker is built with an ultra-light ripstop fabric that offers highly windproof protection and DWR water resistance. Designed with ventilated back wings, adjustable drawcords, and full packability into its own chest pocket.",
    short_description: "Ripstop packable running windbreaker with DWR water-resistant coat.",
    categories: ["Dry-Fit Apparel", "New Drops"],
    stock_status: "instock",
    rating: 4.8,
    attributes: [
      {
        name: "Color",
        options: ["Stealth Black", "Cyber Blue", "Chalk White"]
      },
      {
        name: "Size",
        options: ["S", "M", "L", "XL"]
      }
    ],
    reviews: []
  },
  {
    id: "1",
    name: "WINNERS Phantom Fly Sneaker",
    price: 17999,
    regular_price: 21999,
    on_sale: true,
    images: [
      {
        src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
        alt: "WINNERS Phantom Fly Sneaker Scarlet Profile"
      },
      {
        src: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800",
        alt: "WINNERS Phantom Fly Sneaker Electric Green Variant"
      }
    ],
    description: "Built for explosive speed and ultimate style, the WINNERS Phantom Fly Sneaker features an ultra-responsive foam sole and a highly breathable precision-knit upper. Incorporating carbon-fiber spring tech within the midsole, this footwear delivers maximum energy return with every stride while establishing a striking high-contrast lifestyle look.",
    short_description: "Ultra-breathable precision-knit sneaker with carbon-fiber energy-returning midsole.",
    categories: ["Shoes", "New Drops"],
    stock_status: "instock",
    rating: 4.9,
    isNew: true,
    attributes: [
      {
        name: "Color",
        options: ["Neon Lime", "Cyber Blue", "Stealth Black"]
      },
      {
        name: "Size",
        options: ["US 8", "US 9", "US 10", "US 11"]
      }
    ],
    reviews: [
      {
        id: "r1",
        author: "Marcus Vance",
        rating: 5,
        date: "2026-05-12",
        content: "Outstanding comfort! The carbon-fiber energy return is very noticeable during sprints, and the neon accents look incredibly premium in person."
      },
      {
        id: "r2",
        author: "Sarah Jenkins",
        rating: 4,
        date: "2026-06-01",
        content: "Sleek and incredibly light. Perfect for fast runs or just walking around. Highly recommend going true to size."
      }
    ]
  },
  {
    id: "2",
    name: "WINNERS Apex Knit Trainer V2",
    price: 13999,
    on_sale: false,
    images: [
      {
        src: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800",
        alt: "WINNERS Apex Knit Trainer V2 Slate Side view"
      },
      {
        src: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800",
        alt: "WINNERS Apex Knit Trainer V2 Alternate View"
      }
    ],
    description: "The WINNERS Apex Knit Trainer V2 represents the pinnacle of multi-directional stability. Crafted with a proprietary stretch weave that adapts to your foot, it features reinforced lateral TPU wraps to lock down your heel during high-intensity training and heavy lifts, and a zero-drag outsole configuration.",
    short_description: "Proprietary stretch-weave cross trainer with lateral TPU heel-locking structures.",
    categories: ["Shoes"],
    stock_status: "instock",
    rating: 4.8,
    attributes: [
      {
        name: "Color",
        options: ["Stealth Black", "Cyber Blue", "Chalk White"]
      },
      {
        name: "Size",
        options: ["US 8", "US 9", "US 10", "US 11"]
      }
    ],
    reviews: [
      {
        id: "r3",
        author: "Darnell Carter",
        rating: 5,
        date: "2026-06-15",
        content: "Fantastic lock-down feel. I do a lot of lateral shuttle runs and weight training; these hold up beautifully with zero foot slip inside the shoe."
      }
    ]
  },
  {
    id: "5",
    name: "WINNERS Quantum Carbon Marathon Shoe",
    price: 24999,
    on_sale: false,
    images: [
      {
        src: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800",
        alt: "WINNERS Quantum Carbon Marathon Shoe Profile"
      }
    ],
    description: "Our elite racing shoe designed for breaking personal records. Integrating a full-length, specialized curved carbon plate beneath dynamic cushioning foam, the Quantum Carbon maximizes energy return and maintains high-efficiency posture over 26.2 miles. Extremely lightweight engineered mesh upper guarantees zero excess weight.",
    short_description: "Curved carbon-fiber plate racing shoe designed for record-breaking endurance.",
    categories: ["Shoes", "New Drops"],
    stock_status: "instock",
    rating: 5.0,
    attributes: [
      {
        name: "Color",
        options: ["Neon Lime", "Chalk White"]
      },
      {
        name: "Size",
        options: ["US 8", "US 9", "US 10", "US 11"]
      }
    ],
    reviews: []
  },
  {
    id: "8",
    name: "WINNERS Streetwear Neon Runner",
    price: 15499,
    regular_price: 18999,
    on_sale: true,
    images: [
      {
        src: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800",
        alt: "WINNERS Streetwear Neon Runner"
      }
    ],
    description: "Combine lifestyle aesthetics with ultimate running performance. The WINNERS Streetwear Neon Runner features a glow-in-the-dark reflective heel cup, high-rebound responsive midsole cushioning, and a heavy-traction rubber outsole ready to take on sleek urban wet streets with style.",
    short_description: "High-visibility urban sneaker with high-traction rubber outsoles and reflective details.",
    categories: ["Shoes"],
    stock_status: "outofstock",
    rating: 4.7,
    attributes: [
      {
        name: "Color",
        options: ["Neon Lime", "Stealth Black"]
      },
      {
        name: "Size",
        options: ["US 8", "US 9", "US 10", "US 11"]
      }
    ],
    reviews: []
  }
];
