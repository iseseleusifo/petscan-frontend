// src/pages/Profile.tsx
import { useState } from 'react';
import { usePets } from '../hooks/usePets';
import { Layout } from '../components/Layout';
import { Card, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { PetAvatar } from '../components/PetAvatar';
import { Edit2, Save, X, AlertTriangle } from 'lucide-react';
import { Pet } from '../types';

export function Profile() {
  const { primaryPet, updatePet } = usePets();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<{
    name: string;
    type: Pet['type'];
    breed: string;
    age: number;
    weight: number;
    allergies: string[] | string;
  }>(primaryPet || {
    name: '',
    type: 'dog',
    breed: '',
    age: 0,
    weight: 0,
    allergies: []
  });

  const petTypes = [
    { value: 'dog', label: '🐕 Dog' },
    { value: 'cat', label: '🐈 Cat' },
    { value: 'bird', label: '🐦 Bird' },
    { value: 'rabbit', label: '🐰 Rabbit' },
    { value: 'other', label: '🐾 Other' },
  ];

  if (!primaryPet) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-gray-500">No pet profile found</p>
        </div>
      </Layout>
    );
  }

  const handleSave = () => {
    updatePet(primaryPet.id, {
      ...formData,
      allergies: typeof formData.allergies === 'string' 
        ? formData.allergies.split(',').map(a => a.trim()).filter(Boolean)
        : formData.allergies
    });
    setEditing(false);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Pet Profile</h1>
          {!editing && (
            <Button variant="ghost" onClick={() => {
              setFormData({
                ...primaryPet,
                allergies: primaryPet.allergies
              });
              setEditing(true);
            }}>
              <Edit2 size={18} className="mr-2" />
              Edit
            </Button>
          )}
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center mb-6">
              <PetAvatar pet={primaryPet} size="lg" />
              {!editing && (
                <>
                  <h2 className="text-xl font-bold mt-4">{primaryPet.name}</h2>
                  <p className="text-gray-600">{primaryPet.breed || primaryPet.type}</p>
                </>
              )}
            </div>

            {editing ? (
              <div className="space-y-4">
                <Input
                  label="Name"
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
                  value={formData.breed}
                  onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                />
                <Input
                  label="Age (years)"
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
                />
                <Input
                  label="Weight (lbs)"
                  type="number"
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) || 0 })}
                />
                <Input
                  label="Allergies (comma-separated)"
                  value={Array.isArray(formData.allergies) ? formData.allergies.join(', ') : formData.allergies}
                  onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                />
                <div className="flex gap-3 pt-4">
                  <Button variant="secondary" onClick={() => setEditing(false)}>
                    <X size={18} className="mr-2" />
                    Cancel
                  </Button>
                  <Button className="flex-1" onClick={handleSave}>
                    <Save size={18} className="mr-2" />
                    Save Changes
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm text-gray-500">Age</p>
                    <p className="font-medium">{primaryPet.age} years</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm text-gray-500">Weight</p>
                    <p className="font-medium">{primaryPet.weight} lbs</p>
                  </div>
                </div>

                {primaryPet.allergies.length > 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle size={18} className="text-amber-600" />
                      <h4 className="font-medium text-amber-800">Known Allergies</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {primaryPet.allergies.map((allergy, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 bg-amber-100 text-amber-700 rounded text-sm"
                        >
                          {allergy}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}