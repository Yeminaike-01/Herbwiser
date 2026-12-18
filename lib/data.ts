export type Level = "avoid" | "ask" | "ok";
export type Flag = "pregnant" | "diabetes" | "hypertension" | "kidney" | "bloodThinner" | "onMedication";

export interface Item {
  id: string;
  name: string;
  kind: "Fruit" | "Herb";
  emoji: string;
  /** One-line, appetising description */
  tagline: string;
  /** Tailwind gradient classes for the card art */
  gradient: string;
  typical: string;
  max: string;
  how: string;
  /** What people traditionally use it for. Not a medical claim. */
  uses: string[];
  recipe: { name: string; steps: string };
  /** Used by the daily basket tracker */
  serving: { unit: string; max: number };
  rules: Partial<Record<Flag, { level: Level; note: string }>>;
}

export const FLAG_LABELS: Record<Flag, string> = {
  pregnant: "Pregnant",
  diabetes: "Diabetes",
  hypertension: "High blood pressure",
  kidney: "Kidney disease",
  bloodThinner: "Blood thinners",
  onMedication: "Other regular medication",
};

export const FLAG_ICONS: Record<Flag, string> = {
  pregnant: "🤰",
  diabetes: "🩸",
  hypertension: "❤️",
  kidney: "🫘",
  bloodThinner: "💊",
  onMedication: "🧴",
};

