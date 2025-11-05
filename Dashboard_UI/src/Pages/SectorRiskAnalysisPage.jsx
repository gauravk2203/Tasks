import { DonutChart } from "./RiskAnalysisPage";
import { TopFundsTable } from "./RiskAnalysisPage";

export const SectorRiskAnalysisPage = () => {
  const pieData = [
    { label: "Very High", value: 12.53 }, // Reordered from image for a better gradient
    { label: "High", value: 49.3 },
    { label: "Medium", value: 14 },
    { label: "Low", value: 8 },
    { label: "Very Low", value: 3 },
  ];

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-white mb-6">Sektör Risk Analizi</h2>
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-semibold text-white mb-4 text-center">Sektör Fonları Risk Analizi</h3>
        <DonutChart data={pieData} />
      </div>
      <TopFundsTable />
    </div>
  );
};