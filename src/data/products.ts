import { Product } from "@/types";

export const PRODUCTS: Product[] = [
  // ==========================================
  // ELECTRONICS: TELEVISIONS
  // ==========================================
  {
    id: "prod-sony-bravia-xr-65",
    slug: "sony-bravia-xr-65-inch-4k-oled-tv",
    sku: "SH-EL-TV-001",
    name: "Sony Bravia XR 65-Inch 4K Ultra HD Smart OLED TV",
    modelNumber: "XR-65A80L",
    brand: "Sony",
    department: "electronics",
    categorySlug: "televisions",
    categoryName: "Televisions",
    mrp: 249900,
    offerPrice: 189990,
    discountPercentage: 24,
    rating: 4.9,
    reviewCount: 142,
    inStock: true,
    isFeatured: true,
    isTrending: true,
    badge: "Best Seller",
    shortDescription: "Cognitive Processor XR delivers life-like contrast, pure OLED blacks, Acoustic Surface Audio+ and Google TV with PS5 gaming optimization.",
    description: [
      "The Sony Bravia XR-65A80L brings pure OLED contrast and sound in harmony. Powered by the groundbreaking Cognitive Processor XR, every scene is analyzed and cross-referenced just like how the human brain perceives depth and color.",
      "Acoustic Surface Audio+ turns the screen itself into a multi-channel speaker, ensuring dialogues emerge directly from actors' lips. Perfect for cinematic movies, live sports and next-generation 4K 120Hz console gaming.",
      "Backed by official Sony India warranty, with free doorstep installation and demonstration by certified technicians."
    ],
    images: [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1577979749830-f1d742b96791?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "Cognitive Processor XR with XR Triluminos Pro & OLED Contrast",
      "Acoustic Surface Audio+ with Dolby Atmos & DTS Digital Surround",
      "HDMI 2.1 with 4K@120fps, VRR and Auto Low Latency Mode (ALLM)",
      "Hands-free Google TV with AirPlay 2 and Chromecast built-in",
      "Includes premium metal flush-surface stand and voice remote"
    ],
    warranty: "1 Year Comprehensive + 2 Years Additional Panel Warranty by Sony India",
    technicalSpecs: {
      screenSize: "65 Inches (164 cm)",
      displayTechnology: "OLED",
      resolution: "4K Ultra HD (3840 x 2160)",
      refreshRate: "120 Hz Native",
      smartTvOs: "Google TV (Android 12)",
      soundOutput: "50 Watts (Acoustic Surface Audio+)",
      ports: "4 HDMI (2x HDMI 2.1), 2 USB, Optical Out, Ethernet, eARC",
      connectivity: "Wi-Fi 6 (Dual Band), Bluetooth 5.2",
      powerConsumption: "410 W (Max), 0.5 W (Standby)",
      warrantyPeriod: "3 Years Total Panel Warranty"
    },
    freeDelivery: true,
    installationAvailable: true
  },
  {
    id: "prod-samsung-neo-qled-55",
    slug: "samsung-55-inch-neo-qled-4k-smart-tv",
    sku: "SH-EL-TV-002",
    name: "Samsung 55-Inch Neo QLED 4K Smart TV",
    modelNumber: "QA55QN85C",
    brand: "Samsung",
    department: "electronics",
    categorySlug: "televisions",
    categoryName: "Televisions",
    mrp: 144900,
    offerPrice: 104990,
    discountPercentage: 28,
    rating: 4.8,
    reviewCount: 96,
    inStock: true,
    isFeatured: true,
    isSpecialDeal: true,
    badge: "Festive Offer",
    shortDescription: "Quantum Matrix Technology with Mini LEDs, Neural Quantum Processor 4K, Dolby Atmos and NeoSlim ultra-sleek design.",
    description: [
      "Samsung Neo QLED QA55QN85C represents the pinnacle of Mini LED engineering. Ultra-precise light control reveals unbelievable details in both the darkest shadows and brightest highlights.",
      "Neural Quantum Processor 4K uses 20 neural networks to upscale non-4K content frame-by-frame. With anti-reflection coating and ultra viewing angle, enjoy flawless viewing from anywhere in your living room."
    ],
    images: [
      "https://images.unsplash.com/photo-1577979749830-f1d742b96791?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "Quantum Matrix Technology with Mini LED Backlight",
      "Neural Quantum Processor 4K with AI Upscaling",
      "Dolby Atmos with Object Tracking Sound (OTS)",
      "SolarCell Smart Remote – No disposable batteries needed"
    ],
    warranty: "1 Year Standard + 1 Year Additional on Panel by Samsung India",
    technicalSpecs: {
      screenSize: "55 Inches (138 cm)",
      displayTechnology: "Neo QLED (Mini LED)",
      resolution: "4K (3840 x 2160)",
      refreshRate: "120 Hz",
      smartTvOs: "Tizen OS",
      soundOutput: "60 Watts 2.2.2 Ch",
      ports: "4 HDMI 2.1, 2 USB, Optical, LAN",
      connectivity: "Wi-Fi 5, Bluetooth 5.2"
    },
    freeDelivery: true,
    installationAvailable: true
  },
  {
    id: "prod-lg-oled-c3-48",
    slug: "lg-48-inch-c3-series-4k-oled-tv",
    sku: "SH-EL-TV-003",
    name: "LG 48-Inch C3 Series OLED evo 4K Smart TV",
    modelNumber: "OLED48C3PSA",
    brand: "LG",
    department: "electronics",
    categorySlug: "televisions",
    categoryName: "Televisions",
    mrp: 129990,
    offerPrice: 89990,
    discountPercentage: 31,
    rating: 4.8,
    reviewCount: 78,
    inStock: true,
    badge: "Gamer's Choice",
    shortDescription: "LG OLED evo with α9 AI Processor Gen6, 0.1ms response time, NVIDIA G-Sync, AMD FreeSync and Dolby Vision IQ.",
    description: [
      "The benchmark for premium compact entertainment and console gaming. LG's self-lit OLED pixels create infinite contrast with zero backlight bleed, accompanied by webOS 23 and the legendary LG Magic Remote."
    ],
    images: [
      "https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "OLED evo panel powered by α9 AI 4K Gen6 Processor",
      "NVIDIA G-SYNC, AMD FreeSync Premium, VRR support",
      "Dolby Vision IQ & Dolby Atmos surround",
      "Hands-free voice recognition with AI ThinQ"
    ],
    warranty: "3 Years Comprehensive Panel Warranty by LG India",
    technicalSpecs: {
      screenSize: "48 Inches",
      displayTechnology: "OLED evo",
      resolution: "4K UHD (3840 x 2160)",
      refreshRate: "120 Hz",
      smartTvOs: "webOS 23",
      soundOutput: "40 Watts (2.2 Channel)"
    },
    freeDelivery: true,
    installationAvailable: true
  },

  // ==========================================
  // ELECTRONICS: REFRIGERATORS
  // ==========================================
  {
    id: "prod-samsung-653l-sbs",
    slug: "samsung-653l-side-by-side-inverter-refrigerator",
    sku: "SH-EL-REF-001",
    name: "Samsung 653 Litre 3-Door Side-by-Side Inverter Refrigerator",
    modelNumber: "RS76CG8003S9",
    brand: "Samsung",
    department: "electronics",
    categorySlug: "refrigerators",
    categoryName: "Refrigerators",
    mrp: 119900,
    offerPrice: 82990,
    discountPercentage: 31,
    rating: 4.8,
    reviewCount: 114,
    inStock: true,
    isFeatured: true,
    badge: "Family Pick",
    shortDescription: "SpaceMax design with convertible 5-in-1 modes, Digital Inverter compressor with 20-year warranty and SmartThings AI energy saving.",
    description: [
      "Fit more food with a spacious 653 liters interior. Unique SpaceMax technology uses high-efficiency urethane insulation so the walls can be much thinner without compromising energy efficiency.",
      "Twin Cooling Plus optimizes the temperature and humidity in the fridge and freezer with independent evaporators, preventing odors from mixing."
    ],
    images: [
      "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "SpaceMax Technology – Thinner walls, bigger interior storage",
      "Smart Convertible 5-in-1 flexible zones",
      "Digital Inverter Compressor with 20-Year Compressor Warranty",
      "Built-in Wi-Fi with Samsung SmartThings AI Energy mode"
    ],
    warranty: "1 Year Comprehensive + 20 Years on Digital Inverter Compressor",
    technicalSpecs: {
      capacity: "653 Litres",
      compressorType: "Digital Inverter",
      energyRating: "Smart Inverter (3-Star equivalent SBS)",
      coolingTechnology: "Twin Cooling Plus",
      dimensions: "91.2 x 71.6 x 178 cm",
      weight: "101 kg",
      color: "Refined Inox / Silver",
      warrantyPeriod: "20 Years on Compressor"
    },
    freeDelivery: true,
    installationAvailable: true
  },
  {
    id: "prod-lg-343l-double-door",
    slug: "lg-343l-3-star-smart-inverter-double-door-refrigerator",
    sku: "SH-EL-REF-002",
    name: "LG 343 Litre 3-Star Smart Inverter Frost-Free Double Door Refrigerator",
    modelNumber: "GL-S382SDSX",
    brand: "LG",
    department: "electronics",
    categorySlug: "refrigerators",
    categoryName: "Refrigerators",
    mrp: 47990,
    offerPrice: 34990,
    discountPercentage: 27,
    rating: 4.7,
    reviewCount: 230,
    inStock: true,
    badge: "Top Seller",
    shortDescription: "Door Cooling+ with Multi Air Flow, Convertible fridge/freezer, Smart Inverter Compressor and Toughened Glass Shelves.",
    description: [
      "Keep food fresher up to twice as long. Door Cooling+ delivers cold air to areas of the fridge where cold air is lost easily, providing 35% faster cooling compared to conventional systems."
    ],
    images: [
      "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "Door Cooling+ and Multi Air Flow Venting",
      "Smart Inverter Compressor with 10-Year Warranty",
      "Express Freeze & Convertible storage",
      "Stabilizer-free operation (100V-310V)"
    ],
    warranty: "1 Year Comprehensive + 10 Years on Smart Inverter Compressor",
    technicalSpecs: {
      capacity: "343 Litres",
      compressorType: "Smart Inverter",
      energyRating: "3 Star (BEE 2024 Standards)",
      coolingTechnology: "Door Cooling+ Multi Air Flow"
    },
    freeDelivery: true,
    installationAvailable: true
  },

  // ==========================================
  // ELECTRONICS: WASHING MACHINES
  // ==========================================
  {
    id: "prod-bosch-8kg-front-load",
    slug: "bosch-8kg-5-star-inverter-front-load-washing-machine",
    sku: "SH-EL-WM-001",
    name: "Bosch Serie 6 8kg 5-Star Fully Automatic Front Load Washing Machine",
    modelNumber: "WAJ2846WIN",
    brand: "Bosch",
    department: "electronics",
    categorySlug: "washing-machines",
    categoryName: "Washing Machines",
    mrp: 52990,
    offerPrice: 37990,
    discountPercentage: 28,
    rating: 4.9,
    reviewCount: 167,
    inStock: true,
    isFeatured: true,
    badge: "German Quality",
    shortDescription: "EcoSilence Drive brushless motor, Anti-Wrinkle feature, Anti-Stain program and VarioDrum for gentle, whisper-quiet fabric care.",
    description: [
      "Engineered in Germany, the Bosch Serie 6 front load delivers whisper-quiet wash cycles with frictionless EcoSilence Drive motor. Certified 5-star energy rating with active water management to optimize every drop."
    ],
    images: [
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "EcoSilence Drive brushless inverter motor with 12-Year Warranty",
      "Anti-Stain program effectively removes 4 stubborn Indian stains",
      "Anti-Tangle & Anti-Wrinkle feature for easier ironing",
      "SpeedPerfect cuts cycle time by up to 65% with pristine results"
    ],
    warranty: "2 Years Comprehensive + 12 Years on EcoSilence Drive Motor",
    technicalSpecs: {
      capacity: "8.0 kg",
      motorSpeed: "1400 RPM",
      energyRating: "5 Star",
      washPrograms: "15 Wash Programs including Hygiene, Cotton, Wool, Delicates",
      warrantyPeriod: "12 Years on Motor"
    },
    freeDelivery: true,
    installationAvailable: true
  },

  // ==========================================
  // ELECTRONICS: AIR CONDITIONERS
  // ==========================================
  {
    id: "prod-daikin-1-5t-5star-ac",
    slug: "daikin-1-5-ton-5-star-inverter-split-air-conditioner",
    sku: "SH-EL-AC-001",
    name: "Daikin 1.5 Ton 5-Star Triple Display Inverter Split AC",
    modelNumber: "MTKM50U",
    brand: "Daikin",
    department: "electronics",
    categorySlug: "air-conditioners",
    categoryName: "Air Conditioners",
    mrp: 67200,
    offerPrice: 45990,
    discountPercentage: 32,
    rating: 4.9,
    reviewCount: 304,
    inStock: true,
    isFeatured: true,
    isTrending: true,
    badge: "Heavy Duty Cooling",
    shortDescription: "Patented Swing Compressor, Dew Clean Technology, 3D Airflow, PM 2.5 air purification and extreme cooling up to 54°C.",
    description: [
      "Daikin's flagship 1.5 Ton 5-Star inverter split AC is designed to conquer severe Indian summer temperatures up to 54°C without tripping. Triple display shows set temperature, room temperature and live power consumption in kW.",
      "Dew Clean technology cleans the indoor unit coil with condensate water at the touch of a button, ensuring fresh, odor-free cooling year-round."
    ],
    images: [
      "https://images.unsplash.com/photo-1614633833026-07204481358d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "Patented Swing Inverter Compressor with 10-Year Warranty",
      "Triple Display: Live Power Consumption, Room & Set Temp",
      "Dew Clean auto-cleaning mechanism for pristine indoor coils",
      "100% Copper Condenser with Anti-Corrosion Hydrophilic Blue Fins",
      "Cools reliably even at ambient 54°C"
    ],
    warranty: "1 Year Unit + 5 Years PCB + 10 Years on Compressor by Daikin India",
    technicalSpecs: {
      capacity: "1.5 Ton (5000 W)",
      energyRating: "5 Star (ISEER 5.2)",
      compressorType: "Swing Inverter",
      coolingTechnology: "3D Airflow with Coanda Airflow",
      connectivity: "Wi-Fi Ready / Smart Remote",
      warrantyPeriod: "10 Years on Compressor"
    },
    freeDelivery: true,
    installationAvailable: true
  },

  // ==========================================
  // ELECTRONICS: SMARTPHONES & LAPTOPS
  // ==========================================
  {
    id: "prod-apple-iphone-16-pro",
    slug: "apple-iphone-16-pro-max-256gb-desert-titanium",
    sku: "SH-EL-MOB-001",
    name: "Apple iPhone 16 Pro Max 256GB - Desert Titanium",
    modelNumber: "MYWV3HN/A",
    brand: "Apple",
    department: "electronics",
    categorySlug: "smartphones",
    categoryName: "Smartphones",
    mrp: 144900,
    offerPrice: 139900,
    discountPercentage: 3,
    rating: 5.0,
    reviewCount: 88,
    inStock: true,
    isFeatured: true,
    badge: "New Flagship",
    shortDescription: "Grade 5 Titanium design, Camera Control button, 48MP Fusion camera with 4K 120 fps Dolby Vision and A18 Pro chip.",
    description: [
      "The ultimate iPhone. Built with grade 5 titanium featuring a new refined Desert Titanium micro-blasted finish. Camera Control gives you an easier way to quickly access camera tools like zoom and depth of field.",
      "A18 Pro powers Apple Intelligence, console-level ray-traced gaming and industry-leading battery endurance."
    ],
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02560?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "6.9-Inch Super Retina XDR display with ProMotion 120Hz",
      "A18 Pro chip with 6-core GPU and hardware ray tracing",
      "48MP Fusion + 48MP Ultra Wide + 5x Telephoto optical zoom",
      "Tactile Camera Control button and Action Button",
      "All-day battery life with USB-C 3.0 speeds"
    ],
    warranty: "1 Year Apple Official International & India Warranty",
    technicalSpecs: {
      screenSize: "6.9 Inches OLED",
      processor: "A18 Pro Bionic",
      storage: "256 GB NVMe",
      batteryLife: "Up to 33 hours video playback",
      connectivity: "5G, Wi-Fi 7, Bluetooth 5.3, Ultra Wideband 2"
    },
    freeDelivery: true,
    installationAvailable: false
  },
  {
    id: "prod-apple-macbook-air-m3",
    slug: "apple-macbook-air-15-inch-m3-chip-512gb",
    sku: "SH-EL-LAP-001",
    name: "Apple MacBook Air 15.3-Inch Liquid Retina Display - M3 Chip",
    modelNumber: "MXD43HN/A",
    brand: "Apple",
    department: "electronics",
    categorySlug: "laptops",
    categoryName: "Laptops",
    mrp: 154900,
    offerPrice: 139990,
    discountPercentage: 10,
    rating: 4.9,
    reviewCount: 65,
    inStock: true,
    badge: "Editor's Choice",
    shortDescription: "Apple M3 8-core CPU, 10-core GPU, 16GB Unified Memory, 512GB SSD in a fanless, whisper-silent 11.5mm aluminum chassis.",
    description: [
      "The world's most popular 15-inch laptop is supercharged by the Apple M3 chip. Strikingly thin with up to 18 hours of battery life, immersive 6-speaker sound system with Spatial Audio, and dual external display support."
    ],
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "Apple M3 8-core CPU and 10-core GPU with hardware ray tracing",
      "15.3-inch Liquid Retina display with 500 nits brightness and True Tone",
      "18 hours of all-day battery endurance",
      "MagSafe 3 charging, 2x Thunderbolt / USB 4 ports, headphone jack"
    ],
    warranty: "1 Year Official Apple Warranty",
    technicalSpecs: {
      processor: "Apple M3",
      ram: "16 GB Unified Memory",
      storage: "512 GB High-Speed SSD",
      batteryLife: "Up to 18 Hours",
      weight: "1.51 kg",
      screenSize: "15.3 Inches"
    },
    freeDelivery: true,
    installationAvailable: false
  },

  // ==========================================
  // ELECTRONICS: KITCHEN APPLIANCES & ACCESSORIES
  // ==========================================
  {
    id: "prod-philips-airfryer-xxl",
    slug: "philips-smart-sensing-airfryer-xxl-7-2l",
    sku: "SH-EL-KIT-001",
    name: "Philips Connected Airfryer XXL 7.2 Litre Smart Sensing",
    modelNumber: "HD9880/90",
    brand: "Philips",
    department: "electronics",
    categorySlug: "kitchen-appliances",
    categoryName: "Kitchen Appliances",
    mrp: 29995,
    offerPrice: 21990,
    discountPercentage: 27,
    rating: 4.8,
    reviewCount: 180,
    inStock: true,
    badge: "Healthy Living",
    shortDescription: "Rapid CombiAir technology, food thermometer probe, NutriU app integration and up to 90% less oil cooking.",
    description: [
      "Enjoy crispy guilt-free snacks and gourmet meals with Philips' largest 7.2L family capacity airfryer. Integrated food thermometer guarantees meats and bakes are cooked to exact perfection."
    ],
    images: [
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "7.2 Litre family capacity (cooks up to 1.4kg fries or whole chicken)",
      "Integrated Core Food Thermometer for precision doneness",
      "Rapid CombiAir with high, low and dynamic airflow modes",
      "QuickClean basket with non-stick coating & dishwasher safe"
    ],
    warranty: "2 Years Worldwide Guarantee by Philips",
    technicalSpecs: {
      capacity: "7.2 Litres (1.4 kg)",
      powerConsumption: "2200 W",
      connectivity: "Wi-Fi Connected with NutriU App"
    },
    freeDelivery: true,
    installationAvailable: false
  },
  {
    id: "prod-sony-wh-1000xm5",
    slug: "sony-wh-1000xm5-wireless-noise-cancelling-headphones",
    sku: "SH-EL-ACC-001",
    name: "Sony WH-1000XM5 Premium Wireless Noise Cancelling Headphones",
    modelNumber: "WH-1000XM5/BM",
    brand: "Sony",
    department: "electronics",
    categorySlug: "accessories",
    categoryName: "Accessories",
    mrp: 34990,
    offerPrice: 26990,
    discountPercentage: 23,
    rating: 4.9,
    reviewCount: 310,
    inStock: true,
    badge: "Audiophile Pick",
    shortDescription: "Industry-leading noise cancellation with two processors and 8 microphones, LDAC Hi-Res audio, and 30-hour battery life.",
    description: [
      "The gold standard in noise cancelling headphones. Dual processors control eight microphones to cancel high and mid frequency ambient noise like never before, from airplane roar to cafe voices."
    ],
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "Auto NC Optimizer optimizes noise cancelling based on wearing conditions",
      "Specially designed 30mm carbon fiber driver unit for pure acoustics",
      "Crystal clear hands-free calling with 4 beamforming microphones",
      "Multipoint connection pairs with 2 Bluetooth devices simultaneously"
    ],
    warranty: "1 Year Official Sony Warranty",
    technicalSpecs: {
      batteryLife: "30 Hours (NC On), 40 Hours (NC Off)",
      connectivity: "Bluetooth 5.2 (LDAC, AAC, SBC)",
      weight: "250 grams"
    },
    freeDelivery: true,
    installationAvailable: false
  },

  // ==========================================
  // FURNITURE: SOFAS & LIVING ROOM
  // ==========================================
  {
    id: "prod-suhag-chesterfield-sofa",
    slug: "suhag-royal-chesterfield-3-plus-2-velvet-sofa-set",
    sku: "SH-FN-SOF-001",
    name: "SUHAG Royal Chesterfield 3+2 Handcrafted Velvet Sofa Set",
    modelNumber: "SH-CHEST-032",
    brand: "SUHAG Bespoke",
    department: "furniture",
    categorySlug: "sofas",
    categoryName: "Sofas & Loungers",
    mrp: 145000,
    offerPrice: 98990,
    discountPercentage: 32,
    rating: 5.0,
    reviewCount: 47,
    inStock: true,
    isFeatured: true,
    isTrending: true,
    badge: "Masterpiece",
    shortDescription: "Deep button-tufted upholstery in royal jewel-tone velvet, kiln-dried seasoned solid Sal wood frame, high-density 40D foam cushioning and hand-carved mahogany legs.",
    description: [
      "The SUHAG Royal Chesterfield is a timeless British aristocratic silhouette handcrafted by our senior master woodworkers at SUHAG, Nagda.",
      "Every button is meticulously hand-pulled and secured into deep diamond folds. The structural frame is carved from seasoned, anti-termite treated solid wood guaranteed to retain structural rigidity for over two decades.",
      "Available for custom upholstery in over 60 fabric, velvet and genuine leather swatches to match your interior designer's color palette."
    ],
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "Kiln-dried seasoned Sal wood inner frame with 10-year structural warranty",
      "Ultra-plush 40 Density high-resilience foam core with pocket spring support",
      "Luxurious stain-resistant Belgian micro-velvet upholstery",
      "Solid turned wood feet with brass caster wheels",
      "Customization available in 60+ fabric shades, suede & genuine leather"
    ],
    warranty: "10 Years Anti-Termite & Structural Frame Warranty by SUHAG Store",
    furnitureSpecs: {
      roomType: "living-room",
      dimensions: {
        length: 88,
        width: 36,
        height: 32,
        unit: "inches",
        displayString: "3-Seater: 88L x 36W x 32H in | 2-Seater: 66L x 36W x 32H in"
      },
      primaryMaterial: "Seasoned Solid Sal Wood Frame",
      secondaryMaterial: "High Density 40D Reflex Foam & Pocket Springs",
      upholsteryMaterial: "Premium Belgian Micro-Velvet (380 GSM)",
      finish: "Hand-rubbed Walnut Finish on Wooden Legs",
      color: "Royal Emerald Green / Sapphire Blue / Champagne Gold",
      seatingCapacity: "5 Persons (3 + 2 Set)",
      assemblyRequired: false,
      warrantyPeriod: "10 Years Frame & 3 Years Cushion Foam",
      customizationAvailable: true,
      careInstructions: "Professional dry clean or vacuum clean using soft brush attachment. Avoid direct harsh sunlight."
    },
    freeDelivery: true,
    installationAvailable: true,
    customizationNotes: "Can be made as 3+1+1, L-Shape Sectional or upholstered in Italian Napa Leather upon request."
  },
  {
    id: "prod-durian-milano-l-shape",
    slug: "durian-milano-leatherette-l-shape-sectional-sofa",
    sku: "SH-FN-SOF-002",
    name: "Durian Milano Modern L-Shape Left-Facing Sectional Sofa",
    modelNumber: "DUR-MIL-L-01",
    brand: "Durian",
    department: "furniture",
    categorySlug: "sofas",
    categoryName: "Sofas & Loungers",
    mrp: 112000,
    offerPrice: 79990,
    discountPercentage: 29,
    rating: 4.8,
    reviewCount: 38,
    inStock: true,
    badge: "Contemporary",
    shortDescription: "Sleek European silhouette with adjustable multi-position headrests, breathable antibacterial leatherette and wide chaise lounger.",
    description: [
      "The Durian Milano brings understated Milanese elegance to your modern living room. Featuring ratcheted German gear headrests that adjust across 5 angles for customized neck support whether watching television or reading."
    ],
    images: [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "Multi-angle adjustable click-clack ratchet headrests",
      "Scratch & peel resistant premium breath-leatherette",
      "Extra wide chaise lounger for maximum relaxation",
      "Brushed chrome metal legs with anti-skid floor protectors"
    ],
    warranty: "5 Years Warranty on Frame & Mechanism by Durian",
    furnitureSpecs: {
      roomType: "living-room",
      dimensions: {
        length: 104,
        width: 66,
        height: 36,
        unit: "inches"
      },
      primaryMaterial: "Plywood and Solid Pine Framework",
      upholsteryMaterial: "Heavy-Duty Leatherette",
      finish: "Satin Chrome Leg Finish",
      color: "Charcoal Grey & Warm Taupe",
      seatingCapacity: "5 to 6 Persons",
      assemblyRequired: true,
      warrantyPeriod: "5 Years",
      customizationAvailable: true
    },
    freeDelivery: true,
    installationAvailable: true
  },

  // ==========================================
  // FURNITURE: BEDS & BEDROOM
  // ==========================================
  {
    id: "prod-suhag-heritage-sheesham-bed",
    slug: "suhag-heritage-solid-sheesham-king-hydraulic-storage-bed",
    sku: "SH-FN-BED-001",
    name: "SUHAG Heritage King-Size Solid Sheesham Bed with Easy Hydraulic Storage",
    modelNumber: "SH-BED-HER-K",
    brand: "SUHAG Bespoke",
    department: "furniture",
    categorySlug: "beds",
    categoryName: "Beds & Bedroom Sets",
    mrp: 95000,
    offerPrice: 64990,
    discountPercentage: 32,
    rating: 4.9,
    reviewCount: 52,
    inStock: true,
    isFeatured: true,
    badge: "100% Solid Wood",
    shortDescription: "100% genuine North Indian Rosewood (Sheesham) with natural live grain, German gas-lift hydraulic pistons, and massive concealed storage chamber.",
    description: [
      "Crafted from premium grade seasoned Sheesham wood with zero particle board or MDF compromises. The majestic tall headboard displays the natural richness and contrasting grain of authentic Indian rosewood.",
      "Effortless German hydraulic lift mechanism allows single-hand lifting of the mattress platform to access over 1,200 litres of clean storage space for quilts, suitcases and seasonal bedding."
    ],
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "Crafted from 100% solid seasoned Sheesham wood (Rosewood)",
      "German dual gas-lift hydraulic pistons rated for 50,000 lift cycles",
      "Substantial 1200L under-bed dust-free storage with partitioned base",
      "Heavy load bearing cross-beam support with zero squeak construction"
    ],
    warranty: "10 Years Warranty Against Termites, Borer and Wood Cracking",
    furnitureSpecs: {
      roomType: "bedroom",
      dimensions: {
        length: 82,
        width: 76,
        height: 48,
        unit: "inches",
        displayString: "Fits standard 78 x 72 inch King Mattress"
      },
      bedSize: "King",
      primaryMaterial: "100% Pure Seasoned Sheesham Wood",
      finish: "Natural Teak & Honey Gloss Lacquer",
      color: "Rich Warm Sheesham Honey Grain",
      storageIncluded: true,
      storageType: "Easy Gas-Lift Hydraulic Platform",
      assemblyRequired: true,
      warrantyPeriod: "10 Years Solid Wood Warranty",
      customizationAvailable: true
    },
    freeDelivery: true,
    installationAvailable: true,
    customizationNotes: "Custom sizing available in Queen (78x60) or custom lengths. Matching bedside tables and dressers available."
  },
  {
    id: "prod-suhag-tufted-headboard-bed",
    slug: "suhag-aurora-upholstered-velvet-king-bed",
    sku: "SH-FN-BED-002",
    name: "SUHAG Aurora Luxury Fluted Velvet King Bed with Floating Base",
    modelNumber: "SH-BED-AUR-02",
    brand: "SUHAG Bespoke",
    department: "furniture",
    categorySlug: "beds",
    categoryName: "Beds & Bedroom Sets",
    mrp: 88000,
    offerPrice: 59990,
    discountPercentage: 32,
    rating: 4.8,
    reviewCount: 33,
    inStock: true,
    badge: "Hotel Luxe",
    shortDescription: "Floor-to-ceiling style fluted upholstered channel headboard in champagne velvet with warm LED under-bed accent lighting.",
    description: [
      "Bring 5-star presidential suite luxury into your master bedroom. The Aurora features vertically channelled padded headboard wings that envelop your bed in soft acoustic comfort, complemented by an illusionary floating solid wood plinth."
    ],
    images: [
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "Architectural 54-inch tall fluted acoustic headboard",
      "Warm concealed LED ambient under-glow lighting",
      "Stain-shield treated velvet fabric",
      "Reinforced solid timber internal framing"
    ],
    warranty: "5 Years Structural Warranty by SUHAG",
    furnitureSpecs: {
      roomType: "bedroom",
      dimensions: {
        length: 84,
        width: 80,
        height: 54,
        unit: "inches"
      },
      bedSize: "King",
      primaryMaterial: "Hardwood & Marine Ply Framework",
      upholsteryMaterial: "Premium Velvet",
      finish: "Champagne Velvet & Brushed Brass Trim",
      color: "Champagne Beige / Dusty Rose / Slate Grey",
      storageIncluded: false,
      assemblyRequired: true,
      warrantyPeriod: "5 Years",
      customizationAvailable: true
    },
    freeDelivery: true,
    installationAvailable: true
  },

  // ==========================================
  // FURNITURE: WARDROBES
  // ==========================================
  {
    id: "prod-suhag-sliding-glass-wardrobe",
    slug: "suhag-lumina-4-door-sliding-tinted-glass-wardrobe",
    sku: "SH-FN-WRD-001",
    name: "SUHAG Lumina 4-Door Sliding Tinted Glass Modular Wardrobe",
    modelNumber: "SH-WRD-LUM-04",
    brand: "SUHAG Bespoke",
    department: "furniture",
    categorySlug: "wardrobes",
    categoryName: "Wardrobes & Almirahs",
    mrp: 135000,
    offerPrice: 94990,
    discountPercentage: 30,
    rating: 4.9,
    reviewCount: 29,
    inStock: true,
    isFeatured: true,
    badge: "Designer Pick",
    shortDescription: "Italian style bronze-tinted fluted glass sliding doors, concealed motion sensor LED profiles, watch organizer trays and hydraulic hanger lifts.",
    description: [
      "Transform your bedroom dressing area with the high-fashion SUHAG Lumina wardrobe. Features soft-closing Italian sliding mechanisms, bronze anodized aluminum slim frames and automated interior lighting that welcomes you every time you open the wardrobe."
    ],
    images: [
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "Tempered bronze safety glass in sleek anodized aluminum profiles",
      "Automatic proximity sensor warm LED lighting channels",
      "Velvet-lined jewellery, belt and watch pull-out organizer drawers",
      "Hettich / Hafele soft-close sliding track system"
    ],
    warranty: "7 Years Warranty on Hardware & Carcass by SUHAG",
    furnitureSpecs: {
      roomType: "bedroom",
      dimensions: {
        length: 96,
        width: 24,
        height: 84,
        unit: "inches",
        displayString: "8 Feet Wide x 7 Feet High x 2 Feet Deep"
      },
      primaryMaterial: "Action TESA HDHMR Water-Resistant Core",
      secondaryMaterial: "Bronze Toughened Glass & Anodized Aluminum",
      finish: "Dark Wenge Matte Texture with Glass Accents",
      color: "Graphite Wood & Bronze Glass",
      assemblyRequired: true,
      warrantyPeriod: "7 Years",
      customizationAvailable: true
    },
    freeDelivery: true,
    installationAvailable: true,
    customizationNotes: "Fully modular internal shelves, drawers, safe lockers and vanity mirrors can be custom configured."
  },

  // ==========================================
  // FURNITURE: DINING TABLES
  // ==========================================
  {
    id: "prod-suhag-italian-marble-dining",
    slug: "suhag-florencia-6-seater-italian-onyx-marble-dining-set",
    sku: "SH-FN-DIN-001",
    name: "SUHAG Florencia 6-Seater Italian Onyx Marble Dining Suite",
    modelNumber: "SH-DIN-FLOR-06",
    brand: "SUHAG Bespoke",
    department: "furniture",
    categorySlug: "dining-tables",
    categoryName: "Dining Tables & Sets",
    mrp: 125000,
    offerPrice: 87990,
    discountPercentage: 30,
    rating: 5.0,
    reviewCount: 41,
    inStock: true,
    isFeatured: true,
    badge: "Luxury Dining",
    shortDescription: "Natural polished Italian composite Onyx marble top with beveled bullnose edges, geometric gold-finished titanium PVD stainless steel base, and 6 ergonomic bucket chairs.",
    description: [
      "Elevate your family dinner parties into regal banquets. The SUHAG Florencia features an expansive 20mm thick polished marble tabletop resistant to heat and liquid staining.",
      "Complemented by 6 high-density foam dining chairs upholstered in easy-wipe microfiber leather with curved ergonomic spine support."
    ],
    images: [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "20mm Italian Onyx Marble with high-gloss resin sealant",
      "Titanium PVD Coated Rust-Proof Gold Stainless Steel Base",
      "Includes 6 ergonomic plush-cushioned dining chairs",
      "Resistant to heat rings, curries and wine stains"
    ],
    warranty: "5 Years Comprehensive Warranty on Base & Chairs",
    furnitureSpecs: {
      roomType: "dining-room",
      dimensions: {
        length: 72,
        width: 38,
        height: 30,
        unit: "inches"
      },
      primaryMaterial: "Italian Marble Tabletop",
      secondaryMaterial: "Grade 304 Titanium PVD Stainless Steel",
      upholsteryMaterial: "Spill-Resistant Microfiber Leather",
      finish: "High Gloss Polish & Brushed Champagne Gold",
      color: "Warm Carrara Cream & Gold",
      seatingCapacity: "6 Persons (Expandable to 8 with custom sizes)",
      assemblyRequired: true,
      warrantyPeriod: "5 Years",
      customizationAvailable: true
    },
    freeDelivery: true,
    installationAvailable: true
  },

  // ==========================================
  // FURNITURE: OFFICE & MODULAR
  // ==========================================
  {
    id: "prod-featherlite-helix-chair",
    slug: "featherlite-helix-ergonomic-high-back-mesh-chair",
    sku: "SH-FN-OFC-001",
    name: "Featherlite Helix Ergonomic High-Back Executive Mesh Chair",
    modelNumber: "FL-HLX-HB-01",
    brand: "Featherlite",
    department: "furniture",
    categorySlug: "office-furniture",
    categoryName: "Office Furniture",
    mrp: 26500,
    offerPrice: 18990,
    discountPercentage: 28,
    rating: 4.8,
    reviewCount: 94,
    inStock: true,
    badge: "Ergonomic Pro",
    shortDescription: "BIFMA certified multi-lock synchro-tilt mechanism, 3D adjustable armrests, dynamic lumbar support and breathable Korean elastomeric mesh.",
    description: [
      "Engineered for 12+ hours of posture-correct comfort. The Featherlite Helix features adaptive lumbar support that automatically mirrors spinal movement, relieving lower back tension."
    ],
    images: [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "BIFMA X5.1 Certified heavy-duty construction",
      "3D armrests: Height, angle and front-back adjustable",
      "Multi-position locking synchro-tilt with tension control",
      "Heavy duty aluminum die-cast base with nylon twin-wheel casters"
    ],
    warranty: "3 Years Comprehensive Replacement Warranty by Featherlite",
    furnitureSpecs: {
      roomType: "office",
      dimensions: {
        length: 26,
        width: 26,
        height: 48,
        unit: "inches"
      },
      primaryMaterial: "Korean Elastomeric Breathable Mesh & Die-Cast Aluminum Base",
      finish: "Matte Black & Polished Aluminum",
      color: "All Black",
      assemblyRequired: true,
      warrantyPeriod: "3 Years",
      customizationAvailable: false
    },
    freeDelivery: true,
    installationAvailable: true
  },
  {
    id: "prod-suhag-floating-tv-unit",
    slug: "suhag-monolith-floating-wall-mounted-tv-unit",
    sku: "SH-FN-MOD-001",
    name: "SUHAG Monolith 7ft Wall-Mounted Floating TV Entertainment Console",
    modelNumber: "SH-MOD-MONO-07",
    brand: "SUHAG Bespoke",
    department: "furniture",
    categorySlug: "modular-furniture",
    categoryName: "Modular Furniture",
    mrp: 42000,
    offerPrice: 28990,
    discountPercentage: 31,
    rating: 4.9,
    reviewCount: 61,
    inStock: true,
    badge: "Trending",
    shortDescription: "Fluted timber wall paneling, charcoal slate ceramic top console with push-to-open soft close drawers and concealed cable management conduits.",
    description: [
      "Streamline your home cinema setup with the sleek SUHAG Monolith floating media console. Conceals all TV wiring, set-top boxes, gaming consoles and power bricks while accentuating your television with vertical louvre wood accents."
    ],
    images: [
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "Supports TVs up to 85 inches with ample display surround",
      "Push-to-open smooth drawer runners with zero handles",
      "Concealed internal wire routing channels",
      "Heavy load anchoring steel brackets included"
    ],
    warranty: "5 Years Warranty Against Termites & Carcass Sagging",
    furnitureSpecs: {
      roomType: "modular",
      dimensions: {
        length: 84,
        width: 14,
        height: 12,
        unit: "inches"
      },
      primaryMaterial: "High Density Moisture Resistant (HDHMR) Board",
      secondaryMaterial: "Natural Oak Veneer & Charcoal Ceramic Finish",
      finish: "PU Matte Polish & Natural Fluted Wood",
      color: "Smoked Oak & Charcoal Slate",
      assemblyRequired: true,
      warrantyPeriod: "5 Years",
      customizationAvailable: true
    },
    freeDelivery: true,
    installationAvailable: true
  },

  // ==========================================
  // FURNITURE: MATTRESSES & CUSTOM
  // ==========================================
  {
    id: "prod-sleepwell-spinetech-mattress",
    slug: "sleepwell-pro-spinetech-8-inch-orthopedic-king-mattress",
    sku: "SH-FN-MAT-001",
    name: "Sleepwell Pro Spinetech 8-Inch Orthopedic Spine Care King Mattress",
    modelNumber: "SW-SPN-8K",
    brand: "Sleepwell",
    department: "furniture",
    categorySlug: "mattresses",
    categoryName: "Orthopedic Mattresses",
    mrp: 48990,
    offerPrice: 34990,
    discountPercentage: 29,
    rating: 4.8,
    reviewCount: 119,
    inStock: true,
    badge: "Doctor Recommended",
    shortDescription: "National Health Academy certified 3-zoned contour profiling, impression memory foam and anti-microbial sanitized European knitted fabric.",
    description: [
      "Designed specifically for Indian sleeping postures to maintain zero spinal strain. 3-zoned profiling provides contoured support where your lumbar and shoulders need it most, preventing morning back stiffness."
    ],
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "Certified 3-Zoned Orthopedic Spine Support Profile",
      "High resilience rebonded base for zero sag durability",
      "Sanitized European anti-allergen breathable quilted cover",
      "Zero motion transfer when partner moves"
    ],
    warranty: "10 Years Official Sleepwell India Warranty",
    furnitureSpecs: {
      roomType: "bedroom",
      dimensions: {
        length: 78,
        width: 72,
        height: 8,
        unit: "inches"
      },
      bedSize: "King",
      primaryMaterial: "Orthopedic Rebonded Foam & Impression Memory Foam",
      finish: "Quilted Knitted Fabric Cover",
      color: "White & Midnight Navy Border",
      assemblyRequired: false,
      warrantyPeriod: "10 Years",
      customizationAvailable: true
    },
    freeDelivery: true,
    installationAvailable: false
  },
  {
    id: "prod-suhag-custom-living-room",
    slug: "suhag-bespoke-handcrafted-living-room-concept",
    sku: "SH-FN-CUS-001",
    name: "SUHAG Bespoke Architectural Living Room Suite – Custom Made",
    modelNumber: "SH-CUS-LIV-01",
    brand: "SUHAG Bespoke Workshop",
    department: "furniture",
    categorySlug: "custom-furniture",
    categoryName: "Custom & Bespoke Furniture",
    mrp: 290000,
    offerPrice: 210000,
    discountPercentage: 28,
    rating: 5.0,
    reviewCount: 36,
    inStock: true,
    isFeatured: true,
    badge: "100% Bespoke",
    shortDescription: "Complete living room package tailored to your floor plan: Custom L-shaped velvet sectional, solid Teak coffee & end tables, fluted wall cladding and display vitrine.",
    description: [
      "Our bespoke service provides on-site measurement, 3D photorealistic rendering, wood grain selection and custom fabric pairing directly with SUHAG's master artisans.",
      "Every piece is precision fabricated in our dedicated workshop using choice seasoned Teak, Sheesham or imported White Oak with 10-year structural warranty."
    ],
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
    ],
    highlights: [
      "Free in-home design consultation & 3D space planning",
      "Choose from Teak, Sheesham, White Oak, Italian Marble & 200+ Fabrics",
      "Built to your exact architectural ceiling height and wall measurements",
      "Handcrafted by generational master carpenters in our private facility"
    ],
    warranty: "10 Years Comprehensive Timber & Construction Warranty",
    furnitureSpecs: {
      roomType: "modular",
      dimensions: {
        length: 144,
        width: 120,
        height: 96,
        unit: "inches",
        displayString: "Tailored to your specific room floor plan"
      },
      primaryMaterial: "Choice of First Grade Burma Teak or Indian Sheesham",
      finish: "Custom Hand-Rubbed Polyurethane or Natural Danish Oil",
      color: "Custom Choice",
      assemblyRequired: true,
      warrantyPeriod: "10 Years",
      customizationAvailable: true
    },
    freeDelivery: true,
    installationAvailable: true,
    customizationNotes: "Schedule a showroom consultation or WhatsApp our master craftsman directly with your floor plan."
  }
];
