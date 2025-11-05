import {Sidebar} from './components/Sidebar'
import {Header} from './components/Header'
import {CompanyInternalComparisonPage} from './Pages/CompanyInternalComparisonPage'
import {RiskMetricsHeatmapPage} from './Pages/RiskMetricsHeatmapPage'
import {SectorRiskAnalysisPage} from './Pages/SectorRiskAnalysisPage'

import { useState } from 'react'

export default function App() {
  const [currentPage, setCurrentPage] = useState('task1'); // Default to Task 1 page

  const renderPage = () => {
    switch (currentPage) {
      case 'task1':
        return <CompanyInternalComparisonPage />;
      case 'task2a':
        return <RiskMetricsHeatmapPage />;
      case 'task2b':
        return <SectorRiskAnalysisPage />;
      case 'home':
        return <div className="p-8"><h2 className="text-3xl font-bold text-white">Anasayfa</h2></div>;
      case 'stocks':
        return <div className="p-8"><h2 className="text-3xl font-bold text-white">Hisse Senetleri</h2></div>;
      case 'funds':
        return <div className="p-8"><h2 className="text-3xl font-bold text-white">Yatırım Fonları</h2></div>;
      default:
        return <CompanyInternalComparisonPage />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col ml-64">
        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-800/50">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}