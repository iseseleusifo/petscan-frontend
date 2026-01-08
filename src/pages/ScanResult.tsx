import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useScans } from '../hooks/useScans';
import { usePets } from '../hooks/usePets';
import { Layout } from '../components/Layout';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { IngredientList } from '../components/IngredientList';
import { ArrowLeft, Scan, AlertTriangle, CheckCircle, XCircle, Package } from 'lucide-react';
import { formatDate } from '../lib/utils';

export function ScanResult() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getScan } = useScans();
  const { primaryPet } = usePets();
  
  const scan = getScan(id || '');

  if (!scan) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-gray-500">Scan not found</p>
          <Button className="mt-4" onClick={() => navigate('/scan')}>
            Scan New Product
          </Button>
        </div>
      </Layout>
    );
  }

  const { product } = scan;
  
  const safeCount = product.ingredients.filter(i => i.status === 'safe').length;
  const cautionCount = product.ingredients.filter(i => i.status === 'caution').length;
  const avoidCount = product.ingredients.filter(i => i.status === 'avoid').length;

  const getOverallStatus = () => {
    if (avoidCount > 0) return { status: 'avoid' as const, label: 'Not Recommended', icon: XCircle, color: 'text-red-600 bg-red-50' };
    if (cautionCount > 0) return { status: 'caution' as const, label: 'Use Caution', icon: AlertTriangle, color: 'text-amber-600 bg-amber-50' };
    return { status: 'safe' as const, label: 'Safe for Your Pet', icon: CheckCircle, color: 'text-emerald-600 bg-emerald-50' };
  };

  const overall = getOverallStatus();
  const OverallIcon = overall.icon;

  const isPetCompatible = product.petTypes.includes(primaryPet?.type || 'dog');

  return (
    <Layout>
      <div className="space-y-6">
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        {/* Overall Status */}
        <Card className={overall.color}>
          <CardContent className="text-center py-6">
            <OverallIcon size={48} className="mx-auto mb-3" />
            <h2 className="text-xl font-bold">{overall.label}</h2>
            <p className="text-sm opacity-75 mt-1">
              for {primaryPet?.name || 'your pet'}
            </p>
          </CardContent>
        </Card>

        {/* Product Info */}
        <Card>
          <CardHeader>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Package size={24} className="text-gray-600" />
              </div>
              <div className="flex-1">
                <CardTitle>{product.name}</CardTitle>
                <p className="text-gray-600">{product.brand}</p>
                <p className="text-sm text-gray-500 mt-1">
                  Barcode: {scan.barcode}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Badge status="safe">{safeCount}</Badge>
                <span className="text-gray-600">safe</span>
              </div>
              <div className="flex items-center gap-1">
                <Badge status="caution">{cautionCount}</Badge>
                <span className="text-gray-600">caution</span>
              </div>
              <div className="flex items-center gap-1">
                <Badge status="avoid">{avoidCount}</Badge>
                <span className="text-gray-600">avoid</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pet Compatibility Warning */}
        {!isPetCompatible && (
          <Card className="bg-red-50 border-red-200">
            <CardContent className="flex items-center gap-3">
              <AlertTriangle className="text-red-600" size={24} />
              <div>
                <p className="font-medium text-red-800">Not for {primaryPet?.type}s</p>
                <p className="text-sm text-red-600">This product is designed for: {product.petTypes.join(', ')}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Product Notes */}
        {product.notes && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Product Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{product.notes}</p>
            </CardContent>
          </Card>
        )}

        {/* Ingredients */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Ingredients Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <IngredientList ingredients={product.ingredients} />
          </CardContent>
        </Card>

        {/* Scan Info */}
        <p className="text-center text-sm text-gray-500">
          Scanned on {formatDate(scan.scannedAt)}
        </p>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={() => navigate('/history')}>
            View History
          </Button>
          <Button className="flex-1" onClick={() => navigate('/scan')}>
            <Scan size={18} className="mr-2" />
            Scan Another
          </Button>
        </div>
      </div>
    </Layout>
  );
}
