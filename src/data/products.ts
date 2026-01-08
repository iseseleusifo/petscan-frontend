import { Product } from '../types';

export const productDatabase: Product[] = [
  {
    barcode: '123456789012',
    name: 'Premium Dog Treats',
    brand: 'PawPerfect',
    category: 'Treats',
    petTypes: ['dog'],
    ingredients: [
      { name: 'Chicken', status: 'safe', note: 'High-quality protein source' },
      { name: 'Brown Rice', status: 'safe' },
      { name: 'Sweet Potato', status: 'safe' },
      { name: 'Flaxseed', status: 'safe', note: 'Good for coat health' },
    ],
    notes: 'Suitable for all dog breeds and ages.'
  },
  {
    barcode: '234567890123',
    name: 'Cat Crunchies',
    brand: 'FelineFeast',
    category: 'Treats',
    petTypes: ['cat'],
    ingredients: [
      { name: 'Salmon', status: 'safe', note: 'Omega-3 rich' },
      { name: 'Tuna', status: 'caution', note: 'Limit intake due to mercury content' },
      { name: 'Wheat Gluten', status: 'caution', note: 'Some cats may be sensitive' },
      { name: 'Artificial Colors', status: 'avoid', note: 'Unnecessary additives' },
    ],
    notes: 'Not recommended for cats with grain sensitivities.'
  },
  {
    barcode: '345678901234',
    name: 'Multi-Pet Vitamins',
    brand: 'VitaPet',
    category: 'Supplements',
    petTypes: ['dog', 'cat'],
    ingredients: [
      { name: 'Vitamin A', status: 'safe' },
      { name: 'Vitamin D3', status: 'caution', note: 'Follow dosage carefully' },
      { name: 'Calcium', status: 'safe' },
      { name: 'Xylitol', status: 'avoid', note: 'TOXIC to dogs!' },
    ],
    notes: 'WARNING: Contains xylitol. Not safe for dogs despite label claims.'
  },
  {
    barcode: '456789012345',
    name: 'Organic Puppy Food',
    brand: 'NaturePup',
    category: 'Food',
    petTypes: ['dog'],
    ingredients: [
      { name: 'Organic Chicken', status: 'safe' },
      { name: 'Organic Carrots', status: 'safe' },
      { name: 'Organic Peas', status: 'safe' },
      { name: 'Organic Blueberries', status: 'safe', note: 'Antioxidant rich' },
      { name: 'Coconut Oil', status: 'safe' },
    ],
    notes: 'Excellent choice for puppies. All-natural ingredients.'
  },
  {
    barcode: '567890123456',
    name: 'Flea & Tick Shampoo',
    brand: 'CleanPaws',
    category: 'Grooming',
    petTypes: ['dog'],
    ingredients: [
      { name: 'Pyrethrin', status: 'caution', note: 'Effective but use sparingly' },
      { name: 'Aloe Vera', status: 'safe' },
      { name: 'Oatmeal', status: 'safe', note: 'Soothes skin' },
      { name: 'Tea Tree Oil', status: 'avoid', note: 'Can be toxic if ingested' },
    ],
    notes: 'Do NOT use on cats. Keep away from pet\'s eyes and mouth.'
  },
  {
    barcode: '678901234567',
    name: 'Dental Chew Sticks',
    brand: 'FreshBreath',
    category: 'Dental',
    petTypes: ['dog'],
    ingredients: [
      { name: 'Rice Flour', status: 'safe' },
      { name: 'Mint', status: 'safe', note: 'Freshens breath' },
      { name: 'Parsley', status: 'safe' },
      { name: 'Chlorophyll', status: 'safe' },
    ],
    notes: 'Great for dental hygiene. Give appropriate size for your dog.'
  },
  {
    barcode: '789012345678',
    name: 'Rabbit Hay Mix',
    brand: 'BunnyBites',
    category: 'Food',
    petTypes: ['rabbit'],
    ingredients: [
      { name: 'Timothy Hay', status: 'safe', note: 'Essential for digestion' },
      { name: 'Orchard Grass', status: 'safe' },
      { name: 'Dried Carrot', status: 'caution', note: 'High sugar - give in moderation' },
      { name: 'Dried Apple', status: 'caution', note: 'Treat only - limit quantity' },
    ],
    notes: 'Good base diet. Supplement with fresh vegetables.'
  },
  {
    barcode: '890123456789',
    name: 'Bird Seed Premium',
    brand: 'WingFood',
    category: 'Food',
    petTypes: ['bird'],
    ingredients: [
      { name: 'Sunflower Seeds', status: 'safe' },
      { name: 'Millet', status: 'safe' },
      { name: 'Safflower Seeds', status: 'safe' },
      { name: 'Peanuts', status: 'caution', note: 'Check for mold/aflatoxins' },
    ],
    notes: 'Suitable for parakeets, finches, and canaries.'
  },
  {
    barcode: '901234567890',
    name: 'Chocolate Dog Treats',
    brand: 'BadBrand',
    category: 'Treats',
    petTypes: ['dog'],
    ingredients: [
      { name: 'Carob', status: 'safe', note: 'Safe chocolate alternative' },
      { name: 'Cocoa', status: 'avoid', note: 'TOXIC - contains theobromine!' },
      { name: 'Sugar', status: 'caution', note: 'Limit sugar intake' },
    ],
    notes: 'DANGER: Despite being marketed for dogs, contains real cocoa. Avoid!'
  },
  {
    barcode: '012345678901',
    name: 'Calming Cat Treats',
    brand: 'ZenKitty',
    category: 'Supplements',
    petTypes: ['cat'],
    ingredients: [
      { name: 'Chamomile', status: 'safe', note: 'Natural calming agent' },
      { name: 'L-Theanine', status: 'safe' },
      { name: 'Valerian Root', status: 'safe' },
      { name: 'Chicken Liver', status: 'safe' },
    ],
    notes: 'Great for anxious cats. Use before vet visits or travel.'
  }
];

export const findProduct = (barcode: string): Product | undefined => {
  return productDatabase.find(p => p.barcode === barcode);
};
