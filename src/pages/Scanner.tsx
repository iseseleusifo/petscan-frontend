// src/pages/Scanner.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePets } from '../hooks/usePets';
import { useScans } from '../hooks/useScans';
import { useSettings } from '../hooks/useSettings';
import { Layout } from '../components/Layout';
import { Card, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { findProduct, productDatabase } from '../data/products';
import { generateId } from '../lib/utils';
import { Camera, Keyboard, AlertCircle, Shuffle } from 'lucide-react';

export function Scanner() {
  const navigate = useNavigate();
  const { primaryPet } = usePets();
  const { addScan } = useScans();
  const { settings } = useSettings();
  const [mode, setMode] = useState<'camera' | 'manual'>('camera');
  const [barcode, setBarcode] = useState('');
  const [error, setError] = useState('');
  const [scanning, setScanning] = useState(false);

  const handleScan = (code: string) => {
    setError('');
    const product = findProduct(code);

    if (!product) {
      setError('Product not found. Try a different barcode or use test mode.');
      return;
    }

    const scan = {
      id: generateId(),
      barcode: code,
      product,
      scannedAt: new Date().toISOString(),
      petId: primaryPet?.id || ''
    };

    addScan(scan);
    navigate(`/result/${scan.id}`);
  };

  const simulateScan = () => {
    setScanning(true);
    setTimeout(() => {
      const randomProduct = productDatabase[Math.floor(Math.random() * productDatabase.length)];
      setScanning(false);
      handleScan(randomProduct.barcode);
    }, 1500);
  };

  const getRandomBarcode = () => {
    const randomProduct = productDatabase[Math.floor(Math.random() * productDatabase.length)];
    setBarcode(randomProduct.barcode);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Scan Product</h1>
          <p className="text-gray-600">Check if it's safe for {primaryPet?.name || 'your pet'}</p>
        </div>

        {/* Mode Toggle */}
        <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
          <button
            onClick={() => setMode('camera')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md transition-colors ${
              mode === 'camera' ? 'bg-white shadow text-emerald-600' : 'text-gray-600'
            }`}
          >
            <Camera size={18} />
            Camera
          </button>
          <button
            onClick={() => setMode('manual')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md transition-colors ${
              mode === 'manual' ? 'bg-white shadow text-emerald-600' : 'text-gray-600'
            }`}
          >
            <Keyboard size={18} />
            Manual
          </button>
        </div>

        {mode === 'camera' ? (
          <Card>
            <CardContent>
              <div className="aspect-square bg-gray-900 rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                {scanning ? (
                  <div className="text-center text-white">
                    <div className="animate-pulse">
                      <Camera size={64} className="mx-auto mb-4" />
                      <p>Scanning...</p>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-48 h-1 bg-emerald-500 animate-pulse"></div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-400">
                    <Camera size={64} className="mx-auto mb-4" />
                    <p>Camera simulation</p>
                    <p className="text-sm mt-1">Click "Scan Now" to simulate</p>
                  </div>
                )}
              </div>
              <Button 
                className="w-full" 
                size="lg"
                onClick={simulateScan}
                disabled={scanning}
              >
                {scanning ? 'Scanning...' : 'Scan Now'}
              </Button>
              {settings.testMode && (
                <p className="text-center text-sm text-gray-500 mt-3">
                  Test mode: Will scan a random product from our database
                </p>
              )}
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <div className="flex-1">
                  <Input
                    label="Enter Barcode"
                    placeholder="e.g., 123456789012"
                    value={barcode}
                    onChange={(e) => setBarcode(e.target.value)}
                  />
                </div>
                <div className="pt-6">
                  <Button 
                    variant="secondary" 
                    onClick={getRandomBarcode}
                    title="Get random test barcode"
                  >
                    <Shuffle size={18} />
                  </Button>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg">
                  <AlertCircle size={18} />
                  <p className="text-sm">{error}</p>
                </div>
              )}

              <Button 
                className="w-full" 
                onClick={() => handleScan(barcode)}
                disabled={!barcode}
              >
                Look Up Product
              </Button>

              {settings.testMode && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                  <p className="text-sm text-amber-800 font-medium mb-2">Test Barcodes:</p>
                  <div className="grid grid-cols-2 gap-2 text-xs text-amber-700">
                    <span>123456789012</span>
                    <span>234567890123</span>
                    <span>345678901234</span>
                    <span>456789012345</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}