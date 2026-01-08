// src/components/IngredientList.tsx
import { Ingredient } from '../types';
import { Badge } from './Badge';
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

interface IngredientListProps {
  ingredients: Ingredient[];
}

export function IngredientList({ ingredients }: IngredientListProps) {
  const getIcon = (status: Ingredient['status']) => {
    switch (status) {
      case 'safe': return <CheckCircle className="text-emerald-500" size={18} />;
      case 'caution': return <AlertTriangle className="text-amber-500" size={18} />;
      case 'avoid': return <XCircle className="text-red-500" size={18} />;
    }
  };

  return (
    <div className="space-y-3">
      {ingredients.map((ingredient, idx) => (
        <div 
          key={idx}
          className="flex items-start gap-3 p-3 rounded-lg bg-gray-50"
        >
          <div className="mt-0.5">{getIcon(ingredient.status)}</div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900">{ingredient.name}</span>
              <Badge status={ingredient.status}>
                {ingredient.status}
              </Badge>
            </div>
            {ingredient.note && (
              <p className="text-sm text-gray-600 mt-1">{ingredient.note}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}