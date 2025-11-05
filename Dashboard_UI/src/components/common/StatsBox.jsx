export const StatsBox = ({ title, value, subtitle }) => (
  <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
    <h3 className="text-sm font-medium text-gray-400">{title}</h3>
    <p className="text-3xl font-bold text-white mt-2">{value}</p>
    {subtitle && <p className="text-sm text-green-400 mt-1">{subtitle}</p>}
  </div>
);