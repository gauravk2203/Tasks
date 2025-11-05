import { Icons } from "./common/Icons";


export const Sidebar = ({ setCurrentPage, currentPage }) => {
  const navItems = [
    { name: 'Anasayfa', icon: <Icons.HomeIcon className="w-5 h-5" />, page: 'home' },
    { name: 'Hisse Senetleri', icon: <Icons.BarChartIcon className="w-5 h-5" />, page: 'stocks' },
    { name: 'Yatırım Fonları', icon: <Icons.PieChartIcon className="w-5 h-5" />, page: 'funds' },
    { name: 'Şirket içi karşılaştırma', icon: <Icons.LayersIcon className="w-5 h-5" />, page: 'task1' },
    { name: 'Sektör Risk Analizi', icon: <Icons.PieChartIcon className="w-5 h-5" />, page: 'task2b' },
    { name: 'Risk Metrikleri', icon: <Icons.BarChartIcon className="w-5 h-5" />, page: 'task2a' },
    // ... other nav items from the image
  ];

  return (
    <div className="w-64 bg-gray-900 text-gray-300 flex flex-col h-full fixed">
      <div className="flex items-center justify-center h-20 border-b border-gray-700">
        <h1 className="text-3xl font-bold text-white">finicify</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <a
            key={item.name}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setCurrentPage(item.page);
            }}
            className={`flex items-center space-x-3 p-3 rounded-lg transition-colors duration-200 ${
              currentPage === item.page
                ? 'bg-blue-600 text-white'
                : 'hover:bg-gray-700 hover:text-white'
            }`}
          >
            {item.icon}
            <span>{item.name}</span>
          </a>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-700">
        <a
          href="#"
          className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-700 hover:text-white"
        >
          <Icons.SettingsIcon className="w-5 h-5" />
          <span>Ayarlar</span>
        </a>
      </div>
    </div>
  );
};