import { useState, useEffect } from 'react';
import { ScanResult } from '../types';

const STORAGE_KEY = 'petscan_history';

export function useScans() {
  const [scans, setScans] = useState<ScanResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setScans(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const saveScans = (newScans: ScanResult[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newScans));
    setScans(newScans);
  };

  const addScan = (scan: ScanResult) => {
    saveScans([scan, ...scans]);
  };

  const deleteScan = (id: string) => {
    saveScans(scans.filter(s => s.id !== id));
  };

  const clearHistory = () => {
    saveScans([]);
  };

  const getScan = (id: string) => scans.find(s => s.id === id);

  const recentScans = scans.slice(0, 5);

  const exportData = () => {
    return JSON.stringify(scans, null, 2);
  };

  return {
    scans,
    loading,
    recentScans,
    addScan,
    deleteScan,
    clearHistory,
    getScan,
    exportData
  };
}
