
import React, { useState } from 'react';
import { Header } from './components/Header';
import { DesignGenerator } from './components/DesignGenerator';
import { VirtualTryOn } from './components/VirtualTryOn';
import { TrendPredictor } from './components/TrendPredictor';
import { Garment } from './types';

type Tab = 'create' | 'try-on' | 'trends';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('create');
  const [wardrobe, setWardrobe] = useState<Garment[]>([]);

  const addToWardrobe = (garment: Garment) => {
    // Avoid adding duplicates
    if (!wardrobe.some(item => item.id === garment.id)) {
      setWardrobe(prev => [garment, ...prev]);
      setActiveTab('try-on'); // Switch to try-on tab after adding an item
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'create':
        return <DesignGenerator addToWardrobe={addToWardrobe} />;
      case 'try-on':
        return <VirtualTryOn wardrobe={wardrobe} />;
      case 'trends':
        return <TrendPredictor />;
      default:
        return <DesignGenerator addToWardrobe={addToWardrobe} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 border-b border-gray-200">
            <nav className="-mb-px flex space-x-6" aria-label="Tabs">
              <TabButton
                label="Create Design"
                isActive={activeTab === 'create'}
                onClick={() => setActiveTab('create')}
              />
              <TabButton
                label="Virtual Try-On"
                isActive={activeTab === 'try-on'}
                onClick={() => setActiveTab('try-on')}
              />
              <TabButton
                label="Fashion Trends"
                isActive={activeTab === 'trends'}
                onClick={() => setActiveTab('trends')}
              />
            </nav>
          </div>
          <div className="transition-opacity duration-300">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

interface TabButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ label, isActive, onClick }) => {
  const activeClasses = 'border-indigo-500 text-indigo-600';
  const inactiveClasses = 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300';
  return (
    <button
      onClick={onClick}
      className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 focus:outline-none ${isActive ? activeClasses : inactiveClasses}`}
    >
      {label}
    </button>
  );
};

export default App;
