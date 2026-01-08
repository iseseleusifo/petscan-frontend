import React from 'react';
import { useSettings } from '../hooks/useSettings';
import { useScans } from '../hooks/useScans';
import { Layout } from '../components/Layout';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { ToggleLeft, ToggleRight, Download, Trash2, AlertTriangle, Info } from 'lucide-react';

export function Settings() {
  const { settings, updateSettings, resetAll } = useSettings();
  const { scans, exportData, clearHistory } = useScans();

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `petscan-history-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

        {/* Test Mode */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info size={20} />
              Test Mode
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-700">Show test barcodes</p>
                <p className="text-sm text-gray-500">Helpful for trying out the app</p>
              </div>
              <button 
                onClick={() => updateSettings({ testMode: !settings.testMode })}
                className="text-emerald-600"
              >
                {settings.testMode ? (
                  <ToggleRight size={40} />
                ) : (
                  <ToggleLeft size={40} className="text-gray-400" />
                )}
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Export Data */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download size={20} />
              Export Data
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Download your scan history as a JSON file ({scans.length} scans)
            </p>
            <Button 
              variant="secondary" 
              onClick={handleExport}
              disabled={scans.length === 0}
            >
              <Download size={18} className="mr-2" />
              Export Scan History
            </Button>
          </CardContent>
        </Card>

        {/* Clear History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trash2 size={20} />
              Clear History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Delete all your scan history. This cannot be undone.
            </p>
            <Button 
              variant="secondary"
              onClick={() => {
                if (confirm('Are you sure you want to clear all scan history?')) {
                  clearHistory();
                }
              }}
              disabled={scans.length === 0}
            >
              <Trash2 size={18} className="mr-2" />
              Clear Scan History
            </Button>
          </CardContent>
        </Card>

        {/* Reset All */}
        <Card className="border-red-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <AlertTriangle size={20} />
              Reset Everything
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Delete all data including pet profile, scan history, and settings. This will restart the app.
            </p>
            <Button 
              variant="danger"
              onClick={() => {
                if (confirm('Are you sure? This will delete ALL your data and cannot be undone.')) {
                  resetAll();
                }
              }}
            >
              <Trash2 size={18} className="mr-2" />
              Reset All Data
            </Button>
          </CardContent>
        </Card>

        {/* App Info */}
        <div className="text-center text-sm text-gray-500 pt-4">
          <p>PetScan v1.0.0</p>
          <p className="mt-1">Made with 🐾 for pet lovers</p>
        </div>
      </div>
    </Layout>
  );
}
