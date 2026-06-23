import { Bell, ChevronDown, CircleUserRound, Search } from "lucide-react";

const Navbar = () => {
  return (
    <header className="h-18 bg-white shadow-md px-8 flex items-center justify-between">
      <div className="text-2xl font-bold text-black-500 whitespace-nowrap">
        LOGO
      </div>

      <div className="flex items-center flex-1 justify-center">
        <div className="relative">
          <input
            type="text"
            placeholder="Category"
            className="w-56 h-9 border border-gray-300 rounded-l-md pl-4 pr-10 outline-none"
          />

          <ChevronDown
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
        </div>

        <div className="relative -ml-px">
          <input
            type="text"
            placeholder="Search"
            className="w-72 h-9 border border-gray-300 rounded-r-md pl-4 pr-10 outline-none"
          />

          <Search
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-5 text-blue-600 shrink-0">
        <Bell size={20} strokeWidth={1.5} className="cursor-pointer" />

        <CircleUserRound
          size={24}
          strokeWidth={1.5}
          className="cursor-pointer"
        />
      </div>
    </header>
  );
};

export default Navbar;
