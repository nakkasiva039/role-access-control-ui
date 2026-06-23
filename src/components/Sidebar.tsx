import {
  ChevronRight,
  Building2,
  Shield,
  CirclePlus,
  Search,
  Settings,
  HelpCircle,
} from "lucide-react";

const menu = [
  {
    id: 1,
    icon: ChevronRight,
  },
  {
    id: 2,
    icon: Building2,
  },
  {
    id: 3,
    icon: Shield,
  },
  {
    id: 4,
    icon: CirclePlus,
    hasSearch: true,
  },
  {
    id: 5,
    icon: Settings,
    active: true,
  },
  {
    id: 6,
    icon: HelpCircle,
  },
];

const Sidebar = () => {
  return (
    <aside className="w-20 bg-[#0057FF] flex flex-col items-center py-6">
      <div className="flex flex-col items-center gap-6 flex-1">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              className={`relative p-3 rounded-xl transition-all duration-200
${
  item.active
    ? "bg-[#E8F1FF] text-[#0057FF] shadow-sm"
    : "text-white hover:bg-blue-500"
}`}
            >
              {item.hasSearch ? (
                <div className="relative h-6 w-6">
                  <Icon size={24} />

                  <Search
                    size={11}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  />
                </div>
              ) : (
                <Icon size={22} />
              )}
            </button>
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
