import { useState, useEffect } from 'react';
import { Pet } from '../types';

const STORAGE_KEY = 'petscan_pets';

export function usePets() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setPets(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const savePets = (newPets: Pet[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newPets));
    setPets(newPets);
  };

  const addPet = (pet: Pet) => {
    savePets([...pets, pet]);
  };

  const updatePet = (id: string, updates: Partial<Pet>) => {
    const updated = pets.map(p => p.id === id ? { ...p, ...updates } : p);
    savePets(updated);
  };

  const deletePet = (id: string) => {
    savePets(pets.filter(p => p.id !== id));
  };

  const getPet = (id: string) => pets.find(p => p.id === id);

  const hasPets = pets.length > 0;
  const primaryPet = pets[0];

  return {
    pets,
    loading,
    hasPets,
    primaryPet,
    addPet,
    updatePet,
    deletePet,
    getPet
  };
}
