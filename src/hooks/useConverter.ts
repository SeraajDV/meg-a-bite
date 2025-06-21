'use client';

import { useState } from 'react';
import { converter } from "@/lib/converter"
import type { UnitCategory, ConversionResult } from '@/types/converters';

export function useConverter() {
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [error, setError] = useState<string>('');

  const convert = (
    value: number,
    fromUnit: string,
    toUnit: string,
    ingredient?: string
  ) => {
    try {
      const converted = converter.convert(value, fromUnit, toUnit, ingredient);
      setResult(converted);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Conversion failed');
      setResult(null);
    }
  };

  const getUnitsByCategory = (category: UnitCategory) => {
    return converter.getUnitsByCategory(category);
  };

  return {
    result,
    error,
    convert,
    getUnitsByCategory,
  };
}