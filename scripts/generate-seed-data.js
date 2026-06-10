const bcrypt = require('bcryptjs');
const fs = require('fs');

const SALT_ROUNDS = 10;
const PASSWORD = 'password123';

// ─── Category definitions ─────────────────────────────────────────────────
const categories = [
  { name: 'Electronics', description: 'Latest gadgets, devices, and tech accessories', imageUrl: 'https://picsum.photos/seed/cat-electronics/400/400' },
  { name: 'Fashion', description: 'Trendy clothing, footwear, and accessories for all seasons', imageUrl: 'https://picsum.photos/seed/cat-fashion/400/400' },
  { name: 'Home & Garden', description: 'Everything to make your home beautiful and your garden thrive', imageUrl: 'https://picsum.photos/seed/cat-home-garden/400/400' },
  { name: 'Books', description: 'Fiction, non-fiction, educational, and more', imageUrl: 'https://picsum.photos/seed/cat-books/400/400' },
  { name: 'Sports & Outdoors', description: 'Gear up for fitness, sports, and outdoor adventures', imageUrl: 'https://picsum.photos/seed/cat-sports/400/400' },
  { name: 'Health & Beauty', description: 'Skincare, makeup, haircare, and wellness products', imageUrl: 'https://picsum.photos/seed/cat-health-beauty/400/400' },
  { name: 'Toys & Games', description: 'Fun toys, board games, and video games for all ages', imageUrl: 'https://picsum.photos/seed/cat-toys/400/400' },
  { name: 'Automotive', description: 'Car parts, accessories, and tools for vehicle enthusiasts', imageUrl: 'https://picsum.photos/seed/cat-automotive/400/400' },
];

// ─── Seller definitions ───────────────────────────────────────────────────
const sellers = [
  { firstName: 'Alex', lastName: 'Chen', email: 'techseller@shop.com', storeName: 'TechVault', storeDescription: 'Premium electronics and gadgets at competitive prices', category: 'Electronics' },
  { firstName: 'Maria', lastName: 'Silva', email: 'fashionseller@shop.com', storeName: 'StyleHub', storeDescription: 'Curated fashion from around the world', category: 'Fashion' },
  { firstName: 'James', lastName: 'Wilson', email: 'homeseller@shop.com', storeName: 'ComfortLiving', storeDescription: 'Quality home and garden essentials', category: 'Home & Garden' },
  { firstName: 'Priya', lastName: 'Patel', email: 'bookseller@shop.com', storeName: 'PageTurner', storeDescription: 'Curated collection of best-selling books', category: 'Books' },
  { firstName: 'Carlos', lastName: 'Garcia', email: 'sportseller@shop.com', storeName: 'ActiveGear', storeDescription: 'Performance sports equipment and activewear', category: 'Sports & Outdoors' },
  { firstName: 'Yuki', lastName: 'Tanaka', email: 'healthseller@shop.com', storeName: 'GlowUp', storeDescription: 'Natural beauty and wellness products', category: 'Health & Beauty' },
  { firstName: 'Emily', lastName: 'Johnson', email: 'toyseller@shop.com', storeName: 'FunToys', storeDescription: 'Toys and games that spark imagination', category: 'Toys & Games' },
  { firstName: 'Raj', lastName: 'Kumar', email: 'autoseller@shop.com', storeName: 'AutoPro', storeDescription: 'Professional automotive parts and accessories', category: 'Automotive' },
];

// ─── Buyer definitions ────────────────────────────────────────────────────
const buyers = [
  { firstName: 'Bob', lastName: 'Buyer', email: 'buyer@shop.com' },
  { firstName: 'Sarah', lastName: 'Connor', email: 'sarah@example.com' },
  { firstName: 'Mike', lastName: 'Ross', email: 'mike@example.com' },
  { firstName: 'Lisa', lastName: 'Wang', email: 'lisa@example.com' },
  { firstName: 'David', lastName: 'Kim', email: 'david@example.com' },
];

