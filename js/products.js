/* Product catalogue. Prices are in Nigerian naira (NGN). */
(function (global) {
  'use strict';

  var CATEGORIES = [
    {
      "id": "all",
      "label": "Recommended"
    },
    {
      "id": "beauty",
      "label": "Beauty & Health"
    },
    {
      "id": "women-clothing",
      "label": "Women's Clothing"
    },
    {
      "id": "home",
      "label": "Home & Kitchen"
    },
    {
      "id": "men",
      "label": "Men's Clothing"
    },
    {
      "id": "women-shoes",
      "label": "Women's Shoe"
    },
    {
      "id": "sports",
      "label": "Sports & Outdoor"
    },
    {
      "id": "toys",
      "label": "Toys & Games"
    },
    {
      "id": "kids",
      "label": "Kids Fashion"
    },
    {
      "id": "auto",
      "label": "Auto Motive"
    },
    {
      "id": "watches",
      "label": "Luxury Watches"
    }
  ];

  var PRODUCTS = [
    {
      "id": "range-rover-autobiography-2019",
      "name": "2019 Land Rover Range Rover Autobiography",
      "category": "auto",
      "price": 220000000,
      "rating": 4,
      "image": "assets/img/products/range-rover-autobiography-2019.webp",
      "w": 700,
      "h": 400,
      "featured": true,
      "description": "Flagship luxury SUV with a hand-finished leather interior, adaptive air suspension and effortless long-distance comfort."
    },
    {
      "id": "self-made-cream",
      "name": "Self Made Header Cream, Body & Face Cream",
      "category": "beauty",
      "price": 12000,
      "rating": 4,
      "image": "assets/img/products/self-made-cream.webp",
      "w": 720,
      "h": 404,
      "featured": true,
      "description": "Rich, fast-absorbing cream for body and face that keeps skin soft and hydrated all day."
    },
    {
      "id": "morning-routine-face-cream",
      "name": "Complete Morning Routine Face Cream",
      "category": "beauty",
      "price": 28000,
      "rating": 5,
      "image": "assets/img/products/morning-routine-face-cream.webp",
      "w": 400,
      "h": 250,
      "featured": true,
      "description": "A complete morning skincare routine to cleanse, treat and moisturise in minutes for a fresh, healthy glow."
    },
    {
      "id": "astronomia-revolution",
      "name": "Jacob & Co Astronomia Revolution-1",
      "category": "watches",
      "price": 210000000,
      "rating": 3,
      "image": "assets/img/products/astronomia-revolution.webp",
      "w": 720,
      "h": 480,
      "featured": true,
      "description": "Rose-gold tourbillon timepiece with a multi-axis rotating movement, made for serious collectors."
    },
    {
      "id": "plate-set-dish-rack",
      "name": "Complete Plate Set With Dish Rack",
      "category": "home",
      "price": 32000,
      "rating": 5,
      "image": "assets/img/products/plate-set-dish-rack.webp",
      "w": 275,
      "h": 183,
      "featured": true,
      "description": "Durable dinner plate set that comes with a neat dish rack to keep your kitchen organised."
    },
    {
      "id": "oyster-perpetual-datejust",
      "name": "Rolex Oyster Perpetual Datejust",
      "category": "watches",
      "price": 143000000,
      "rating": 5,
      "image": "assets/img/products/oyster-perpetual-datejust.webp",
      "w": 720,
      "h": 480,
      "featured": false,
      "description": "The classic Datejust with a polished bracelet and a date window at three o'clock. Timeless on any wrist."
    },
    {
      "id": "kitchen-appliances",
      "name": "All Kitchen Appliance & Machines",
      "category": "home",
      "price": 980000,
      "rating": 4,
      "image": "assets/img/products/kitchen-appliances.webp",
      "w": 297,
      "h": 170,
      "featured": false,
      "description": "Blender, mixer, kettle and more. Everything you need to equip a modern kitchen in one bundle."
    },
    {
      "id": "lego-blocks",
      "name": "Kid's Lego Blocks (Ages 3+)",
      "category": "toys",
      "price": 28000,
      "rating": 5,
      "image": "assets/img/products/lego-blocks.webp",
      "w": 265,
      "h": 190,
      "featured": false,
      "description": "Colourful building blocks that spark creativity and help children develop motor skills through play."
    },
    {
      "id": "bugatti-chiron",
      "name": "Bugatti Chiron Tourbillon V12 Engine",
      "category": "auto",
      "price": 2000006000,
      "rating": 3,
      "image": "assets/img/products/bugatti-chiron.webp",
      "w": 720,
      "h": 405,
      "featured": false,
      "description": "A hypercar icon with breathtaking acceleration and a sculpted, aerodynamic body."
    },
    {
      "id": "plate-set-blue-flower",
      "name": "Complete Plate Set With Blue Flower Decoration",
      "category": "home",
      "price": 32000,
      "rating": 5,
      "image": "assets/img/products/plate-set-blue-flower.webp",
      "w": 254,
      "h": 198,
      "featured": false,
      "description": "Elegant dinner set hand-decorated with a blue flower pattern. Perfect for everyday meals and special guests."
    },
    {
      "id": "kings-spoon-set",
      "name": "King's Spoon Set, Golden Handle",
      "category": "home",
      "price": 21000,
      "rating": 4,
      "image": "assets/img/products/kings-spoon-set.webp",
      "w": 259,
      "h": 194,
      "featured": false,
      "description": "A regal spoon set with golden handles that adds a touch of luxury to your dining table."
    },
    {
      "id": "daredevil-race-cars",
      "name": "Daredevil Charge Race Cars by TGTV",
      "category": "toys",
      "price": 12000,
      "rating": 3,
      "image": "assets/img/products/daredevil-race-cars.webp",
      "w": 299,
      "h": 168,
      "featured": false,
      "description": "High-speed charge-and-go race cars with stunt-ready wheels for hours of racing fun."
    },
    {
      "id": "rm57-falcon",
      "name": "Richard Mille RM57 Falcon, Swiss Made",
      "category": "watches",
      "price": 2000000000,
      "rating": 5,
      "image": "assets/img/products/rm57-falcon.webp",
      "w": 720,
      "h": 480,
      "featured": false,
      "description": "An ultra-exclusive Swiss-made masterpiece with a sculpted case and a skeleton movement."
    },
    {
      "id": "instant-cooking-pot",
      "name": "Instant Cooking Pot With Higher Technology",
      "category": "home",
      "price": 210000,
      "rating": 3,
      "image": "assets/img/products/instant-cooking-pot.webp",
      "w": 259,
      "h": 194,
      "featured": false,
      "description": "Smart multi-function cooker with precise heat control. Cook faster and with less effort."
    },
    {
      "id": "japanese-spoon",
      "name": "Japanese Style Measuring & Serving Spoon",
      "category": "home",
      "price": 9000,
      "rating": 5,
      "image": "assets/img/products/japanese-spoon.webp",
      "w": 275,
      "h": 183,
      "featured": false,
      "description": "Beautifully crafted spoon for accurate measuring and graceful serving."
    },
    {
      "id": "kitchen-gift-items",
      "name": "Kitchen Appliance & Machines Gift Items",
      "category": "home",
      "price": 220000000,
      "rating": 4,
      "image": "assets/img/products/kitchen-gift-items.webp",
      "w": 265,
      "h": 190,
      "featured": false,
      "description": "A premium selection of kitchen appliances and machines, ideal as a gift set."
    },
    {
      "id": "astronomia-typhoon",
      "name": "Jacob & Co Astronomia Tourbillon Typhoon",
      "category": "watches",
      "price": 1200000000,
      "rating": 3,
      "image": "assets/img/products/astronomia-typhoon.webp",
      "w": 720,
      "h": 480,
      "featured": false,
      "description": "A mechanical sculpture on the wrist, with a spinning tourbillon and a vivid celestial dial."
    },
    {
      "id": "stainless-steel-pot",
      "name": "Eco-Friendly Seamless Stainless Steel Pot",
      "category": "home",
      "price": 8200,
      "rating": 5,
      "image": "assets/img/products/stainless-steel-pot.webp",
      "w": 278,
      "h": 181,
      "featured": false,
      "description": "Seamless, easy-to-clean stainless steel pot that heats evenly and lasts for years."
    },
    {
      "id": "rolls-royce-phantom",
      "name": "Rolls Royce Phantom, Hand-Crafted Luxury",
      "category": "auto",
      "price": 540000000,
      "rating": 3,
      "image": "assets/img/products/rolls-royce-phantom.webp",
      "w": 720,
      "h": 486,
      "featured": false,
      "description": "The pinnacle of hand-crafted luxury: a silent cabin and a magic-carpet ride."
    },
    {
      "id": "rmul1",
      "name": "Ultra Rare Richard Mille RMUL1",
      "category": "watches",
      "price": 830000000,
      "rating": 4,
      "image": "assets/img/products/rmul1.webp",
      "w": 720,
      "h": 605,
      "featured": false,
      "description": "An ultra-thin, ultra-rare Richard Mille. Technical brilliance in an exceptionally light case."
    },
    {
      "id": "steel-family-spoon-set",
      "name": "Stainless Steel Family Spoon Set",
      "category": "home",
      "price": 13000,
      "rating": 4,
      "image": "assets/img/products/steel-family-spoon-set.webp",
      "w": 720,
      "h": 480,
      "featured": false,
      "description": "Polished stainless steel spoon set sized for the whole family. Dishwasher safe."
    },
    {
      "id": "opera-godfather",
      "name": "Jacob & Co Opera Godfather 50th Anniversary Watch",
      "category": "watches",
      "price": 3000000000,
      "rating": 4,
      "image": "assets/img/products/opera-godfather.webp",
      "w": 600,
      "h": 400,
      "featured": false,
      "description": "A limited anniversary piece that plays the famous theme and features a hand-finished dial."
    },
    {
      "id": "daytona-green-sapphire",
      "name": "Rolex Cosmograph Daytona Green Sapphire",
      "category": "watches",
      "price": 114000000,
      "rating": 3,
      "image": "assets/img/products/daytona-green-sapphire.webp",
      "w": 720,
      "h": 574,
      "featured": false,
      "description": "A Cosmograph Daytona with a green sapphire finish, designed for speed and style."
    },
    {
      "id": "table-tennis-game",
      "name": "Kid's Table Tennis Simulator Game",
      "category": "toys",
      "price": 4700,
      "rating": 3,
      "image": "assets/img/products/table-tennis-game.webp",
      "w": 275,
      "h": 183,
      "featured": false,
      "description": "Fun table tennis simulator that builds focus and hand-eye coordination."
    },
    {
      "id": "brick-game-teddy",
      "name": "Build Brick Game for Kids With Teddy Bear",
      "category": "toys",
      "price": 32000,
      "rating": 4,
      "image": "assets/img/products/brick-game-teddy.webp",
      "w": 272,
      "h": 185,
      "featured": false,
      "description": "Creative brick building set with a cuddly teddy bear companion."
    },
    {
      "id": "mens-summer-coat",
      "name": "Men's Summer Coat, Brown",
      "category": "men",
      "price": 32000,
      "rating": 5,
      "image": "assets/img/products/mens-summer-coat.webp",
      "w": 266,
      "h": 189,
      "featured": false,
      "description": "Lightweight brown coat with a clean cut. Smart enough for the office and relaxed enough for weekends."
    },
    {
      "id": "womens-leather-shoes",
      "name": "Women's Italian Leather Black Shoes",
      "category": "women-shoes",
      "price": 10400,
      "rating": 3,
      "image": "assets/img/products/womens-leather-shoes.webp",
      "w": 281,
      "h": 179,
      "featured": false,
      "description": "Classic black leather shoes with Italian styling and a comfortable fit."
    },
    {
      "id": "rose-noire-droptail",
      "name": "Rolls Royce La Rose Noire Droptail",
      "category": "auto",
      "price": 9000000000,
      "rating": 5,
      "image": "assets/img/products/rose-noire-droptail.webp",
      "w": 720,
      "h": 480,
      "featured": false,
      "description": "A one-of-a-kind coachbuilt roadster finished in deep rose-black. The ultimate statement of exclusivity."
    },
    {
      "id": "tea-coffee-mug-set",
      "name": "Tea & Coffee Mug Complete Set",
      "category": "home",
      "price": 13090,
      "rating": 3,
      "image": "assets/img/products/tea-coffee-mug-set.webp",
      "w": 279,
      "h": 181,
      "featured": false,
      "description": "A complete mug set for tea and coffee lovers, with matching saucers and a modern finish."
    },
    {
      "id": "rainbow-daytona",
      "name": "Rolex Rainbow Daytona From Sotheby's",
      "category": "watches",
      "price": 710000000,
      "rating": 4,
      "image": "assets/img/products/rainbow-daytona.webp",
      "w": 720,
      "h": 540,
      "featured": false,
      "description": "A gem-set Rainbow Daytona that once sold through Sotheby's. A dazzling collector's piece."
    },
    {
      "id": "range-rover-sport-2024",
      "name": "2024 Range Rover Sport Autobiography",
      "category": "auto",
      "price": 220000000,
      "rating": 3,
      "image": "assets/img/products/range-rover-sport-2024.webp",
      "w": 640,
      "h": 320,
      "featured": false,
      "description": "Dynamic luxury SUV with a sporty stance, a premium interior and the latest driver-assist technology."
    },
    {
      "id": "corporate-tuxedo",
      "name": "Corporate Work Tuxedo for Men",
      "category": "men",
      "price": 56000,
      "rating": 4,
      "image": "assets/img/products/corporate-tuxedo.webp",
      "w": 275,
      "h": 183,
      "featured": false,
      "description": "A sharp, tailored tuxedo for the office, events and every occasion that calls for polish."
    },
    {
      "id": "mclaren-senna",
      "name": "McLaren Senna V16 Engine",
      "category": "auto",
      "price": 1800000000,
      "rating": 5,
      "image": "assets/img/products/mclaren-senna.webp",
      "w": 520,
      "h": 390,
      "featured": false,
      "description": "A track-focused supercar engineered for pure performance and uncompromising precision."
    },
    {
      "id": "pink-outdoor-shoe",
      "name": "Women's Casual Pink Outdoor Shoe",
      "category": "women-shoes",
      "price": 7000,
      "rating": 3,
      "image": "assets/img/products/pink-outdoor-shoe.webp",
      "w": 275,
      "h": 183,
      "featured": false,
      "description": "Lightweight pink casual shoe that's comfortable for walks, errands and weekends outdoors."
    },
    {
      "id": "maybach-s680",
      "name": "Mercedes-Benz Maybach S-680",
      "category": "auto",
      "price": 600000000,
      "rating": 5,
      "image": "assets/img/products/maybach-s680.webp",
      "w": 720,
      "h": 432,
      "featured": false,
      "description": "Executive-class luxury with a V12 engine, reclining rear seats and a first-class cabin."
    },
    {
      "id": "floral-slingback-heels",
      "name": "Floral Slingback Heels",
      "category": "women-shoes",
      "price": 18500,
      "rating": 4,
      "image": "assets/img/products/floral-slingback-heels.webp",
      "w": 259,
      "h": 194,
      "featured": false,
      "description": "Statement slingback heels in a floral print. Elegant for weddings, dinners and nights out."
    },
    {
      "id": "leopard-running-sneakers",
      "name": "Women's Leopard Print Running Sneakers",
      "category": "women-shoes",
      "price": 24000,
      "rating": 4,
      "image": "assets/img/products/leopard-running-sneakers.webp",
      "w": 244,
      "h": 207,
      "featured": false,
      "description": "Cushioned running sneakers with a bold leopard-print upper."
    },
    {
      "id": "white-training-sneakers",
      "name": "White Everyday Training Sneakers",
      "category": "sports",
      "price": 28500,
      "rating": 5,
      "image": "assets/img/products/white-training-sneakers.webp",
      "w": 244,
      "h": 207,
      "featured": false,
      "description": "Clean white sneakers that go from the gym to the street."
    },
    {
      "id": "blue-running-trainers",
      "name": "Blue Cushioned Running Trainers",
      "category": "sports",
      "price": 26000,
      "rating": 4,
      "image": "assets/img/products/blue-running-trainers.webp",
      "w": 239,
      "h": 211,
      "featured": false,
      "description": "Supportive blue trainers with responsive cushioning for daily runs."
    },
    {
      "id": "performance-running-shoes",
      "name": "Lightweight Performance Running Shoes",
      "category": "sports",
      "price": 31000,
      "rating": 4,
      "image": "assets/img/products/performance-running-shoes.webp",
      "w": 285,
      "h": 177,
      "featured": false,
      "description": "Breathable, lightweight running shoes built for speed and long-distance comfort."
    },
    {
      "id": "navy-overcoat",
      "name": "Men's Navy Long Overcoat",
      "category": "men",
      "price": 45000,
      "rating": 5,
      "image": "assets/img/products/navy-overcoat.webp",
      "w": 225,
      "h": 225,
      "featured": false,
      "description": "A tailored navy overcoat that adds instant polish to any outfit."
    },
    {
      "id": "shirt-trouser-set",
      "name": "Men's Slim-Fit Shirt & Trouser Set",
      "category": "men",
      "price": 38000,
      "rating": 4,
      "image": "assets/img/products/shirt-trouser-set.webp",
      "w": 225,
      "h": 225,
      "featured": false,
      "description": "A slim-fit shirt and trouser combination for a sharp smart-casual look."
    },
    {
      "id": "enamel-cooking-pot",
      "name": "Red Enamel Cooking Pot",
      "category": "home",
      "price": 15500,
      "rating": 4,
      "image": "assets/img/products/enamel-cooking-pot.webp",
      "w": 259,
      "h": 194,
      "featured": false,
      "description": "A classic enamel pot with a lid that is perfect for soups, stews and family meals."
    },
    {
      "id": "wooden-serving-spoon",
      "name": "Handcrafted Wooden Serving Spoon",
      "category": "home",
      "price": 5500,
      "rating": 4,
      "image": "assets/img/products/wooden-serving-spoon.webp",
      "w": 275,
      "h": 183,
      "featured": false,
      "description": "A smooth, handcrafted wooden spoon that is gentle on cookware and great for serving."
    },
    {
      "id": "skincare-collection",
      "name": "Everyday Skincare Collection",
      "category": "beauty",
      "price": 35000,
      "rating": 5,
      "image": "assets/img/products/skincare-collection.webp",
      "w": 720,
      "h": 480,
      "featured": false,
      "description": "A curated skincare collection for a simple, effective daily routine."
    },
    {
      "id": "lamborghini-revuelto",
      "name": "Lamborghini Revuelto",
      "category": "auto",
      "price": 950000000,
      "rating": 5,
      "image": "assets/img/products/lamborghini-revuelto.webp",
      "w": 720,
      "h": 540,
      "featured": false,
      "description": "A hybrid V12 supercar with razor-sharp styling and extraordinary performance."
    },
    {
      "id": "mclaren-artura",
      "name": "McLaren Artura",
      "category": "auto",
      "price": 400000000,
      "rating": 4,
      "image": "assets/img/products/mclaren-artura.webp",
      "w": 720,
      "h": 376,
      "featured": false,
      "description": "A high-performance hybrid supercar with a lightweight carbon structure."
    },
    {
      "id": "toy-cars-playset",
      "name": "Die-Cast Toy Cars Playset",
      "category": "toys",
      "price": 6500,
      "rating": 4,
      "image": "assets/img/products/toy-cars-playset.webp",
      "w": 275,
      "h": 183,
      "featured": false,
      "description": "Collectible die-cast toy cars that are ready for racing on the living-room floor."
    },
    {
      "id": "rm026-serpent",
      "name": "Richard Mille RM 026 Tourbillon Serpent",
      "category": "watches",
      "price": 1500000000,
      "rating": 5,
      "image": "assets/img/products/rm026-serpent.webp",
      "w": 720,
      "h": 497,
      "featured": false,
      "description": "A diamond-set tourbillon with a gem-studded serpent coiled across the dial."
    },
    {
      "id": "rm17-02-titanium",
      "name": "Richard Mille RM 17-02 Titanium Tourbillon",
      "category": "watches",
      "price": 900000000,
      "rating": 4,
      "image": "assets/img/products/rm17-02-titanium.webp",
      "w": 600,
      "h": 400,
      "featured": false,
      "description": "A skeleton tourbillon in a titanium case, paired with a vivid blue rubber strap."
    },
    {
      "id": "oyster-day-date-gold",
      "name": "Rolex Oyster Perpetual Day-Date Gold",
      "category": "watches",
      "price": 160000000,
      "rating": 5,
      "image": "assets/img/products/oyster-day-date-gold.webp",
      "w": 720,
      "h": 480,
      "featured": false,
      "description": "The iconic gold Day-Date: a presidential bracelet and the day spelled out in full."
    },
    {
      "id": "astronomia-flawless",
      "name": "Jacob & Co Astronomia Flawless",
      "category": "watches",
      "price": 1400000000,
      "rating": 4,
      "image": "assets/img/products/astronomia-flawless.webp",
      "w": 720,
      "h": 509,
      "featured": false,
      "description": "A transparent case reveals a floating astronomical movement set with coloured gems."
    },
    {
      "id": "billionaire-timeless-treasure",
      "name": "Jacob & Co Billionaire Timeless Treasure",
      "category": "watches",
      "price": 5000000000,
      "rating": 5,
      "image": "assets/img/products/billionaire-timeless-treasure.webp",
      "w": 720,
      "h": 405,
      "featured": false,
      "description": "A dazzling yellow-sapphire-covered timepiece with emerald accents. Pure extravagance."
    }
  ];

  global.ShopmegaData = { CATEGORIES: CATEGORIES, PRODUCTS: PRODUCTS };
})(window);
