export interface Pet {
  id: string;
  name: string;
  type: 'dog' | 'cat' | 'bird' | 'rabbit' | 'other';
  breed: string;
  age: number;
  weight: number;
  allergies: string[];
  createdAt: string;
}

export interface Ingredient {
  name: string;
  status: 'safe' | 'caution' | 'avoid';
  note?: string;
}

export interface Product {
  barcode: string;
  name: string;
  brand: string;
  category: string;
  ingredients: Ingredient[];
  petTypes: ('dog' | 'cat' | 'bird' | 'rabbit' | 'other')[];
  notes?: string;
}

export interface ScanResult {
  id: string;
  barcode: string;
  product: Product;
  scannedAt: string;
  petId: string;
}