// Sample entries for the interface. Verify every figure against WHO, NIH NCCIH or a pharmacist before launch.
export const ITEMS: Item[] = [
  {
    id: "ginger", name: "Ginger", kind: "Herb", emoji: "🫚",
    tagline: "Warm, zesty root that wakes up any cup of tea",
    gradient: "from-amber-200 via-orange-200 to-yellow-100",
    typical: "1 to 2 g fresh root a day (about a thumb-tip slice)", max: "4 g a day",
    how: "Steep in hot water as tea, or add to food.",
    uses: ["Settling the stomach", "Warming teas", "Stews and pepper soup"],
    recipe: { name: "Ginger-lime morning tea", steps: "Slice a thumb-tip of ginger, steep in hot water for 8 minutes, add a squeeze of lime and a little honey." },
    serving: { unit: "1 g slice", max: 4 },
    rules: {
      pregnant: { level: "ask", note: "Keep to about 1 g a day and tell your midwife or doctor." },
      diabetes: { level: "ask", note: "Can lower blood sugar further when combined with diabetes medicine." },
      bloodThinner: { level: "ask", note: "May increase bleeding risk with blood thinners." },
    },
  },
  {
    id: "moringa", name: "Moringa leaf", kind: "Herb", emoji: "🌿",
    tagline: "Earthy green powerhouse for soups and smoothies",
    gradient: "from-lime-200 via-green-200 to-emerald-100",
    typical: "1 teaspoon of leaf powder a day", max: "2 teaspoons a day",
    how: "Stir into soup, pap or a smoothie.",
    uses: ["Adding greens to meals", "Soups and pap", "Smoothies"],
    recipe: { name: "Green pap boost", steps: "Stir 1 teaspoon of moringa powder into warm pap or oat porridge once it has cooled a little." },
    serving: { unit: "1 tsp powder", max: 2 },
    rules: {
      pregnant: { level: "avoid", note: "Roots, bark and flowers are unsafe in pregnancy. Ask your doctor before using the leaf." },
      diabetes: { level: "ask", note: "May lower blood sugar. Check with your doctor if you take medicine." },
      hypertension: { level: "ask", note: "May lower blood pressure on top of your tablets." },
    },
  },
  {
    id: "lime", name: "Lime", kind: "Fruit", emoji: "🍋‍🟩",
    tagline: "Bright, tangy and made for cool water",
    gradient: "from-lime-200 via-lime-100 to-yellow-100",
    typical: "Juice of 1 to 2 limes a day, diluted", max: "3 limes a day",
    how: "Dilute in water. Rinse your mouth afterwards to protect teeth.",
    uses: ["Flavouring water", "Dressings and marinades", "Vitamin C"],
    recipe: { name: "Sparkling lime cooler", steps: "Juice 1 lime into a tall glass of cold water with mint leaves and ice." },
    serving: { unit: "1 lime", max: 3 },
    rules: { kidney: { level: "ask", note: "Ask your kidney doctor about citrus and your daily fluid limit." } },
  },
  {
    id: "mint", name: "Mint", kind: "Herb", emoji: "🌱",
    tagline: "Cool, fresh leaves for calm after-dinner tea",
    gradient: "from-emerald-200 via-teal-100 to-cyan-100",
    typical: "1 to 3 cups of tea a day", max: "4 cups a day",
    how: "Steep fresh leaves for 5 minutes.",
    uses: ["After-meal tea", "Fresh breath", "Cool drinks"],
    recipe: { name: "Fresh mint tea", steps: "Bruise a handful of leaves, pour over hot water and steep for 5 minutes." },
    serving: { unit: "1 cup tea", max: 4 },
    rules: { pregnant: { level: "ask", note: "Small food amounts are fine. Ask before drinking mint tea every day." } },
  },
  {
    id: "aloe", name: "Aloe vera (inner gel)", kind: "Herb", emoji: "🪴",
    tagline: "Cooling clear gel, used little and with care",
    gradient: "from-teal-100 via-emerald-100 to-lime-100",
    typical: "1 to 2 tablespoons of clear inner gel", max: "Short term only, no more than a few weeks",
    how: "Use only the clear gel. Rinse off the yellow latex fully.",
    uses: ["Cooling drinks", "Skin care (on the skin)"],
    recipe: { name: "Aloe-cucumber sip", steps: "Blend 1 tablespoon of rinsed clear gel with cucumber, lime and cold water. Strain and serve." },
    serving: { unit: "1 tbsp gel", max: 2 },
    rules: {
      pregnant: { level: "avoid", note: "Aloe taken by mouth is not recommended in pregnancy." },
      diabetes: { level: "ask", note: "May lower blood sugar. Monitor closely." },
      kidney: { level: "avoid", note: "Avoid taking aloe by mouth with kidney disease." },
    },
  },
  {
    id: "bitterleaf", name: "Bitter leaf", kind: "Herb", emoji: "🥬",
    tagline: "The bold green heart of a good pot of soup",
    gradient: "from-green-300 via-green-200 to-lime-100",
    typical: "1 cup of tea or a small handful in soup", max: "2 cups of tea a day",
    how: "Wash well. Squeeze out some of the bitterness before cooking.",
    uses: ["Ofe onugbu (bitter leaf soup)", "Traditional tea"],
    recipe: { name: "Bitter leaf soup base", steps: "Wash and squeeze a handful of leaves until the water runs clear, then add to your soup in the last 5 minutes." },
    serving: { unit: "1 cup tea", max: 2 },
    rules: {
      pregnant: { level: "ask", note: "Ask your doctor before using it as a daily tea." },
      diabetes: { level: "ask", note: "Can lower blood sugar. Do not replace your medicine with it." },
    },
  },
  {
    id: "pawpaw", name: "Pawpaw (papaya)", kind: "Fruit", emoji: "🧡",
    tagline: "Sunset-orange, buttery soft and honey sweet",
    gradient: "from-orange-300 via-amber-200 to-rose-100",
    typical: "1 cup (about 150 g) of ripe fruit", max: "2 cups a day",
    how: "Eat ripe fruit only.",
    uses: ["Breakfast fruit", "Smoothies", "Fruit salad"],
    recipe: { name: "Pawpaw lime bowl", steps: "Cube 1 cup of ripe pawpaw, squeeze over lime and top with a few toasted groundnuts." },
    serving: { unit: "1 cup", max: 2 },
    rules: {
      pregnant: { level: "avoid", note: "Avoid unripe or semi-ripe pawpaw. Ripe fruit in small portions is usually fine." },
      diabetes: { level: "ask", note: "Stick to one small portion and pair it with protein." },
      bloodThinner: { level: "ask", note: "Large amounts may affect clotting. Ask your doctor." },
    },
  },
  {
    id: "garlic", name: "Garlic", kind: "Herb", emoji: "🧄",
    tagline: "Fragrant, punchy and the start of every great stew",
    gradient: "from-stone-100 via-amber-50 to-violet-100",
    typical: "1 to 2 cloves a day", max: "4 cloves a day",
    how: "Crush and let it rest for 10 minutes before cooking.",
    uses: ["Stews and sauces", "Marinades", "Flavour base"],
    recipe: { name: "Garlic pepper sauce", steps: "Blend 2 crushed cloves with tomatoes and pepper, then fry gently in a little oil until sweet." },
    serving: { unit: "1 clove", max: 4 },
    rules: {
      bloodThinner: { level: "ask", note: "Can increase bleeding risk. Ask before eating it raw or as a supplement." },
      pregnant: { level: "ask", note: "Food amounts are fine. Avoid garlic supplements unless your doctor agrees." },
    },
  },
  {
    id: "grapefruit", name: "Grapefruit", kind: "Fruit", emoji: "🍊",
    tagline: "Ruby-pink, juicy and pleasantly bitter-sweet",
    gradient: "from-rose-200 via-orange-200 to-amber-100",
    typical: "Half a fruit a day", max: "1 fruit a day",
    how: "Eat the fruit, or drink the juice unsweetened.",
    uses: ["Breakfast", "Juice", "Salads"],
    recipe: { name: "Grilled grapefruit", steps: "Halve, sprinkle a pinch of cinnamon and grill for 3 minutes until caramelised." },
    serving: { unit: "half fruit", max: 2 },
    rules: {
      onMedication: { level: "ask", note: "Grapefruit changes how the body handles many drugs. Check with your pharmacist." },
      bloodThinner: { level: "ask", note: "Can interact with blood thinners and some heart medicines." },
      hypertension: { level: "ask", note: "Interacts with some blood pressure tablets." },
    },
  },
  {
    id: "banana", name: "Banana", kind: "Fruit", emoji: "🍌",
    tagline: "Creamy, sweet and ready whenever you are",
    gradient: "from-yellow-200 via-amber-100 to-lime-100",
    typical: "1 medium banana a day", max: "2 medium bananas a day",
    how: "Choose firm, just-ripe bananas.",
    uses: ["Quick snack", "Smoothies", "Pre-workout fuel"],
    recipe: { name: "Banana groundnut smoothie", steps: "Blend 1 banana, 1 tablespoon of groundnut paste, milk and ice." },
    serving: { unit: "1 banana", max: 2 },
    rules: {
      kidney: { level: "avoid", note: "High in potassium. Ask your kidney doctor before eating it." },
      diabetes: { level: "ask", note: "Keep to a small banana and eat it with protein." },
    },
  },
  {
    id: "zobo", name: "Zobo (hibiscus)", kind: "Herb", emoji: "🌺",
    tagline: "Deep ruby, tart and fruity: the party drink",
    gradient: "from-rose-300 via-pink-200 to-fuchsia-100",
    typical: "1 cup of unsweetened zobo a day", max: "3 cups a day",
    how: "Boil dried petals with ginger and pineapple peel. Go easy on the sugar.",
    uses: ["Chilled zobo drink", "Herbal tea"],
    recipe: { name: "Low-sugar zobo", steps: "Boil dried hibiscus with ginger, cloves and pineapple peel for 15 minutes. Strain, chill and sweeten lightly with pineapple juice." },
    serving: { unit: "1 cup", max: 3 },
    rules: {
      pregnant: { level: "avoid", note: "Hibiscus is generally not advised in pregnancy." },
      hypertension: { level: "ask", note: "May lower blood pressure on top of your tablets." },
      diabetes: { level: "ask", note: "Street zobo is often very sweet. Make it at home without added sugar." },
      onMedication: { level: "ask", note: "May interact with some medicines. Check with your pharmacist." },
    },
  },
  {
    id: "turmeric", name: "Turmeric", kind: "Herb", emoji: "🟠",
    tagline: "Golden, earthy warmth for rice, stews and milk",
    gradient: "from-amber-300 via-yellow-200 to-orange-100",
    typical: "1 to 3 g of powder in food a day (about half a teaspoon)", max: "Food amounts. Ask before taking supplements.",
    how: "Cook it in a little oil with black pepper for the best flavour.",
    uses: ["Jollof and stews", "Golden milk", "Curries"],
    recipe: { name: "Golden milk", steps: "Warm a cup of milk with half a teaspoon of turmeric, a pinch of black pepper, ginger and a little honey." },
    serving: { unit: "half tsp", max: 3 },
    rules: {
      bloodThinner: { level: "ask", note: "Turmeric supplements may increase bleeding risk." },
      pregnant: { level: "ask", note: "Cooking amounts are fine. Avoid supplements unless your doctor agrees." },
      diabetes: { level: "ask", note: "Supplements may lower blood sugar further with your medicine." },
      kidney: { level: "ask", note: "High in oxalate. Ask if you have kidney stones." },
    },
  },
  {
    id: "pineapple", name: "Pineapple", kind: "Fruit", emoji: "🍍",
    tagline: "Golden, juicy and tropical in every bite",
    gradient: "from-yellow-300 via-amber-200 to-lime-100",
    typical: "1 cup (about 165 g) of fresh fruit", max: "2 cups a day",
    how: "Eat fresh. Save the peel for zobo.",
    uses: ["Fruit salad", "Juice", "Zobo flavour"],
    recipe: { name: "Pineapple mint salsa", steps: "Dice pineapple, mix with chopped mint, a little pepper and lime. Great with grilled fish." },
    serving: { unit: "1 cup", max: 2 },
    rules: {
      diabetes: { level: "ask", note: "Naturally sweet. Keep to one small portion with a meal." },
      bloodThinner: { level: "ask", note: "Bromelain supplements may affect clotting. Fresh fruit portions are usually fine." },
    },
  },
  {
    id: "watermelon", name: "Watermelon", kind: "Fruit", emoji: "🍉",
    tagline: "Crisp, ice-cold and the taste of a hot afternoon",
    gradient: "from-rose-300 via-red-200 to-green-100",
    typical: "2 cups (about 300 g) of fruit", max: "3 cups a day",
    how: "Serve chilled. A pinch of salt makes it sweeter.",
    uses: ["Hydration", "Snacks", "Juice"],
    recipe: { name: "Watermelon mint cooler", steps: "Blend 2 cups of watermelon with mint and lime, then pour over ice." },
    serving: { unit: "1 cup", max: 3 },
    rules: {
      kidney: { level: "ask", note: "Contains potassium and a lot of water. Check against your fluid and potassium limits." },
      diabetes: { level: "ask", note: "Raises blood sugar quickly. Keep portions small and eat with protein." },
    },
  },
];
