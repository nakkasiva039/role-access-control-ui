import Dropdown from "../Dropdown";
import SearchInput from "../SearchInput";
import Table from "../Table/Table";

const SearchCard = () => {
  return (
    <div className="mt-6 rounded-sm bg-white shadow-md">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800">
          Maintain Role Level Access Control
        </h2>
      </div>

      <div className="p-6">
        <div className="bg-gray-50 rounded-sm p-6">
          <h3 className="text-base font-semibold text-gray-700 mb-6">
            Search Criteria
          </h3>

          <div className="grid grid-cols-3 gap-6 items-start">
            <SearchInput
              label="Role"
              placeholder="Select Role"
              required={true}
            />
            <Dropdown
              label="Access Control Type"
              placeholder="Select Type"
              required={true}
            />
            <Dropdown
              label="Case Category"
              placeholder="Select Category"
              values={["NRI", "Corporate"]}
            />
          </div>

          <div className="mt-6 w-1/3">
            <Dropdown
              label="Case Sub-Category"
              placeholder="Select Sub-Category"
              values={["Address Update", "Stop Check"]}
            />
          </div>

          <div className="flex justify-end gap-3 mt-8">
            <button className="px-8 py-2 rounded-md border border-gray-300 bg-white">
              Clear
            </button>

            <button className="px-8 py-2 rounded-md bg-blue-600 text-white">
              Search
            </button>
          </div>
        </div>
      </div>
      <Table />
    </div>
  );
};

export default SearchCard;
