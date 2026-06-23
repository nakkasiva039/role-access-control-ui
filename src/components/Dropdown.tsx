import { ChevronDown, X } from "lucide-react";

type Props = {
  label: string;
  placeholder: string;
  values?: string[];
  required?: boolean;
};

const Dropdown = ({ label, placeholder, values = [], required }: Props) => {
  return (
    <div className="w-full">
      <label className="block mb-2 text-sm font-medium text-gray-700">
        {label}
        {required && <span className="ml-1 text-black-500">*</span>}
      </label>

      <div className="relative min-h-11 rounded-md border border-gray-300 bg-white flex items-center flex-wrap gap-2 px-3 py-2">
        {values.length > 0 ? (
          values.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-1 rounded border border-gray-300 px-2 py-1 text-sm text-black-700"
            >
              <span>{item}</span>

              <X size={16} className="cursor-pointer hover:text-red-500 mt-1" />
            </div>
          ))
        ) : (
          <span className="text-sm text-gray-400">{placeholder}</span>
        )}

        <ChevronDown
          size={18}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
        />
      </div>
    </div>
  );
};

export default Dropdown;
