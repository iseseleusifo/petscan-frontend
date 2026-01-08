// src/pages/History.tsx
import { useNavigate } from 'react-router-dom';
import { useScans } from '../hooks/useScans';
import { Layout } from '../components/Layout';
import { Card, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Clock, ChevronRight, Trash2, Package } from 'lucide-react';
import { formatDate } from '../lib/utils';

export function History() {
  const navigate = useNavigate();
  const { scans, clearHistory } = useScans();

  const getOverallStatus = (ingredients: { status: string }[]) => {
    if (ingredients.some(i => i.status === 'avoid')) return 'avoid' as const;
    if (ingredients.some(i => i.status === 'caution')) return 'caution' as const;
    return 'safe' as const;
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Scan History</h1>
            <p className="text-gray-600">{scans.length} products scanned</p>
          </div>
          {scans.length > 0 && (
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => {
                if (confirm('Clear all scan history?')) {
                  clearHistory();
                }
              }}
            >
              <Trash2 size={18} />
            </Button>
          )}
        </div>

        {scans.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Clock size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 className="font-medium text-gray-900 mb-2">No scan history</h3>
              <p className="text-gray-500 mb-4">Products you scan will appear here</p>
              <Button onClick={() => navigate('/scan')}>
                Scan Your First Product
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {scans.map(scan => {
              const status = getOverallStatus(scan.product.ingredients);
              return (
                <Card 
                  key={scan.id} 
                  onClick={() => navigate(`/result/${scan.id}`)}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <Package size={24} className="text-gray-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-gray-900 truncate">
                          {scan.product.name}
                        </h4>
                        <Badge status={status}>{status}</Badge>
                      </div>
                      <p className="text-sm text-gray-500">{scan.product.brand}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {formatDate(scan.scannedAt)}
                      </p>
                    </div>
                    <ChevronRight className="text-gray-400 flex-shrink-0" size={20} />
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}