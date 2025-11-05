export const PerformanceChart = () => {
  const data = [
    { name: 'Teknoloji Fonu', value: 90 },
    { name: 'Global Hisse Senedi', value: 75 },
    { name: 'Yenilikçi Fon', value: 60 },
    { name: 'Defansif Fon', value: 55 },
    { name: 'Sürdürülebilirlik Fonu', value: 58 },
  ];
  
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h3 className="text-xl font-semibold text-white mb-4">Şirket İçi Performans Grafiği - En İyi 5 Fon</h3>
      {/* Chart controls from image */}
      <div className="flex space-x-4 mb-6 text-sm text-gray-400">
        {['1 Hafta', '1 Ay', '6 Ay', '2023', '1 Yıl', '5 Yıl'].map(tab => (
          <button key={tab} className={`pb-1 ${tab === '1 Yıl' ? 'text-blue-400 border-b-2 border-blue-400' : 'hover:text-white'}`}>
            {tab}
          </button>
        ))}
      </div>
      <div className="space-y-4">
        {data.map(item => (
          <div key={item.name} className="flex items-center">
            <div className="w-1/3 text-sm text-gray-300 pr-4">{item.name}</div>
            <div className="w-2/3 bg-gray-700 rounded-full h-4">
              <div
                className="bg-blue-500 h-4 rounded-full"
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              ></div>
            </div>
            <div className="w-16 text-right text-sm text-gray-300 pl-4">{item.value}%</div>
          </div>
        ))}
      </div>
    </div>
  );
};

