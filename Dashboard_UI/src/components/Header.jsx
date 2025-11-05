import { Icons } from "./common/Icons";


export const Header = () => (
  <div className="h-20 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-8">
    <div className="flex items-center">
      {/* Search bar can go here if needed, or other page-specific titles */}
    </div>
    <div className="flex items-center space-x-6">
      <button className="text-gray-400 hover:text-white">
        <Icons.SearchIcon className="w-6 h-6" />
      </button>
      <button className="text-gray-400 hover:text-white relative">
        <Icons.BellIcon className="w-6 h-6" />
        <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
      </button>
      <div className="flex items-center space-x-3">
        <img
          className="w-10 h-10 rounded-full"
          src="https://placehold.co/40x40/555/FFF?text=JD"
          alt="User"
        />
        <span className="text-white font-medium">John Doe</span>
        <button className="text-gray-400 hover:text-white">
          <Icons.ChevronDownIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  </div>
);