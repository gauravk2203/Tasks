import { useState } from "react";
import { StatsBox } from "../components/common/StatsBox";
import { CompanyComparisonTable } from "./ComparisonPage";
import { PerformanceChart } from "./PerformanceChart";

export const CompanyInternalComparisonPage = () => {
  const [activeTab, setActiveTab] = useState('company');

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-bold text-white">Şirket içi karşılaştırma</h2>
        <div className="flex mt-4 md:mt-0">
          <button
            onClick={() => setActiveTab('sector')}
            className={`px-6 py-2 rounded-l-md transition-colors ${
              activeTab === 'sector'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Şirketi Sektörü ile Karşılaştırma
          </button>
          <button
            onClick={() => setActiveTab('company')}
            className={`px-6 py-2 rounded-r-md transition-colors ${
              activeTab === 'company'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Şirketin Fonlarını Kendi İçinde...
          </button>
        </div>
      </div>

      {/* Stats Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsBox title="Toplam Fon Sayısı" value="75" />
        <StatsBox title="Toplam Yönetilen Varlık" value="75.7B TL" />
        <StatsBox title="Ortalama Yönetim Ücreti" value="2.03%" />
        <StatsBox title="Ortalama 1Y Getiri" value="23.61%" subtitle="Sektörle Karşılaştır" />
      </div>

      {/* Comparison Table */}
      <CompanyComparisonTable />

      {/* Performance Chart */}
      <PerformanceChart />
    </div>
  );
};