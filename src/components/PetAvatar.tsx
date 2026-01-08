// src/components/PetAvatar.tsx
import { Pet } from '../types';
import { Dog, Cat, Bird, Rabbit, PawPrint } from 'lucide-react';

interface PetAvatarProps {
  pet: Pet;
  size?: 'sm' | 'md' | 'lg';
}

export function PetAvatar({ pet, size = 'md' }: PetAvatarProps) {
  const sizes = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24'
  };

  const iconSizes = {
    sm: 20,
    md: 32,
    lg: 48
  };

  const getIcon = () => {
    const iconSize = iconSizes[size];
    switch (pet.type) {
      case 'dog': return <Dog size={iconSize} />;
      case 'cat': return <Cat size={iconSize} />;
      case 'bird': return <Bird size={iconSize} />;
      case 'rabbit': return <Rabbit size={iconSize} />;
      default: return <PawPrint size={iconSize} />;
    }
  };

  return (
    <div className={`${sizes[size]} rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center`}>
      {getIcon()}
    </div>
  );
}