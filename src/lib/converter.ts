import { Unit, UnitCategory, ConversionResult, IngredientDensity, ConverterFunctions } from '@/types/converters';

// Define all available units
const units: Unit[] = [
  // Volume units
  {
    name: 'teaspoon',
    abbreviation: 'tsp',
    category: 'volume',
    toBase: (value) => value * 5, // to ml
    fromBase: (value) => value / 5,
  },
  {
    name: 'tablespoon',
    abbreviation: 'tbsp',
    category: 'volume',
    toBase: (value) => value * 15,
    fromBase: (value) => value / 15,
  },
  {
    name: 'milliliter',
    abbreviation: 'ml',
    category: 'volume',
    toBase: (value) => value,
    fromBase: (value) => value,
  },
  // Weight units
  {
    name: 'gram',
    abbreviation: 'g',
    category: 'weight',
    toBase: (value) => value,
    fromBase: (value) => value,
  },
  // Temperature units
  {
    name: 'celsius',
    abbreviation: '°C',
    category: 'temperature',
    toBase: (value) => value,
    fromBase: (value) => value,
  },
  {
    name: 'fahrenheit',
    abbreviation: '°F',
    category: 'temperature',
    toBase: (value) => (value - 32) * 5/9,
    fromBase: (value) => (value * 9/5) + 32,
  },
];

// Define ingredient densities
const ingredientDensities: IngredientDensity[] = [
  { name: 'flour', density: 0.53 },
  { name: 'sugar', density: 0.85 },
  { name: 'butter', density: 0.96 },
];

// Helper functions
const findUnit = (unitNameOrAbbr: string): Unit | undefined => {
  return units.find(
    (unit) =>
      unit.name.toLowerCase() === unitNameOrAbbr.toLowerCase() ||
      unit.abbreviation.toLowerCase() === unitNameOrAbbr.toLowerCase()
  );
};

const getDensity = (ingredient: string): number => {
  const found = ingredientDensities.find(
    (item) => item.name.toLowerCase() === ingredient.toLowerCase()
  );
  if (!found) {
    throw new Error(`Density not found for ingredient: ${ingredient}`);
  }
  return found.density;
};

const createResult = (value: number, unit: Unit): ConversionResult => {
  return {
    value: parseFloat(value.toFixed(2)),
    unit: unit.name,
    abbreviation: unit.abbreviation,
  };
};

// Main conversion function
const convert = (
  value: number,
  fromUnit: string,
  toUnit: string,
  ingredient?: string
): ConversionResult => {
  const from = findUnit(fromUnit);
  const to = findUnit(toUnit);

  if (!from || !to) {
    throw new Error('Invalid units provided');
  }

  // Handle temperature separately
  if (from.category === 'temperature' || to.category === 'temperature') {
    if (from.category !== 'temperature' || to.category !== 'temperature') {
      throw new Error('Cannot convert between temperature and other units');
    }
    const baseValue = from.toBase(value);
    const convertedValue = to.fromBase(baseValue);
    return createResult(convertedValue, to);
  }

  // Handle ingredient-specific conversions
  if (ingredient && (from.category !== to.category)) {
    const density = getDensity(ingredient);
    
    if (from.category === 'volume' && to.category === 'weight') {
      const ml = from.toBase(value);
      const grams = ml * density;
      const convertedValue = to.fromBase(grams);
      return createResult(convertedValue, to);
    } else if (from.category === 'weight' && to.category === 'volume') {
      const grams = from.toBase(value);
      const ml = grams / density;
      const convertedValue = to.fromBase(ml);
      return createResult(convertedValue, to);
    } else {
      throw new Error('Unsupported conversion with density');
    }
  }

  // Standard conversion (same category)
  if (from.category !== to.category) {
    throw new Error(`Cannot convert between ${from.category} and ${to.category}`);
  }

  const baseValue = from.toBase(value);
  const convertedValue = to.fromBase(baseValue);
  return createResult(convertedValue, to);
};

// Get units by category
const getUnitsByCategory = (category: UnitCategory): Unit[] => {
  return units.filter((unit) => unit.category === category);
};

// Export the converter functions
export const converter: ConverterFunctions = {
  convert,
  getUnitsByCategory,
};