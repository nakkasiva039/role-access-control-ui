import { ChevronRight } from "lucide-react";

const Breadcrumb = () => {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-500">
      <span>Home</span>

      <ChevronRight size={14} className="shrink-0" />

      <span>Admin</span>

      <ChevronRight size={14} className="shrink-0" />

      <span>Access Control</span>
    </div>
  );
};

export default Breadcrumb;
