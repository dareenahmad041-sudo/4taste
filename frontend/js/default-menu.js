// Default signature menu items for 4 Taste Restaurant
// Categories: Burger, Doner, Pizza, Sides, Drinks, Salads, Lasagna

export const MENU_CATEGORIES = [
  "Burger",
  "Doner",
  "Pizza",
  "Lasagna",
  "Sides",
  "Salads",
  "Drinks"
];

export const DEFAULT_CATEGORIES = ["All", ...MENU_CATEGORIES];

export const DEFAULT_MENU_ITEMS = [
  // Burger
  {
    name: "Classic Burger",
    category: "Burger",
    price: 6000,
    variants: [
      { label: "90g", price: 6000 },
      { label: "120g", price: 8000 },
      { label: "150g", price: 10000 }
    ],
    comboPrice: 1000,
    description: "Single flame-grilled beef patty, crisp lettuce, ripe tomato, pickles, onion, and house sauce on a soft toasted bun.",
    imageUrl: "assets/classic-burger.jpg",
    available: true,
    calories: 560,
    prepTime: "12 min",
    sortOrder: 1
  },
  {
    name: "Cheese Burger",
    category: "Burger",
    price: 6000,
    variants: [
      { label: "90g", price: 6000 },
      { label: "120g", price: 8000 },
      { label: "150g", price: 10000 }
    ],
    comboPrice: 1000,
    description: "Single grilled beef patty with melted cheddar cheese, pickles, onion, and creamy house sauce on a toasted bun.",
    imageUrl: "assets/cheese-burger.jpg",
    available: true,
    calories: 640,
    prepTime: "12 min",
    sortOrder: 2
  },
  {
    name: "BBQ Burger",
    category: "Burger",
    price: 6000,
    variants: [
      { label: "90g", price: 6000 },
      { label: "120g", price: 8000 },
      { label: "150g", price: 10000 }
    ],
    comboPrice: 1000,
    description: "Single charcoal-grilled beef patty with melted cheddar, caramelized onions, and smoky house BBQ sauce on a toasted bun.",
    imageUrl: "assets/bbq-burger.jpg",
    available: true,
    calories: 710,
    prepTime: "14 min",
    sortOrder: 3
  },
  // Doner
  {
    name: "Small Sandwich",
    category: "Doner",
    price: 2000,
    optionsLabel: "Choose Your Meat",
    variants: [
      { label: "Meat Doner", price: 2000 },
      { label: "Chicken Doner", price: 2000 }
    ],
    description: "Warm sesame roll filled with freshly shaved doner, crisp lettuce, ripe tomato, red onion, and house garlic sauce.",
    imageUrl: "assets/doner-small.jpg",
    available: true,
    prepTime: "8 min",
    sortOrder: 4
  },
  {
    name: "Large Sandwich",
    category: "Doner",
    price: 6000,
    optionsLabel: "Choose Your Meat",
    variants: [
      { label: "Meat Doner", price: 6000 },
      { label: "Chicken Doner", price: 6000 }
    ],
    description: "Toasted Turkish flatbread stuffed generously with shaved doner, fresh sliced tomatoes, lettuce, red onion, and herbs.",
    imageUrl: "assets/doner-large.jpg",
    available: true,
    prepTime: "10 min",
    sortOrder: 5
  },
  {
    name: "Doner Roll (Durum)",
    category: "Doner",
    price: 7000,
    optionsLabel: "Choose Your Meat",
    variants: [
      { label: "Meat Doner", price: 7000 },
      { label: "Chicken Doner", price: 7000 }
    ],
    description: "Thin toasted durum wrap rolled with tender shaved doner, fresh salad, onion, and creamy garlic yogurt sauce.",
    imageUrl: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=80",
    available: true,
    prepTime: "10 min",
    sortOrder: 6
  },
  {
    name: "Viking Doner",
    category: "Doner",
    price: 7000,
    optionsLabel: "Choose Your Meat",
    variants: [
      { label: "Meat Doner", price: 7000 },
      { label: "Chicken Doner", price: 7000 }
    ],
    description: "Signature boat-shaped toasted pide loaded with shaved doner, fresh tomato, herbs, and drizzled white garlic sauce.",
    imageUrl: "assets/doner-viking.jpg",
    available: true,
    prepTime: "12 min",
    sortOrder: 7
  },
  {
    name: "Doner Plate",
    category: "Doner",
    price: 9000,
    optionsLabel: "Choose Your Meat",
    variants: [
      { label: "Meat Doner", price: 9000 },
      { label: "Chicken Doner", price: 9000 },
      { label: "Mix (Meat & Chicken)", price: 9000 }
    ],
    description: "Platter of freshly shaved doner served with golden fries, crisp garden salad, red onion, and house garlic sauce.",
    imageUrl: "assets/doner-plate.jpg",
    available: true,
    prepTime: "12 min",
    sortOrder: 8
  },
  // Pizza (exact 12 items — Small 6,500 / Medium 10,000 / Large 13,500)
  {
    name: "Margherita",
    category: "Pizza",
    price: 6500,
    optionsLabel: "See Sizes",
    variants: [
      { label: "Small", price: 6500 },
      { label: "Medium", price: 10000 },
      { label: "Large", price: 13500 }
    ],
    description: "Classic and simple with rich tomato sauce and mozzarella cheese.",
    imageUrl: "assets/pizza-margherita.jpg",
    available: true,
    prepTime: "15 min",
    sortOrder: 9
  },
  {
    name: "Pepperoni",
    category: "Pizza",
    price: 6500,
    optionsLabel: "See Sizes",
    variants: [
      { label: "Small", price: 6500 },
      { label: "Medium", price: 10000 },
      { label: "Large", price: 13500 }
    ],
    description: "Loaded with premium pepperoni slices and mozzarella cheese on our classic tomato sauce.",
    imageUrl: "assets/pizza-pepperoni.jpg",
    available: true,
    prepTime: "15 min",
    sortOrder: 10
  },
  {
    name: "Tuna",
    category: "Pizza",
    price: 6500,
    optionsLabel: "See Sizes",
    variants: [
      { label: "Small", price: 6500 },
      { label: "Medium", price: 10000 },
      { label: "Large", price: 13500 }
    ],
    description: "Flaky tuna, red onions, and mozzarella cheese on a rich tomato sauce base.",
    imageUrl: "assets/pizza-tuna.jpg",
    available: true,
    prepTime: "15 min",
    sortOrder: 11
  },
  {
    name: "Bolognese",
    category: "Pizza",
    price: 6500,
    optionsLabel: "See Sizes",
    variants: [
      { label: "Small", price: 6500 },
      { label: "Medium", price: 10000 },
      { label: "Large", price: 13500 }
    ],
    description: "Hearty bolognese sauce made with seasoned beef topped with mozzarella cheese.",
    imageUrl: "assets/pizza-bolognese.jpg",
    available: true,
    prepTime: "16 min",
    sortOrder: 12
  },
  {
    name: "Veggie",
    category: "Pizza",
    price: 6500,
    optionsLabel: "See Sizes",
    variants: [
      { label: "Small", price: 6500 },
      { label: "Medium", price: 10000 },
      { label: "Large", price: 13500 }
    ],
    description: "Loaded with mushrooms, pepper, onion, olives, corn, and mozzarella cheese on tomato sauce.",
    imageUrl: "assets/pizza-veggie.jpg",
    available: true,
    prepTime: "15 min",
    sortOrder: 13
  },
  {
    name: "Chicken",
    category: "Pizza",
    price: 6500,
    optionsLabel: "See Sizes",
    variants: [
      { label: "Small", price: 6500 },
      { label: "Medium", price: 10000 },
      { label: "Large", price: 13500 }
    ],
    description: "Tender grilled chicken and mozzarella cheese over our signature tomato sauce.",
    imageUrl: "assets/pizza-chicken.jpg",
    available: true,
    prepTime: "16 min",
    sortOrder: 14
  },
  {
    name: "4Taste Special",
    category: "Pizza",
    price: 6500,
    optionsLabel: "See Sizes",
    variants: [
      { label: "Small", price: 6500 },
      { label: "Medium", price: 10000 },
      { label: "Large", price: 13500 }
    ],
    description: "Four flavors, one pizza! Enjoy chicken, minced beef, meat doner, and pepperoni in every slice for the ultimate variety and flavor.",
    imageUrl: "assets/pizza-4taste-special.jpg",
    available: true,
    prepTime: "18 min",
    sortOrder: 15
  },
  {
    name: "Mixed Chicken Pizza",
    category: "Pizza",
    price: 6500,
    optionsLabel: "See Sizes",
    variants: [
      { label: "Small", price: 6500 },
      { label: "Medium", price: 10000 },
      { label: "Large", price: 13500 }
    ],
    description: "Tender chicken pieces with mushrooms, olives and mozzarella cheese on a rich tomato sauce.",
    imageUrl: "assets/pizza-mixed-chicken.jpg",
    available: true,
    prepTime: "16 min",
    sortOrder: 16
  },
  {
    name: "Mixed Meat Pizza",
    category: "Pizza",
    price: 6500,
    optionsLabel: "See Sizes",
    variants: [
      { label: "Small", price: 6500 },
      { label: "Medium", price: 10000 },
      { label: "Large", price: 13500 }
    ],
    description: "A delicious combination of minced meat, mushrooms, olives, corn and mozzarella cheese on our classic tomato sauce.",
    imageUrl: "assets/pizza-mixed-meat.jpg",
    available: true,
    prepTime: "16 min",
    sortOrder: 17
  },
  {
    name: "Mexican Pizza",
    category: "Pizza",
    price: 6500,
    optionsLabel: "See Sizes",
    variants: [
      { label: "Small", price: 6500 },
      { label: "Medium", price: 10000 },
      { label: "Large", price: 13500 }
    ],
    description: "Spicy Mexican-style pizza loaded with seasoned beef, jalapenos, sweet corn, olives, and onions on a rich tomato base with melted mozzarella.",
    imageUrl: "assets/pizza-mexican.jpg",
    available: true,
    prepTime: "16 min",
    sortOrder: 18
  },
  {
    name: "Doner Pizza",
    category: "Pizza",
    price: 6500,
    optionsLabel: "See Sizes",
    variants: [
      { label: "Small", price: 6500 },
      { label: "Medium", price: 10000 },
      { label: "Large", price: 13500 }
    ],
    description: "Juicy doner meat layered over mozzarella and tomato sauce, finished with creamy garlic sauce for a bold and satisfying flavor.",
    imageUrl: "assets/pizza-doner.jpg",
    available: true,
    prepTime: "16 min",
    sortOrder: 19
  },
  {
    name: "Calzone (Cheese & Minced Meat)",
    category: "Pizza",
    price: 6500,
    optionsLabel: "See Sizes",
    variants: [
      { label: "Small", price: 6500 },
      { label: "Medium", price: 10000 },
      { label: "Large", price: 13500 }
    ],
    description: "Oven-baked folded pizza filled with mozzarella cheese and seasoned minced meat.",
    imageUrl: "assets/pizza-calzone.jpg",
    available: true,
    prepTime: "18 min",
    sortOrder: 20
  },
  // Sides (exact 4 items)
  {
    name: "Fries",
    category: "Sides",
    price: 2000,
    description: "Crispy golden french fries, lightly salted and served hot.",
    imageUrl: "assets/fries.jpg",
    available: true,
    prepTime: "6 min",
    sortOrder: 22
  },
  {
    name: "Cheddar Cheese Fries",
    category: "Sides",
    price: 3000,
    description: "Golden crispy fries topped with warm melted cheddar cheese sauce.",
    imageUrl: "assets/cheddar-fries.jpg",
    available: true,
    prepTime: "8 min",
    sortOrder: 23
  },
  {
    name: "Extra Jalapeno",
    category: "Sides",
    price: 500,
    description: "Sliced spicy jalapenos on the side.",
    imageUrl: "assets/extra-jalapeno.jpg",
    available: true,
    prepTime: "2 min",
    sortOrder: 24
  },
  {
    name: "Extra Sauce",
    category: "Sides",
    price: 500,
    description: "Choice of house sauce, garlic sauce, BBQ, ketchup, or mayonnaise.",
    imageUrl: "",
    available: true,
    prepTime: "1 min",
    sortOrder: 25
  },
  // Drinks (exact 5 items)
  {
    name: "Sodas",
    category: "Drinks",
    price: 1000,
    optionsLabel: "Choose Your Soda",
    variants: [
      { label: "Cola", price: 1000 },
      { label: "Cola Zero", price: 1000 },
      { label: "Fanta", price: 1000 },
      { label: "Sprite", price: 1000 },
      { label: "Sprite Mint & Lemon", price: 1000 }
    ],
    description: "Chilled soda cans served ice-cold. Choose from Cola, Cola Zero, Fanta, Sprite, or Sprite Mint & Lemon.",
    imageUrl: "assets/drink-sodas.jpg",
    available: true,
    prepTime: "1 min",
    sortOrder: 26
  },
  {
    name: "Ayran",
    category: "Drinks",
    price: 500,
    description: "Cold traditional yogurt drink, lightly salted and creamy.",
    imageUrl: "assets/drink-ayran.jpg",
    available: true,
    prepTime: "1 min",
    sortOrder: 27
  },
  {
    name: "Water",
    category: "Drinks",
    price: 500,
    description: "Pure chilled bottled mineral water.",
    imageUrl: "assets/drink-water.jpg",
    available: true,
    prepTime: "1 min",
    sortOrder: 28
  },
  {
    name: "Tea",
    category: "Drinks",
    price: 500,
    description: "Hot freshly brewed black tea.",
    imageUrl: "assets/drink-tea.jpg",
    available: true,
    prepTime: "2 min",
    sortOrder: 29
  },
  {
    name: "Coffee",
    category: "Drinks",
    price: 2500,
    description: "Rich freshly brewed hot coffee.",
    imageUrl: "assets/drink-coffee.jpg",
    available: true,
    prepTime: "3 min",
    sortOrder: 30
  },
  // Salads (only 1 item — 6,000, optional add-ons +2,000)
  {
    name: "Garden Salad",
    category: "Salads",
    price: 6000,
    optionsLabel: "Add-ons (+2,000)",
    variants: [
      { label: "Plain Salad", price: 6000 },
      { label: "Add Chicken (+2,000)", price: 8000 },
      { label: "Add Meat (+2,000)", price: 8000 },
      { label: "Add Tuna (+2,000)", price: 8000 }
    ],
    description: "Fresh mixed greens, cherry tomatoes, cucumbers, red onions, corn, black olives, and green peppers.",
    imageUrl: "assets/garden-salad.jpg",
    available: true,
    prepTime: "8 min",
    sortOrder: 25
  },
  // Lasagna (only 1 item — 8,000)
  {
    name: "Classic Lasagna",
    category: "Lasagna",
    price: 8000,
    description: "Layers of fresh pasta, slow-simmered seasoned beef sauce, creamy béchamel, and melted golden mozzarella.",
    imageUrl: "assets/classic-lasagna.jpg",
    available: true,
    prepTime: "18 min",
    sortOrder: 21
  }
];
