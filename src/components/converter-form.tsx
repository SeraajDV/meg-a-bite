'use client';

import { useState } from 'react';
import { useConverter } from '@/hooks/useConverter';
import type { UnitCategory } from '@/types/converters';

export default function ConverterForm() {
  const [value, setValue] = useState<number>(1);
  const [fromUnit, setFromUnit] = useState<string>('tsp');
  const [toUnit, setToUnit] = useState<string>('tbsp');
  const [category, setCategory] = useState<UnitCategory>('volume');
  const [ingredient, setIngredient] = useState<string>('');
  
  const { result, error, convert, getUnitsByCategory } = useConverter();
  const units = getUnitsByCategory(category);

  const handleConvert = () => {
    convert(value, fromUnit, toUnit, ingredient);
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-background rounded-md shadow-xs">
      <div className="mb-4">
        <label className="block mb-2">
          Category:
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as UnitCategory)}
            className="w-full p-2 border rounded-md"
          >
            <option value="volume">Volume</option>
            <option value="weight">Weight</option>
            <option value="temperature">Temperature</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block mb-2">
            Value:
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(parseFloat(e.target.value))}
              className="w-full p-2 border rounded-md"
            />
          </label>
        </div>
        
        <div>
          <label className="block mb-2">
            From:
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full p-2 border rounded-md"
            >
              {units.map((unit) => (
                <option className='bg-background' key={unit.abbreviation} value={unit.abbreviation}>
                  {unit.abbreviation}
                </option>
              ))}
            </select>
          </label>
        </div>
        
        <div>
          <label className="block mb-2">
            To:
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="w-full p-2 border rounded-md"
            >
              {units.map((unit) => (
                <option key={unit.abbreviation} value={unit.abbreviation}>
                  {unit.abbreviation}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {(category === 'volume' || category === 'weight') && (
        <div className="mb-4">
          <label className="block mb-2">
            Ingredient (for volume/weight conversion):
            <input
              type="text"
              value={ingredient}
              onChange={(e) => setIngredient(e.target.value)}
              className="w-full p-2 border rounded-md"
              placeholder="e.g., flour, sugar"
            />
          </label>
        </div>
      )}

      <button
        onClick={handleConvert}
        className="w-full bg-primary text-primary-foreground p-2 rounded-md hover:bg-primary/90"
      >
        Convert
      </button>

      {error && <div className="mt-4 text-destructive">{error}</div>}

      {result && (
        <div className="mt-4 p-4 bg-muted rounded-md">
          <h3 className="font-semibold">Result:</h3>
          <p>
            {value} {fromUnit} = {result.value} {result.abbreviation}
          </p>
        </div>
      )}
    </div>
  );
}