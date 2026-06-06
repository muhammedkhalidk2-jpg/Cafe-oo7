export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "Burgers" | "Wraps & Rolls" | "Snacks & Add-ons" | "Deals";
  imageUrl: string;
  isPopular?: boolean;
}

export interface AddOnItem {
  id: string;
  name: string;
  price: number;
  category: "Dips" | "Extras" | "Beverages";
}

export const MENU_ITEMS: MenuItem[] = [
  // --- Burgers ---
  {
    id: "burger-bbq-tower",
    name: "B.B.Q Patty Tower",
    description: "Double charcoal-grilled patty stacked high with crispy golden onion rings, melting yellow cheddar, smoked turkey rashers, and our signature slow-simmered hickory BBQ sauce.",
    price: 5.40,
    category: "Burgers",
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600",
    isPopular: true
  },
  {
    id: "burger-pizza",
    name: "Pizza Burger",
    description: "The ultimate fusion! Juicy premium patty grilled and smothered in rich Italian marinara sauce, loaded with bubbling mozzarella cheese, sliced black olives, earthy mushrooms, and pepperoni.",
    price: 4.50,
    category: "Burgers",
    imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=600",
    isPopular: true
  },
  {
    id: "burger-jalapeno",
    name: "Jalapeno Burger",
    description: "For spice lovers: crispy seasoned patty layered with fiery sliced jalapenos, spicy pepper jack cheese, crispy lettuce, and our house-made ghost-pepper garlic emulsion.",
    price: 3.80,
    category: "Burgers",
    imageUrl: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "burger-grilled",
    name: "Grilled Burger",
    description: "Flame-grilled tenderized chicken breast fillet marinated in fresh herbs, topped with melted swiss cheese, fresh vine tomatoes, crisp lettuce, and dynamic light herb mayonnaise.",
    price: 3.60,
    category: "Burgers",
    imageUrl: "https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "burger-achari",
    name: "Mughlai Achari Burger",
    description: "Rich heritage flavors with premium meat patty infused with aromatic traditional pickle (achari) spices, drizzled with savory cool yogurt-mint sauce and sliced red onions.",
    price: 3.90,
    category: "Burgers",
    imageUrl: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "burger-stuffed-fillet",
    name: "Stuffed / Fillet Burger",
    description: "Deep-fried golden chicken fillet stuffed with premium liquid cheddar cheese that oozes with every bite, nestled inside a fresh toasted artisanal brioche bun.",
    price: 4.85,
    category: "Burgers",
    imageUrl: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "burger-cafe-special",
    name: "Cafe Special (Provence Signature)",
    description: "The crown jewel: triple-patty monster stacked with melted double cheddar, glazed fried egg, sliced turkey, pickled cucumber, and our top-secret Provence luxury herb sauce.",
    price: 5.90,
    category: "Burgers",
    imageUrl: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=600",
    isPopular: true
  },

  // --- Wraps & Rolls ---
  {
    id: "wrap-shawarma",
    name: "Classic Chicken Shawarma",
    description: "Authentic Lebanese-style spit-roasted chicken sliced, wrapped in soft pita bread with pickled cucumbers, french fries, and rich creamy garlic toum sauce.",
    price: 1.60,
    category: "Wraps & Rolls",
    imageUrl: "/src/assets/images/classic_shawarma_1780643615201.png"
  },
  {
    id: "wrap-cheese-shawarma",
    name: "Cheese Shawarma",
    description: "Our classic slow-roasted chicken shawarma elevated with a generous inner core of molten mozzarella and cheddar cheese blend, toasted to crispy perfection.",
    price: 2.10,
    category: "Wraps & Rolls",
    imageUrl: "https://images.unsplash.com/photo-1562059390-a761a084768e?auto=format&fit=crop&q=80&w=600",
    isPopular: true
  },
  {
    id: "roll-cheese-paratha",
    name: "Cheese Paratha Roll",
    description: "Flaky, multilayered premium butter paratha filled with tender tikka chicken chunks, sliced sweet capsicums, spicy mint chutney, and molten cheddar cheese.",
    price: 2.50,
    category: "Wraps & Rolls",
    imageUrl: "/src/assets/images/paratha_rolls_1780643643783.png"
  },
  {
    id: "roll-kebab-paratha",
    name: "Kebab Paratha Roll",
    description: "Two pan-seared smoky seekh kebabs loaded inside a crispy paratha with thinly sliced raw onions, sprinkled with chaat masala and tangy tamarind chutney.",
    price: 2.40,
    category: "Wraps & Rolls",
    imageUrl: "/src/assets/images/paratha_rolls_1780643643783.png"
  },
  {
    id: "roll-special-paratha",
    name: "Provence Special Paratha Roll",
    description: "The ultimate classic roll: loaded with double kebab, juicy chicken chunks, fries, sliced pickles, boiled egg pieces, double cheese, and garlic mayo spread.",
    price: 3.20,
    category: "Wraps & Rolls",
    imageUrl: "/src/assets/images/paratha_rolls_1780643643783.png",
    isPopular: true
  },
  {
    id: "roll-zinger",
    name: "Zinger Roll",
    description: "Full-sized golden crispy zinger chicken breast strips wrapped alongside iceberg lettuce, diced tomatoes, and rich honey-mustard mayo in a warm toasted tortilla wrap.",
    price: 2.60,
    category: "Wraps & Rolls",
    imageUrl: "https://images.unsplash.com/photo-1562059390-a761a084768e?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "roll-behari",
    name: "Behari Roll",
    description: "Tender beef or chicken boti marinated in rich mustard oil, raw papaya, and spicy traditional Behari spices, char-grilled to absolute melt-in-mouth texture in a roll.",
    price: 2.80,
    category: "Wraps & Rolls",
    imageUrl: "/src/assets/images/paratha_rolls_1780643643783.png"
  },
  {
    id: "wrap-platter",
    name: "Gourmet Shawarma Platter",
    description: "Deconstructed shawarma served with a double portion of roasted chicken meat, two fresh hot pita breads, pickled garden vegetables, skin-on french fries, and side sauces.",
    price: 4.20,
    category: "Wraps & Rolls",
    imageUrl: "https://images.unsplash.com/photo-1562059390-a761a084768e?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "wrap-tortilla",
    name: "Crispy Tortilla Wrap",
    description: "Soft large flour tortilla grilled with crispy-fried chicken strips, diced bell peppers, red onions, liquid cheddar drizzle, and smoky southwest chipotle cream.",
    price: 3.40,
    category: "Wraps & Rolls",
    imageUrl: "/src/assets/images/classic_shawarma_1780643615201.png"
  },

  // --- Snacks & Add-ons ---
  {
    id: "snack-fries-large",
    name: "Large Seasoned Fries",
    description: "High-grade crinkle-cut or straight golden fries, generously dusted with our secret dry peri-peri herbs and sea salt spice mix.",
    price: 2.20,
    category: "Snacks & Add-ons",
    imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "snack-fries-family",
    name: "Family Sharing Fries",
    description: "Massive double-portion of our classic crispy golden fries, perfect for sharing. Comes with tomato ketchup and garlic-mayo dips.",
    price: 3.50,
    category: "Snacks & Add-ons",
    imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "snack-fries-garlic",
    name: "Garlic Parmesan Fries",
    description: "Hot, crispy fries tossed in aromatic roasted garlic butter, fresh parsley flakes, and grated premium parmesan cheese powder.",
    price: 2.90,
    category: "Snacks & Add-ons",
    imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "snack-fries-loaded",
    name: "Provence Special Loaded Pizza Fries",
    description: "A complete meal! Crinkle fries loaded with flame-grilled chicken chunks, sweet kernel corn, chopped bell peppers, pizza sauce, black olives, sliced jalapenos, and a baked bubbly layer of mozzarella cheese.",
    price: 4.80,
    category: "Snacks & Add-ons",
    imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600",
    isPopular: true
  },
  {
    id: "snack-wings-garlic",
    name: "Wings (Garlic Mayo Glaze)",
    description: "6 pieces of jumbo breaded chicken wings deep-fried, then glazed in a warm, glossy roasted garlic mayo base with a sprinkle of sesame seeds.",
    price: 3.40,
    category: "Snacks & Add-ons",
    imageUrl: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "snack-wings-grilled",
    name: "Wings (Smoky Grilled)",
    description: "6 pieces of non-breaded juicy chicken wings flame-grilled on skewers, glazed with our savory peri-peri or sweet glazed barbecue glaze.",
    price: 3.80,
    category: "Snacks & Add-ons",
    imageUrl: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "snack-nuggets",
    name: "Crispy Golden Nuggets",
    description: "6 bite-sized pieces of high-quality premium breast chicken minced, breaded in extreme crispy crumbs, served with honey mustard dip.",
    price: 2.50,
    category: "Snacks & Add-ons",
    imageUrl: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "snack-hotshots",
    name: "Fiery Chicken Hot Shots",
    description: "8 pieces of small popcorn-style chicken, marinated in absolute hot cayenne pepper spices, fried super crunchy and light.",
    price: 2.80,
    category: "Snacks & Add-ons",
    imageUrl: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "snack-club-sandwich",
    name: "Classic Triple-Decker Club",
    description: "Toasted white bread sandwich containing grilled chicken strips, seasoned fluffy fried egg, sliced cheese, crisp lettuce, vine tomatoes, and house spread, served with side fries.",
    price: 3.90,
    category: "Snacks & Add-ons",
    imageUrl: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=600",
    isPopular: true
  },
  {
    id: "snack-pizza-paratha",
    name: "Desi Pizza Paratha",
    description: "Buttery handmade stuffed paratha baked on iron griddle, stuffed like a deep-dish pizza with seasoned chicken, thick liquid pizza herbs sauce, black olives, capsicum, and stringy mozzarella.",
    price: 4.50,
    category: "Snacks & Add-ons",
    imageUrl: "/src/assets/images/pizza_paratha_1780643673671.png"
  },
  {
    id: "snack-pizza-sandwich",
    name: "Golden Baked Pizza Sandwich",
    description: "Gourmet bread sandwich packed internally with spiced chicken bits, marinara, sweetcorn, jalapenos, and mozzarella, pressed and baked to crispy toastiness.",
    price: 3.80,
    category: "Snacks & Add-ons",
    imageUrl: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "snack-kebab-bites",
    name: "Chargrilled Kebab Bites",
    description: "8 pieces of moist minced chicken seekh kebab cut into golden coin-sized bites, grilled and tossed with hot green chilies, onions, and signature mint cream yogurt sauce.",
    price: 3.20,
    category: "Snacks & Add-ons",
    imageUrl: "/src/assets/images/kebab_bites_1780643696721.png"
  },

  // --- Cosmic Deals ---
  {
    id: "deal-1",
    name: "Solo Deal 1",
    description: "1 x Golden Zinger Burger + 1 x Regular Crispy Fries + 1 x Chilled Soft Drink (250ml). The absolute classic solo meal.",
    price: 3.99,
    category: "Deals",
    imageUrl: "https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&q=80&w=600",
    isPopular: true
  },
  {
    id: "deal-family-12",
    name: "Family Deal 12",
    description: "3 x Crispy Zinger Burgers + 1 x Large Family seasoned Fries basket + 1 x Ice Cold Soft Drink bottle (1.5 Litre). Unbeatable group value!",
    price: 10.99,
    category: "Deals",
    imageUrl: "https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&q=80&w=600",
    isPopular: true
  },
  {
    id: "deal-agent-007",
    name: "Provence Feast Combo Deal",
    description: "2 x Signature Pizza Burgers + 1 x Provence Special Loaded Pizza Fries + 2 x Chilled Soft Drinks (250ml). Perfect for sharing!",
    price: 11.50,
    category: "Deals",
    imageUrl: "https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&q=80&w=600"
  }
];

