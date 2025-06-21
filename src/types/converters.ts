export type UnitCategory = 'volume' | 'weight' | 'temperature' | 'other';

export interface Unit {
  name: string;
  abbreviation: string;
  category: UnitCategory;
  toBase: (value: number) => number;
  fromBase: (value: number) => number;
}

export interface ConversionResult {
  value: number;
  unit: string;
  abbreviation: string;
}

export interface IngredientDensity {
  name: string;
  density: number; // g/ml
}

export interface ConverterFunctions {
  convert: (
    value: number,
    fromUnit: string,
    toUnit: string,
    ingredient?: string
  ) => ConversionResult;
  getUnitsByCategory: (category: UnitCategory) => Unit[];
}