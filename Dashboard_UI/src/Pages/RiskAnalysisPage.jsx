export const DonutChart = ({ data }) => {
  const colors = {
    "Very High": "#EF4444", // red-500
    "High": "#F97316", // orange-500
    "Medium": "#F59E0B", // amber-500
    "Low": "#84CC16", // lime-500
    "Very Low": "#22C55E", // green-500
  };

  let cumulativePercent = 0;
  const gradients = data.map(segment => {
    const start = cumulativePercent;
    const end = cumulativePercent + segment.value;
    cumulativePercent = end;
    return `${colors[segment.label] || '#71717A'} ${start}% ${end}%`;
  });

  return (
    <div className="flex flex-col items-center">
      <div
        className="w-64 h-64 rounded-full flex items-center justify-center"
        style={{ background: `conic-gradient(${gradients.join(', ')})` }}
      >
        <div className="w-40 h-40 bg-gray-800 rounded-full"></div>
      </div>
      <div className="flex flex-wrap justify-center gap-4 mt-6">
        {data.map(segment => (
          <div key={segment.label} className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[segment.label] || '#71717A' }}></div>
            <span className="text-sm text-gray-300">{segment.label} ({segment.value}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const TopFundsTable = () => {
  const data = [
    { name: "Atlas Portföy Yönetimi Fonu", company: "Deniz Portföy Yönetimi A.Ş.", category: "Bond Funds", "1YReturn": 10.53, "3YReturn": 23.35, risk: "Low" },
    { name: "Yapı Kredi Portföy Yönetimi Fonu", company: "Yapı Kredi Portföy", category: "Equity Funds", "1YReturn": 12.66, "3YReturn": 25.22, risk: "High" },
    { name: "Atlas Portföy Yönetimi Fonu", company: "Deniz Portföy Yönetimi A.Ş.", category: "Bond Funds", "1YReturn": 10.53, "3YReturn": 23.35, risk: "Low" },
    { name: "Yapı Kredi Portföy Yönetimi Fonu", company: "Yapı Kredi Portföy", category: "Equity Funds", "1YReturn": 12.66, "3YReturn": 25.22, risk: "High" },
  ];

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg overflow-x-auto mt-8">
      <h3 className="text-xl font-semibold text-white mb-4">Sektörde En İyi Performans Gösteren Fonlar</h3>
      <table className="w-full min-w-max text-left text-gray-300">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="p-3 text-sm font-medium text-gray-400">Fon Adı</th>
            <th className="p-3 text-sm font-medium text-gray-400">Kurucu</th>
            <th className="p-3 text-sm font-medium text-gray-400">Kategori</th>
            <th className="p-3 text-sm font-medium text-gray-400">1Y Getiri</th>
            <th className="p-3 text-sm font-medium text-gray-400">3Y Getiri</th>
            <th className="p-3 text-sm font-medium text-gray-400">Risk</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="border-b border-gray-700 hover:bg-gray-700">
              <td className="p-3 whitespace-nowrap">{row.name}</td>
              <td className="p-3 whitespace-nowrap">{row.company}</td>
              <td className="p-3">{row.category}</td>
              <td className="p-3 text-green-400">{row["1YReturn"]}%</td>
              <td className="p-3 text-green-400">{row["3YReturn"]}%</td>
              <td className="p-3">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  row.risk === 'High' ? 'bg-red-200 text-red-800' : 'bg-green-200 text-green-800'
                }`}>
                  {row.risk}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};