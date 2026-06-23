import { Search } from "lucide-react";

type Props = {
  label: string;
  placeholder: string;
  required?: boolean;
};

const SearchInput = ({ label, placeholder, required }: Props) => {
  return (
    <div className="w-full">
      <label className="block mb-2 text-sm font-medium text-gray-700">
        {label}
        {required && <span className="ml-1 text-black-500">*</span>}
      </label>

      <div className="relative">
        <input
          type="text"
          placeholder={placeholder}
          className="w-full h-11 rounded-md border border-gray-300 bg-white px-3 pr-10 outline-none"
        />

        <Search
          size={18}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
        />
      </div>
    </div>
  );
};

export default SearchInput;
