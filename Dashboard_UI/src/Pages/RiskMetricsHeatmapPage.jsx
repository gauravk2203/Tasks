export const RiskMetricsHeatmapPage = () => {
  const data = {
    metrics: [
      { fund: 'Atlas Portföy Yönetimi Fonu', values: [6.65, 6.42, 6.31, 5.98, 5.88] },
      { fund: 'Deniz Portföy Yönetimi Fonu', values: [6.22, 6.18, 5.97, 5.61, 5.43] },
      { fund: 'Yapı Kredi Portföy Yönetimi Fonu', values: [6.55, 6.30, 6.15, 5.82, 5.74] },
      { fund: 'Atlas Portföy Yönetimi Fonu', values: [4.65, 3.42, 6.31, 2.98, 5.88] },
      { fund: 'Deniz Portföy Yönetimi Fonu', values: [8.22, 6.18, 5.97, 8.61, 5.43] },
      { fund: 'Yapı Kredi Portföy Yönetimi Fonu', values: [6.55, 9.30, 6.15, 5.82, 9.74] },
    ],
    scale: [0, 10],
  };
  
  const [min, max] = data.scale;

  /**
   * @param {number} value
   * @returns {string}
   */
  const getHeatmapColor = (value) => {
    const percent = (value - min) / (max - min);
    if (percent < 0.2) return 'bg-green-600';
    if (percent < 0.4) return 'bg-green-400';
    if (percent < 0.6) return 'bg-yellow-400';
    if (percent < 0.8) return 'bg-orange-500';
    return 'bg-red-600';
  };

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-white mb-6">Risk Metrikleri Karşılaştırması</h2>
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg overflow-x-auto">
        <div className="flex items-center justify-end mb-4 space-x-2">
          <span className="text-sm text-gray-400">Düşük Risk</span>
          <div className="flex">
            <div className="w-8 h-4 bg-green-600"></div>
            <div className="w-8 h-4 bg-green-400"></div>
            <div className="w-8 h-4 bg-yellow-400"></div>
            <div className="w-8 h-4 bg-orange-500"></div>
            <div className="w-8 h-4 bg-red-600"></div>
          </div>
          <span className="text-sm text-gray-400">Yüksek Risk</span>
        </div>
        <table className="w-full min-w-max text-left text-gray-300">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="p-3 text-sm font-medium text-gray-400 w-1/3">Fon Adı</th>
              <th className="p-3 text-sm font-medium text-gray-400 text-center">Metrik 1</th>
              <th className="p-3 text-sm font-medium text-gray-400 text-center">Metrik 2</th>
              <th className="p-3 text-sm font-medium text-gray-400 text-center">Metrik 3</th>
              <th className="p-3 text-sm font-medium text-gray-400 text-center">Metrik 4</th>
              <th className="p-3 text-sm font-medium text-gray-400 text-center">Metrik 5</th>
            </tr>
          </thead>
          <tbody>
            {data.metrics.map((row, index) => (
              <tr key={index} className="border-b border-gray-700 hover:bg-gray-700">
                <td className="p-3 whitespace-nowrap">{row.fund}</td>
                {row.values.map((val, vIndex) => (
                  <td key={vIndex} className="p-0.5">
                    <div className={`relative group w-full h-12 flex items-center justify-center rounded ${getHeatmapColor(val)} text-white font-medium`}>
                      {val.toFixed(2)}
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {row.fund}<br/>
                        Metrik {vIndex + 1}: {val.toFixed(2)}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-gray-900"></div>
                      </div>
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};