interface Measurement {
  imperial: string;
  metric: string;
}

interface IngredientSubstitution {
  original: string;
  substitutes: string[];
  notes?: string;
}

interface Temperature {
  description: string;
  fahrenheit: number;
  celsius: number;
}

interface CookingTime {
  food: string;
  method: string;
  time: string;
}

interface KitchenCheatSheet {
  measurements: {
    volume: Measurement[];
    weight: Measurement[];
    panSizes: {
      diameter: string;
      volume: string;
    }[];
  };
  substitutions: IngredientSubstitution[];
  temperatures: {
    oven: Temperature[];
    meat: Temperature[];
  };
  cookingTimes: CookingTime[];
  equivalents: {
    [key: string]: string;
  };
  tips: string[];
}

export const kitchenCheatSheet: KitchenCheatSheet = {
  measurements: {
    volume: [
      { imperial: "1 teaspoon", metric: "5 ml" },
      { imperial: "1 tablespoon", metric: "15 ml" },
      { imperial: "1 fluid ounce", metric: "30 ml" },
      { imperial: "1 cup", metric: "240 ml" },
      { imperial: "1 pint", metric: "470 ml" },
      { imperial: "1 quart", metric: "950 ml" },
      { imperial: "1 gallon", metric: "3.8 liters" },
    ],
    weight: [
      { imperial: "1 ounce", metric: "28 grams" },
      { imperial: "1 pound", metric: "454 grams" },
    ],
    panSizes: [
      { diameter: "6 inches", volume: "4 cups" },
      { diameter: "8 inches", volume: "6 cups" },
      { diameter: "9 inches", volume: "8 cups" },
      { diameter: "10 inches", volume: "11 cups" },
    ],
  },
  substitutions: [
    {
      original: "Buttermilk",
      substitutes: ["1 cup milk + 1 tbsp lemon juice or vinegar (let stand 5 minutes)"],
    },
    {
      original: "All-purpose flour",
      substitutes: ["1 cup = 1 cup cake flour + 2 tbsp", "1 cup = 1 cup bread flour - 2 tbsp"],
    },
    {
      original: "Egg",
      substitutes: ["1/4 cup applesauce", "1 tbsp ground flaxseed + 3 tbsp water"],
      notes: "For binding only, not for leavening",
    },
  ],
  temperatures: {
    oven: [
      { description: "Very slow", fahrenheit: 250, celsius: 120 },
      { description: "Slow", fahrenheit: 300, celsius: 150 },
      { description: "Moderately slow", fahrenheit: 325, celsius: 160 },
      { description: "Moderate", fahrenheit: 350, celsius: 180 },
      { description: "Moderately hot", fahrenheit: 375, celsius: 190 },
      { description: "Hot", fahrenheit: 400, celsius: 200 },
      { description: "Very hot", fahrenheit: 450, celsius: 230 },
    ],
    meat: [
      { description: "Beef (rare)", fahrenheit: 120, celsius: 49 },
      { description: "Beef (medium rare)", fahrenheit: 130, celsius: 54 },
      { description: "Beef (medium)", fahrenheit: 140, celsius: 60 },
      { description: "Beef (well done)", fahrenheit: 160, celsius: 71 },
      { description: "Chicken (whole)", fahrenheit: 165, celsius: 74 },
    ],
  },
  cookingTimes: [
    { food: "Pasta", method: "Boiling", time: "8-12 minutes" },
    { food: "Brown rice", method: "Simmering", time: "45 minutes" },
    { food: "White rice", method: "Simmering", time: "15-20 minutes" },
    { food: "Hard-boiled eggs", method: "Boiling", time: "9-12 minutes" },
    { food: "Steak (1 inch thick)", method: "Grilling", time: "4-5 minutes per side (medium rare)" },
  ],
  equivalents: {
    "1 stick butter": "1/2 cup or 8 tablespoons",
    "1 lemon": "2-3 tablespoons juice",
    "1 medium onion": "1 cup chopped",
    "1 clove garlic": "1 teaspoon minced",
    "1 pound cheese": "4 cups grated",
  },
  tips: [
    "Taste as you cook and adjust seasoning gradually",
    "Let meat rest for 5-10 minutes after cooking for juicier results",
    "Use the 'claw' method for safer chopping",
    "Clean as you go to avoid a messy kitchen",
    "Use kitchen shears for easy herb cutting",
    "Invest in a good knife and keep it sharp",
  ],
};