// ─── Product templates per category ───────────────────────────────────────
const productTemplates = {
  'Electronics': [
    { name: 'Wireless Bluetooth Headphones', desc: 'Noise-cancelling over-ear headphones with 30hr battery', price: 79.99 },
    { name: 'USB-C Universal Hub', desc: '7-in-1 USB-C hub with HDMI, USB 3.0, SD card reader', price: 34.99 },
    { name: 'Portable SSD 1TB', desc: 'Compact external SSD with 1050MB/s read speed', price: 109.99 },
    { name: 'Bluetooth Speaker', desc: 'Waterproof portable speaker with 360° sound', price: 49.99 },
    { name: '4K Ultra HD Monitor 27"', desc: 'IPS panel with HDR10 support and 144Hz refresh', price: 399.99 },
    { name: 'Mechanical Gaming Keyboard', desc: 'RGB backlit with Cherry MX switches', price: 89.99 },
    { name: 'Wireless Ergonomic Mouse', desc: 'Vertical design with 6 programmable buttons', price: 39.99 },
    { name: 'Smart Home Hub', desc: 'Voice-controlled smart speaker with display', price: 129.99 },
    { name: 'Webcam 4K', desc: 'Auto-focus webcam with built-in ring light', price: 59.99 },
    { name: 'Noise-Cancelling Earbuds', desc: 'True wireless earbuds with ANC and IPX5 rating', price: 99.99 },
    { name: 'Portable Power Bank 20000mAh', desc: 'Fast-charging power bank with dual USB-C', price: 44.99 },
    { name: 'Wireless Charging Pad', desc: '15W fast wireless charger for all Qi devices', price: 24.99 },
    { name: 'Smart Watch', desc: 'Fitness tracker with heart rate and SpO2 monitoring', price: 199.99 },
    { name: 'Tablet Stand', desc: 'Adjustable aluminum stand for tablets 4-13"', price: 29.99 },
    { name: 'Laptop Sleeve', desc: 'Padded neoprene sleeve for 15.6" laptops', price: 19.99 },
    { name: 'HDMI Cable 6ft', desc: 'Ultra HD HDMI 2.1 cable with 48Gbps bandwidth', price: 14.99 },
    { name: 'USB-C to Lightning Adapter', desc: 'MFi certified adapter for fast charging', price: 12.99 },
    { name: 'Router WiFi 6', desc: 'Dual-band gigabit router with mesh support', price: 149.99 },
    { name: 'Smart Plug', desc: 'WiFi-enabled smart plug with energy monitoring', price: 19.99 },
    { name: 'Dash Cam', desc: '1080p dash camera with night vision and GPS', price: 79.99 },
    { name: 'Graphics Card', desc: 'High-performance GPU with 12GB GDDR6 memory', price: 599.99 },
    { name: 'Internal SSD 2TB', desc: 'NVMe M.2 SSD with 7000MB/s read speed', price: 179.99 },
    { name: 'RAM 32GB DDR5', desc: 'Dual-channel DDR5-6000MHz memory kit', price: 129.99 },
    { name: 'CPU Cooler', desc: 'Liquid AIO cooler with RGB fans, 360mm', price: 159.99 },
    { name: 'Computer Case', desc: 'Mid-tower ATX case with tempered glass panel', price: 89.99 },
    { name: 'Power Supply 850W', desc: 'Fully modular PSU with 80+ Gold rating', price: 129.99 },
    { name: 'Motherboard', desc: 'ATX motherboard with WiFi 6E and PCIe 5.0', price: 249.99 },
    { name: 'Gaming Chair', desc: 'Ergonomic gaming chair with lumbar support', price: 299.99 },
    { name: 'Monitor Arm', desc: 'Gas spring monitor arm for screens up to 32"', price: 69.99 },
    { name: 'Cable Management Kit', desc: 'Assorted cable ties, clips, and sleeves', price: 15.99 },
    { name: 'Surge Protector', desc: '12-outlet surge protector with USB ports', price: 34.99 },
    { name: 'LED Desk Lamp', desc: 'Touch-controlled LED lamp with adjustable brightness', price: 39.99 },
    { name: 'Action Camera', desc: '4K action camera with stabilization, waterproof', price: 249.99 },
    { name: 'Drone with Camera', desc: 'Foldable 4K drone with GPS and 30min flight', price: 449.99 },
    { name: 'VR Headset', desc: 'Standalone VR headset with hand tracking', price: 399.99 },
    { name: 'Fitness Tracker Band', desc: 'Slim fitness band with 14-day battery life', price: 49.99 },
    { name: 'Smart Doorbell', desc: 'Video doorbell with 1080p and two-way audio', price: 89.99 },
    { name: 'Security Camera', desc: 'Outdoor WiFi camera with night vision', price: 59.99 },
    { name: 'E-Reader', desc: '6" e-ink display with adjustable warm light', price: 129.99 },
    { name: 'Digital Photo Frame', desc: '15.6" digital frame with WiFi upload', price: 149.99 },
  ],
  'Fashion': [
    { name: 'Classic Denim Jacket', desc: 'Timeless blue denim jacket with button closure', price: 69.99 },
    { name: 'Cotton Crew Neck T-Shirt', desc: 'Premium 100% organic cotton tee, regular fit', price: 24.99 },
    { name: 'Running Shoes', desc: 'Lightweight mesh running shoes with cushioned sole', price: 89.99 },
    { name: 'Leather Belt', desc: 'Genuine leather belt with brushed buckle', price: 34.99 },
    { name: 'Silk Scarf', desc: 'Luxury silk scarf with hand-rolled edges', price: 44.99 },
    { name: 'Wool Sweater', desc: 'Merino wool crew neck sweater, machine washable', price: 79.99 },
    { name: 'Slim Fit Chinos', desc: 'Stretch cotton chinos in khaki, navy, and black', price: 49.99 },
    { name: 'Canvas Backpack', desc: 'Vintage-style canvas backpack with leather trim', price: 54.99 },
    { name: 'Aviator Sunglasses', desc: 'Classic aviator style with UV400 protection', price: 29.99 },
    { name: 'Leather Wallet', desc: 'RFID-blocking bifold wallet with 6 card slots', price: 39.99 },
    { name: 'Winter Parka', desc: 'Insulated hooded parka with faux fur trim', price: 149.99 },
    { name: 'Linen Shirt', desc: 'Breathable linen button-down, perfect for summer', price: 44.99 },
    { name: 'Tailored Suit Jacket', desc: 'Two-button suit jacket in charcoal gray', price: 199.99 },
    { name: 'Cashmere Beanie', desc: 'Soft cashmere knit beanie with ribbed cuff', price: 34.99 },
    { name: 'Leather Gloves', desc: 'Lambskin leather gloves with touchscreen tips', price: 49.99 },
    { name: 'Denim Jeans', desc: 'Straight-leg 5-pocket jeans, mid-rise', price: 59.99 },
    { name: 'Polo Shirt', desc: 'Classic pique polo shirt with embroidered logo', price: 39.99 },
    { name: 'Cargo Shorts', desc: 'Cotton cargo shorts with multiple pockets', price: 34.99 },
    { name: 'Trench Coat', desc: 'Classic double-breasted trench with belt', price: 179.99 },
    { name: 'Dress Shirt', desc: 'Non-iron dress shirt with spread collar', price: 49.99 },
    { name: 'Yoga Pants', desc: 'High-waist compression yoga leggings', price: 44.99 },
    { name: 'Hoodie', desc: 'Pullover hoodie with kangaroo pocket', price: 54.99 },
    { name: 'Sneakers', desc: 'Classic low-top sneakers in white leather', price: 74.99 },
    { name: 'Sunglasses Case', desc: 'Hard shell sunglass case with microfiber lining', price: 14.99 },
    { name: 'Watch', desc: 'Analog quartz watch with stainless steel band', price: 129.99 },
    { name: 'Bow Tie', desc: 'Pre-tied satin bow tie with adjustable neckband', price: 19.99 },
    { name: 'Suspenders', desc: 'Elastic suspenders with leather clips', price: 22.99 },
    { name: 'Fedora Hat', desc: 'Wool felt fedora with grosgrain band', price: 39.99 },
    { name: 'Beach Sandals', desc: 'Durable EVA flip-flops with arch support', price: 19.99 },
    { name: 'Rain Boots', desc: 'Waterproof rubber boots with cushioned insole', price: 54.99 },
  ],
  'Home & Garden': [
    { name: 'Ceramic Vase Set', desc: 'Set of 3 hand-crafted ceramic vases in different sizes', price: 39.99 },
    { name: 'Bamboo Plant Stand', desc: 'Tall bamboo plant stand with 3 tiers', price: 44.99 },
    { name: 'LED Grow Light', desc: 'Full spectrum LED grow light with auto timer', price: 34.99 },
    { name: 'Throw Pillow Set', desc: 'Set of 4 decorative throw pillows with inserts', price: 49.99 },
    { name: 'Indoor Herb Garden Kit', desc: 'Self-watering planter with 6 herb seed pods', price: 29.99 },
    { name: 'Scented Candle Collection', desc: 'Set of 6 soy wax candles, assorted scents', price: 34.99 },
    { name: 'Memory Foam Pillow', desc: 'Contoured memory foam pillow with cooling gel', price: 44.99 },
    { name: 'Cotton Bed Sheet Set', desc: '100% Egyptian cotton 4-piece sheet set, 400TC', price: 69.99 },
    { name: 'Weighted Blanket', desc: 'Premium weighted blanket with duvet cover, 15lbs', price: 89.99 },
    { name: 'Cast Iron Skillet', desc: 'Pre-seasoned 12-inch cast iron skillet with lid', price: 44.99 },
    { name: 'Chef Knife Set', desc: 'Professional 3-piece chef knife set with block', price: 79.99 },
    { name: 'Cutting Board Set', desc: 'Bamboo cutting board set with 3 sizes', price: 34.99 },
    { name: 'French Press Coffee Maker', desc: '34oz stainless steel french press with 4 filters', price: 29.99 },
    { name: 'Plant Watering Can', desc: 'Galvanized steel watering can with detachable spout', price: 19.99 },
    { name: 'Garden Tool Set', desc: '7-piece stainless steel garden tool set with bag', price: 39.99 },
    { name: 'Wall Mirror', desc: 'Modern round wall mirror with aluminum frame, 30"', price: 59.99 },
    { name: 'Area Rug', desc: 'Hand-woven wool area rug, 5x7 ft, geometric pattern', price: 129.99 },
    { name: 'Curtain Set', desc: 'Blackout thermal curtains, 2 panels, 84" length', price: 44.99 },
    { name: 'Table Lamp', desc: 'Modern table lamp with fabric shade and USB port', price: 49.99 },
    { name: 'Bookshelf', desc: '5-tier ladder bookshelf in rustic brown', price: 89.99 },
    { name: 'Wall Art Set', desc: 'Set of 3 canvas prints, abstract floral design', price: 54.99 },
    { name: 'Cushion Cover Set', desc: 'Set of 4 linen cushion covers, 18x18 inches', price: 29.99 },
    { name: 'Photo Frame Collage', desc: 'Multi-picture frame for 6 4x6 photos', price: 24.99 },
    { name: 'Entryway Rack', desc: 'Shoe rack with bench and hanging hooks', price: 69.99 },
    { name: 'Hammock', desc: 'Double hammock with stand, capacity 450lbs', price: 79.99 },
  ],
  'Books': [
    { name: 'The Midnight Library', desc: 'A thought-provoking novel about second chances', price: 14.99 },
    { name: 'Atomic Habits', desc: 'An easy and proven way to build good habits', price: 16.99 },
    { name: 'The Alchemist', desc: 'A timeless fable about following your dreams', price: 13.99 },
    { name: 'Think and Grow Rich', desc: 'Classic personal development and success book', price: 11.99 },
    { name: 'Sapiens', desc: 'A brief history of humankind', price: 18.99 },
    { name: 'The Great Gatsby', desc: 'F. Scott Fitzgerald\'s masterpiece of the Jazz Age', price: 10.99 },
    { name: 'To Kill a Mockingbird', desc: 'Harper Lee\'s classic novel of racial injustice', price: 11.99 },
    { name: '1984', desc: 'George Orwell\'s dystopian vision of totalitarianism', price: 12.99 },
    { name: 'Pride and Prejudice', desc: 'Jane Austen\'s beloved romantic comedy', price: 9.99 },
    { name: 'The Catcher in the Rye', desc: 'J.D. Salinger\'s classic coming-of-age novel', price: 11.99 },
    { name: 'Dune', desc: 'Frank Herbert\'s epic science fiction masterpiece', price: 14.99 },
    { name: 'The Hobbit', desc: 'J.R.R. Tolkien\'s classic fantasy adventure', price: 13.99 },
    { name: 'Harry Potter and the Sorcerer\'s Stone', desc: 'The beginning of the magical series', price: 12.99 },
    { name: 'The Da Vinci Code', desc: 'Dan Brown\'s gripping mystery thriller', price: 14.99 },
    { name: 'Gone Girl', desc: 'Gillian Flynn\'s twist-filled psychological thriller', price: 13.99 },
    { name: 'The Silent Patient', desc: 'A shocking psychological thriller with twists', price: 14.99 },
    { name: 'Educated', desc: 'A memoir of a woman who leaves her survivalist family', price: 15.99 },
    { name: 'Becoming', desc: 'Michelle Obama\'s intimate memoir', price: 17.99 },
    { name: 'The Art of War', desc: 'Sun Tzu\'s ancient military strategy classic', price: 8.99 },
    { name: 'The Power of Now', desc: 'A guide to spiritual enlightenment', price: 12.99 },
    { name: 'Rich Dad Poor Dad', desc: 'What the rich teach their kids about money', price: 13.99 },
    { name: 'The Lean Startup', desc: 'How constant innovation creates successful businesses', price: 16.99 },
    { name: 'Cooking for Beginners', desc: 'Simple recipes for kitchen novices', price: 19.99 },
    { name: 'The Complete Baking Guide', desc: 'From bread to pastries, master the art of baking', price: 22.99 },
  ],
  'Sports & Outdoors': [
    { name: 'Premium Yoga Mat', desc: 'Non-slip yoga mat with alignment lines, 6mm thick', price: 39.99 },
    { name: 'Resistance Bands Set', desc: 'Set of 5 resistance bands with door anchor', price: 24.99 },
    { name: 'Whey Protein Powder', desc: '2lbs chocolate whey protein, 25g protein per serving', price: 44.99 },
    { name: 'Jump Rope', desc: 'Speed jump rope with ball bearings and foam handles', price: 14.99 },
    { name: 'Adjustable Dumbbell Set', desc: 'Pair of adjustable dumbbells from 5-52.5 lbs each', price: 299.99 },
    { name: 'Foam Roller', desc: 'High-density foam roller for muscle recovery', price: 19.99 },
    { name: 'Kettlebell 25lbs', desc: 'Cast iron kettlebell with flat base', price: 39.99 },
    { name: 'Insulated Water Bottle', desc: '32oz stainless steel bottle, keeps cold 24hrs', price: 29.99 },
    { name: 'Cycling Helmet', desc: 'Lightweight road cycling helmet with ventilation', price: 69.99 },
    { name: 'Camping Tent', desc: '4-person dome tent with rainfly, easy setup', price: 129.99 },
    { name: 'Sleeping Bag', desc: '3-season sleeping bag rated to 20°F, mummy style', price: 59.99 },
    { name: 'Hiking Backpack', desc: '50L hiking backpack with hydration sleeve', price: 79.99 },
    { name: 'Trekking Poles', desc: 'Adjustable aluminum trekking poles with cork grips', price: 49.99 },
    { name: 'Basketball', desc: 'Official size indoor/outdoor basketball', price: 29.99 },
    { name: 'Soccer Ball', desc: 'Size 5 FIFA-approved match soccer ball', price: 34.99 },
    { name: 'Tennis Racket', desc: 'Lightweight graphite tennis racket with cover', price: 89.99 },
    { name: 'Ping Pong Set', desc: 'Portable table tennis set with 2 paddles and 3 balls', price: 24.99 },
    { name: 'Yoga Block Set', desc: 'Set of 2 cork yoga blocks with strap', price: 18.99 },
    { name: 'Workout Gloves', desc: 'Padded weightlifting gloves with wrist support', price: 19.99 },
    { name: 'Gym Bag', desc: 'Large duffel bag with separate shoe compartment', price: 39.99 },
    { name: 'Fishing Rod and Reel', desc: '6.6ft spinning combo with smooth drag', price: 54.99 },
  ],
  'Health & Beauty': [
    { name: 'Vitamin C Serum', desc: '20% Vitamin C serum with hyaluronic acid', price: 24.99 },
    { name: 'Moisturizing Face Cream', desc: 'Rich day cream with SPF 30', price: 29.99 },
    { name: 'Argan Hair Oil', desc: 'Pure argan oil for hair repair and shine', price: 19.99 },
    { name: 'Sunscreen SPF 50', desc: 'Broad spectrum sunscreen, water-resistant', price: 15.99 },
    { name: 'Lip Balm Set', desc: 'Set of 6 tinted lip balms with shea butter', price: 14.99 },
    { name: 'Eye Cream', desc: 'Anti-aging eye cream with retinol and peptides', price: 34.99 },
    { name: 'Face Mask Set', desc: 'Set of 10 sheet masks for different skin needs', price: 18.99 },
    { name: 'Nail Polish Set', desc: 'Set of 12 vibrant nail polish colors', price: 22.99 },
    { name: 'Makeup Brush Set', desc: '12-piece professional makeup brush set', price: 29.99 },
    { name: 'Foundation', desc: 'Liquid foundation with medium coverage and SPF 20', price: 34.99 },
    { name: 'Eyeliner Pen', desc: 'Waterproof felt-tip eyeliner in black', price: 12.99 },
    { name: 'Mascara', desc: 'Volumizing and lengthening mascara, smudge-proof', price: 16.99 },
    { name: 'Face Toner', desc: 'Alcohol-free rose water toner', price: 14.99 },
    { name: 'Body Lotion', desc: 'Shea butter body lotion for dry skin', price: 16.99 },
    { name: 'Hand Cream Set', desc: 'Set of 3 scented hand creams, travel size', price: 12.99 },
    { name: 'Essential Oil Diffuser', desc: 'Ultrasonic aromatherapy diffuser with LED lights', price: 29.99 },
    { name: 'Shampoo and Conditioner Set', desc: 'Sulfate-free shampoo and conditioner, 16oz each', price: 24.99 },
    { name: 'Toothbrush Electric', desc: 'Rechargeable electric toothbrush with 4 modes', price: 39.99 },
    { name: 'Deodorant Natural', desc: 'Aluminum-free natural deodorant stick', price: 9.99 },
    { name: 'Retinol Serum', desc: 'Anti-aging retinol serum with vitamin E', price: 28.99 },
    { name: 'Hyaluronic Acid Supplement', desc: '100mg hyaluronic acid capsules, 60 count', price: 19.99 },
    { name: 'Collagen Peptides Powder', desc: 'Grass-fed collagen powder, unflavored, 1lb', price: 34.99 },
    { name: 'Hair Dryer', desc: 'Ionic hair dryer with diffuser, 1875W', price: 44.99 },
    { name: 'Straightening Iron', desc: 'Ceramic flat iron with adjustable temperature', price: 34.99 },
  ],
  'Toys & Games': [
    { name: 'Building Blocks Set', desc: '500-piece building blocks set with storage box', price: 29.99 },
    { name: 'Strategy Board Game', desc: 'Award-winning strategy game for 2-4 players', price: 39.99 },
    { name: '1000-Piece Puzzle', desc: 'Panoramic 1000-piece jigsaw puzzle, landscape', price: 19.99 },
    { name: 'Plush Teddy Bear', desc: '18" soft plush teddy bear with bow tie', price: 24.99 },
    { name: 'Remote Control Car', desc: 'RC racing car with 2.4GHz control, 20mph', price: 39.99 },
    { name: 'Card Game', desc: 'Popular family card game for 3-8 players', price: 14.99 },
    { name: 'Dollhouse', desc: '3-story wooden dollhouse with furniture set', price: 79.99 },
    { name: 'Science Kit', desc: 'STEM science experiment kit with 50 activities', price: 34.99 },
    { name: 'Water Gun Set', desc: 'Set of 4 super soaker water blasters', price: 24.99 },
    { name: 'Art Supply Set', desc: '150-piece art kit with crayons, markers, and paints', price: 29.99 },
    { name: 'Kite', desc: 'Large delta kite with 100ft string and tail', price: 16.99 },
    { name: 'Yo-Yo', desc: 'Professional ball-bearing yo-yo with responsive play', price: 12.99 },
    { name: 'Marbles Set', desc: 'Classic glass marbles set with shooter bag', price: 9.99 },
    { name: 'Action Figure', desc: '6" articulated action figure with accessories', price: 19.99 },
    { name: 'Play-Doh Set', desc: '20-pack of modeling compound with 10 tools', price: 22.99 },
    { name: 'LEGO Classic Bricks', desc: 'Classic LEGO brick set with 500 pieces', price: 44.99 },
    { name: 'Rubik\'s Cube', desc: 'Classic 3x3 speed cube with smooth turning', price: 9.99 },
    { name: 'Slime Kit', desc: 'DIY slime-making kit with 8 colors and add-ins', price: 18.99 },
  ],
  'Automotive': [
    { name: 'Car Phone Mount', desc: 'Dashboard phone mount with one-touch clamp', price: 19.99 },
    { name: 'Universal Seat Cover Set', desc: 'Front seat covers, leatherette, black', price: 44.99 },
    { name: 'Dash Cam Front and Rear', desc: 'Dual 1080p dash cam with parking monitor', price: 99.99 },
    { name: 'Tire Inflator Portable', desc: '12V digital tire inflator with auto shut-off', price: 34.99 },
    { name: 'Car Vacuum Cleaner', desc: 'Handheld car vacuum with HEPA filter', price: 49.99 },
    { name: 'Jump Starter Battery', desc: '2000A portable jump starter with USB ports', price: 69.99 },
    { name: 'LED Interior Lights', desc: 'RGB LED strip lights with app control', price: 24.99 },
    { name: 'Steering Wheel Cover', desc: 'Microfiber leather steering wheel cover', price: 16.99 },
    { name: 'Car Trash Can', desc: 'Waterproof collapsible car trash can, 2.5gal', price: 14.99 },
    { name: 'Sun Shade', desc: 'Foldable windshield sun shade, reflective', price: 18.99 },
    { name: 'Floor Mats Set', desc: 'All-weather floor mats, custom fit', price: 39.99 },
    { name: 'LED Headlight Bulbs', desc: 'Ultra-bright LED headlight bulbs, 30000lm', price: 44.99 },
    { name: 'Car Wax Kit', desc: 'Premium carnauba wax kit with applicator', price: 29.99 },
    { name: 'Microfiber Cloth Set', desc: 'Set of 12 premium microfiber detailing cloths', price: 14.99 },
    { name: 'Blind Spot Mirror', desc: 'Set of 2 adjustable convex mirrors', price: 9.99 },
    { name: 'OBD2 Scanner', desc: 'Bluetooth OBD2 scanner with smartphone app', price: 29.99 },
  ],
};