export const ADD_ONS: AddOnItem[] = [
  // --- Dips ---
  { id: "addon-dip-garlic", name: "Extra Garlic Mayo Dip", price: 0.40, category: "Dips" },
  { id: "addon-dip-chipotle", name: "Extra Southwest Chipotle Sauce", price: 0.40, category: "Dips" },
  { id: "addon-dip-cheese", name: "Extra Liquid Cheese Sauce Cup", price: 0.60, category: "Dips" },
  
  // --- Extras ---
  { id: "addon-extra-cheese", name: "Extra Premium Cheese Slice", price: 0.50, category: "Extras" },
  { id: "addon-extra-patty", name: "Extra Grilled Chicken/Beef Patty", price: 1.50, category: "Extras" },
  { id: "addon-extra-bun", name: "Extra Toasted Brioche Bun", price: 0.40, category: "Extras" },

  // --- Beverages ---
  { id: "addon-bev-250", name: "Soft Drink (250ml)", price: 0.80, category: "Beverages" },
  { id: "addon-bev-can", name: "Premium Soft Drink Can (330ml)", price: 1.30, category: "Beverages" },
  { id: "addon-bev-15", name: "Soft Drink Bottle (1.5 Litre)", price: 2.30, category: "Beverages" },
  { id: "addon-bev-water", name: "Chilled Mineral Water (Medium)", price: 0.70, category: "Beverages" }
];
