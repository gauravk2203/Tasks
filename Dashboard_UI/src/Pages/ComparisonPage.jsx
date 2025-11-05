
// --- Task 1: Comparison Table ---
export const CompanyComparisonTable = () => {
  const data = [
    { name: 'Yapı Kredi Portföy Yönetimi A.Ş.', col2: 12, col3: '34.53', col4: '23.53', col5: '23.24', col6: '23.14' },
    { name: 'Yapı Kredi Portföy Yönetimi A.Ş.', col2: 12, col3: '34.53', col4: '23.53', col5: '23.24', col6: '23.14' },
    { name: 'Yapı Kredi Portföy Yönetimi A.Ş.', col2: 12, col3: '34.53', col4: '23.53', col5: '23.24', col6: '23.14' },
    { name: 'Yapı Kredi Portföy Yönetimi A.Ş.', col2: 12, col3: '34.53', col4: '23.53', col5: '23.24', col6: '23.14' },
    { name: 'Yapı Kredi Portföy Yönetimi A.Ş.', col2: 12, col3: '34.53', col4: '23.53', col5: '23.24', col6: '23.14' },
    { name: 'Yapı Kredi Portföy Yönetimi A.Ş.', col2: 12, col3: '34.53', col4: '23.53', col5: '23.24', col6: '23.14' },
  ];

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg overflow-x-auto">
      <h3 className="text-xl font-semibold text-white mb-4">Şirket Bazlı Karşılaştırma</h3>
      <table className="w-full min-w-max text-left text-gray-300">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="p-3 text-sm font-medium text-gray-400">Fon Adı</th>
            <th className="p-3 text-sm font-medium text-gray-400">1H</th>
            <th className="p-3 text-sm font-medium text-gray-400">1AY</th>
            <th className="p-3 text-sm font-medium text-gray-400">6AY</th>
            <th className="p-3 text-sm font-medium text-gray-400">YBB</th>
            <th className="p-3 text-sm font-medium text-gray-400">1Y</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="border-b border-gray-700 hover:bg-gray-700">
              <td className="p-3 whitespace-nowrap">{row.name}</td>
              <td className="p-3">{row.col2}</td>
              <td className="p-3">{row.col3}</td>
              <td className="p-3">{row.col4}</td>
              <td className="p-3">{row.col5}</td>
              <td className="p-3">{row.col6}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};