// ─── Order statuses ───────────────────────────────────────────────────────
const orderStatuses = ['CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

// ─── Generate BCrypt hash ─────────────────────────────────────────────────
async function hashPassword(password) {
  return bcrypt.hash(password, SALT_ROUNDS);
}

// ─── Shuffle helper ───────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[randomInt(0, arr.length - 1)];
}

// ─── SQL generation helpers ───────────────────────────────────────────────
function esc(val) {
  if (val === null || val === undefined) return 'NULL';
  return `'${String(val).replace(/'/g, "''")}'`;
}

function insert(table, columns, rows) {
  const cols = columns.join(', ');
  const values = rows.map(row => {
    return '(' + row.map(v => esc(v)).join(', ') + ')';
  }).join(',\n');
  return `INSERT INTO ${table} (${cols}) VALUES\n${values};\n`;
}

// ─── Main ─────────────────────────────────────────────────────────────────
async function main() {
  const passwordHash = await hashPassword(PASSWORD);

  const sqlParts = [];

  // 1. Categories
  sqlParts.push('-- ─── Categories ─────────────────────────────');
  sqlParts.push(insert('categories', ['name', 'description', 'image_url'],
    categories.map(c => [c.name, c.description, c.image_url])
  ));

  // 2. Users — Admin
  sqlParts.push('\n-- ─── Users ─────────────────────────────────');
  const adminUser = {
    firstName: 'Admin', lastName: 'User', email: 'admin@shop.com',
    password: passwordHash, phoneNumber: '+1-555-000-0000',
    address: '123 Admin St', city: 'San Francisco', country: 'USA',
    role: 'ADMIN', storeName: null, storeDescription: null,
  };

  // Users — Sellers
  const sellerUsers = sellers.map(s => ({
    firstName: s.firstName, lastName: s.lastName, email: s.email,
    password: passwordHash, phoneNumber: `+1-555-${randomInt(100, 999)}-${randomInt(1000, 9999)}`,
    address: `${randomInt(100, 9999)} ${s.storeName} Ave`, city: pick(['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix']), country: 'USA',
    role: 'SELLER', storeName: s.storeName, storeDescription: s.storeDescription,
  }));

  // Users — Buyers
  const buyerUsers = buyers.map(b => ({
    firstName: b.firstName, lastName: b.lastName, email: b.email,
    password: passwordHash, phoneNumber: `+1-555-${randomInt(100, 999)}-${randomInt(1000, 9999)}`,
    address: `${randomInt(100, 9999)} ${pick(['Oak', 'Maple', 'Pine', 'Cedar', 'Elm'])} St`,
    city: pick(['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Austin', 'Seattle', 'Portland']),
    country: 'USA',
    role: 'BUYER', storeName: null, storeDescription: null,
  }));

  const allUsers = [adminUser, ...sellerUsers, ...buyerUsers];
  sqlParts.push(insert('users',
    ['first_name', 'last_name', 'username', 'email', 'password', 'phone_number', 'address', 'city', 'country', 'role', 'store_name', 'store_description'],
    allUsers.map(u => [u.firstName, u.lastName, u.email.split('@')[0], u.email, u.password, u.phoneNumber, u.address, u.city, u.country, u.role, u.storeName, u.storeDescription])
  ));

  // 3. Products
  sqlParts.push('\n-- ─── Products ───────────────────────────────');
  const catMap = {};
  categories.forEach((c, i) => { catMap[c.name] = i + 1; });

  // Map seller index (1-based after admin) to their category
  const sellerCatMap = {};
  sellers.forEach((s, i) => {
    sellerCatMap[s.category] = i + 2; // +2 because admin is id=1
  });

  let productId = 0;
  const productRows = [];

  for (const cat of categories) {
    const catId = catMap[cat.name];
    const sellerId = sellerCatMap[cat.name];
    const templates = productTemplates[cat.name];
    if (!templates) continue;

    // Generate ~100 products per category using templates + variations
    const productsPerTemplate = Math.ceil(100 / templates.length);
    const adjectives = ['Premium', 'Deluxe', 'Professional', 'Ultra', 'Advanced', 'Classic', 'Modern', 'Essential', 'Compact', 'Portable', 'Eco-Friendly', 'Luxury', 'Basic', 'Standard', 'Superior'];

    for (const tpl of templates) {
      for (let v = 0; v < productsPerTemplate; v++) {
        productId++;
        const adj = pick(adjectives);
        const variationSuffix = v === 0 ? '' : ` v${v + 1}`;
        const prefix = v % 3 === 0 ? '' : (v % 3 === 1 ? `${adj} ` : '');
        const name = `${prefix}${tpl.name}${variationSuffix}`;
        const desc = v === 0 ? tpl.desc : `${tpl.desc} — ${pick(['New improved', 'Latest version', 'Best seller', 'Top rated', 'Customer favorite'])}`;
        const price = +(tpl.price * (0.8 + Math.random() * 0.4)).toFixed(2); // ±20%
        const stock = randomInt(0, 200);
        const imageUrl = `https://picsum.photos/seed/${productId}/400/400`;

        productRows.push([name, desc, price, imageUrl, stock, catId, sellerId]);
      }
    }
  }

  sqlParts.push(insert('products',
    ['name', 'description', 'price', 'image_url', 'stock_quantity', 'category_id', 'seller_id'],
    productRows
  ));

  // 4. Orders
  sqlParts.push('\n-- ─── Orders ─────────────────────────────────');
  const orderRows = [];
  const orderItemRows = [];

  // Create orders for buyers (buyer IDs: admin=1, sellers=2-9, buyers=10-14)
  // Buyers are at indices 10, 11, 12, 13, 14 (1-indexed)
  const buyerIds = allUsers.map((u, i) => u.role === 'BUYER' ? i + 1 : null).filter(Boolean);

  let orderItemId = 0;
  let orderId = 0;

  // All product IDs are 1..productRows.length
  const totalProducts = productRows.length;

  for (const buyerId of buyerIds) {
    const numOrders = randomInt(1, 4);
    for (let o = 0; o < numOrders; o++) {
      orderId++;
      const daysAgo = randomInt(1, 60);
      const orderDate = new Date();
      orderDate.setDate(orderDate.getDate() - daysAgo);

      // Random items
      const numItems = randomInt(1, 5);
      let orderTotal = 0;
      const itemsForThisOrder = [];

      for (let i = 0; i < numItems; i++) {
        const prodId = randomInt(1, totalProducts);
        const qty = randomInt(1, 3);
        // Extract price from product row: row index = prodId - 1, price is at index 2
        const price = productRows[prodId - 1][2];
        orderItemId++;
        itemsForThisOrder.push([orderItemId, orderId, prodId, qty, price]);
        orderTotal += price * qty;
      }

      const status = pick(orderStatuses);
      const formattedDate = orderDate.toISOString().slice(0, 19).replace('T', ' ');
      orderRows.push([orderId, buyerId, formattedDate, +orderTotal.toFixed(2), status]);
      orderItemRows.push(...itemsForThisOrder);
    }
  }

  // We need to disable FK checks for order insertion since we have circular refs between orders and payments
  // Actually, no circular ref — orders just has user_id FK. Let's just do INSERT.
  sqlParts.push(insert('orders',
    ['id', 'user_id', 'order_date', 'total', 'status'],
    orderRows
  ));

  // 5. Order Items
  sqlParts.push('\n-- ─── Order Items ───────────────────────────');
  sqlParts.push(insert('order_items',
    ['id', 'order_id', 'product_id', 'quantity', 'price'],
    orderItemRows
  ));

  // 6. Update sequences for auto-increment
  sqlParts.push('\n-- ─── Update sequences ──────────────────────');
  sqlParts.push(`SELECT setval('categories_id_seq', ${categories.length}, true);`);
  sqlParts.push(`SELECT setval('users_id_seq', ${allUsers.length}, true);`);
  sqlParts.push(`SELECT setval('products_id_seq', ${totalProducts}, true);`);
  sqlParts.push(`SELECT setval('orders_id_seq', ${orderId}, true);`);
  sqlParts.push(`SELECT setval('order_items_id_seq', ${orderItemId}, true);`);

  // Write file
  const output = sqlParts.join('\n');
  const outputPath = __dirname + '/seed_data.sql';
  fs.writeFileSync(outputPath, output);
  console.log(`✅ Generated seed_data.sql with:`);
  console.log(`   - ${categories.length} categories`);
  console.log(`   - ${allUsers.length} users (1 admin, ${sellers.length} sellers, ${buyers.length} buyers)`);
  console.log(`   - ${totalProducts} products`);
  console.log(`   - ${orderId} orders with ${orderItemId} order items`);
  console.log(`   - Password for all users: ${PASSWORD}`);
  console.log(`   → ${outputPath}`);
}

main().catch(console.error);
