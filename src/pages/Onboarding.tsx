// src/pages/Onboarding.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePets } from '../hooks/usePets';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Card, CardContent } from '../components/Card';
import { generateId } from '../lib/utils';
import { PawPrint, ArrowRight } from 'lucide-react';
import { Pet } from '../types';

export function Onboarding() {
  const navigate = useNavigate();
  const { addPet } = usePets();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    type: 'dog' as Pet['type'],
    breed: '',
    age: '',
    weight: '',
    allergies: ''
  });

  const petTypes = [
    { value: 'dog', label: '🐕 Dog' },
    { value: 'cat', label: '🐈 Cat' },
    { value: 'bird', label: '🐦 Bird' },
    { value: 'rabbit', label: '🐰 Rabbit' },
    { value: 'other', label: '🐾 Other' },
  ];

  const handleSubmit = () => {
    const pet: Pet = {
      id: generateId(),
      name: formData.name,
      type: formData.type,
      breed: formData.breed,
      age: parseInt(formData.age) || 0,
      weight: parseFloat(formData.weight) || 0,
      allergies: formData.allergies.split(',').map(a => a.trim()).filter(Boolean),
      createdAt: new Date().toISOString()
    };
    addPet(pet);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-600 text-white mb-4">
            <PawPrint size={40} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">PetScan</h1>
          <p className="text-gray-600 mt-2">Keep your pet safe with every scan</p>
        </div>

        <Card>
          <CardContent>
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-center mb-4">Tell us about your pet</h2>
                <Input
                  label="Pet's Name"
                  placeholder="e.g., Buddy"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <Select
                  label="Pet Type"
                  options={petTypes}
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as Pet['type'] })}
                />
                <Input
                  label="Breed"
                  placeholder="e.g., Golden Retriever"
                  value={formData.breed}
                  onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                />
                <Button 
                  className="w-full" 
                  onClick={() => setStep(2)}
                  disabled={!formData.name}
                >
                  Continue <ArrowRight size={18} className="ml-2" />
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-center mb-4">A few more details</h2>
                <Input
                  label="Age (years)"
                  type="number"
                  placeholder="e.g., 3"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                />
                <Input
                  label="Weight (lbs)"
                  type="number"
                  placeholder="e.g., 45"
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                />
                <Input
                  label="Known Allergies (comma-separated)"
                  placeholder="e.g., chicken, wheat"
                  value={formData.allergies}
                  onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                />
                <div className="flex gap-3">
                  <Button variant="secondary" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button className="flex-1" onClick={handleSubmit}>
                    Get Started <PawPrint size={18} className="ml-2" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}