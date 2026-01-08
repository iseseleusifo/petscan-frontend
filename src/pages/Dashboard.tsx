import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePets } from '../hooks/usePets';
import { useScans } from '../hooks/useScans';
import { Layout } from '../components/Layout';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { PetAvatar } from '../components/PetAvatar';
import { Badge } from '../components/Badge';
import { Scan, ChevronRight, Clock, AlertTriangle } from 'lucide-react';
import { formatDate } from '../lib/utils';

export function Dashboard() {
  const navigate = useNavigate();
  const { primaryPet } = usePets();
  const { recentScans } = useScans();

  const getOverallStatus = (ingredients: any[]) => {
    if (ingredients.some(i => i.status === 'avoid')) return 'avoid';
    if (ingredients.some(i => i.status === 'caution')) return 'caution';
    return 'safe';
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome back!</h1>
            <p className="text-gray-600">Keep {primaryPet?.name} safe today</p>
          </div>
        </div>

        {/* Pet Profile Preview */}
        {primaryPet && (
          <Card onClick={() => navigate('/profile')} className="bg-gradient-to-r from-emerald-50 to-emerald-100 border-emerald-200">
            <div className="flex items-center gap-4">
              <PetAvatar pet={primaryPet} />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{primaryPet.name}</h3>
                <p className="text-sm text-gray-600">
                  {primaryPet.breed || primaryPet.type} • {primaryPet.age} years old
                </p>
                {primaryPet.allergies.length > 0 && (
                  <div className="flex items-center gap-1 mt-1 text-amber-600">
                    <AlertTriangle size={14} />
                    <span className="text-xs">{primaryPet.allergies.length} allergies tracked</span>
                  </div>
                )}
              </div>
              <ChevronRight className="text-gray-400" />
            </div>
          </Card>
        )}

        {/* Scan CTA */}
        <Card className="bg-emerald-600 text-white border-none">
          <CardContent>
            <div className="text-center py-4">
              <Scan size={48} className="mx-auto mb-3 opacity-90" />
              <h3 className="text-xl font-semibold mb-2">Scan a Product</h3>
              <p className="text-emerald-100 mb-4">
                Check if ingredients are safe for {primaryPet?.name || 'your pet'}
              </p>
              <Button 
                variant="secondary" 
                size="lg"
                onClick={() => navigate('/scan')}
                className="bg-white text-emerald-600 hover:bg-emerald-50"
              >
                Start Scanning
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Scans */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-gray-900">Recent Scans</h2>
            {recentScans.length > 0 && (
              <Link to="/history" className="text-emerald-600 text-sm font-medium">
                View All
              </Link>
            )}
          </div>
          
          {recentScans.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8 text-gray-500">
                <Clock size={32} className="mx-auto mb-2 opacity-50" />
                <p>No scans yet. Start by scanning a product!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {recentScans.map(scan => (
                <Card 
                  key={scan.id} 
                  onClick={() => navigate(`/result/${scan.id}`)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">{scan.product.name}</h4>
                      <p className="text-sm text-gray-500">{scan.product.brand}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge status={getOverallStatus(scan.product.ingredients)}>
                        {getOverallStatus(scan.product.ingredients)}
                      </Badge>
                      <ChevronRight className="text-gray-400" size={18} />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
