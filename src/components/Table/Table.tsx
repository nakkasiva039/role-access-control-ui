import { Funnel } from "lucide-react";
import TableRow from "./TableRow";
import { tableData } from "./tableData";

const Table = () => {
  return (
    <div className="p-6">
      <div className="border border-gray-300 rounded-md overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-300 bg-white">
          <h3 className="text-lg font-semibold text-gray-800">
            Access Controls
          </h3>

          <button className="text-blue-600 hover:text-blue-700">
            <Funnel size={18} />
          </button>
        </div>

        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 px-4 py-3 text-left">
                Case Category
              </th>

              <th className="border border-gray-300 px-4 py-3 text-left">
                Case Subcategory
              </th>

              <th className="border border-gray-300 px-4 py-3 text-left">
                Field Name
              </th>

              <th className="border border-gray-300 px-4 py-3 text-left">
                Access Type
              </th>

              <th className="border border-gray-300 px-4 py-3 text-left">
                Masking Pattern
              </th>

              <th className="border border-gray-300 px-4 py-3 text-left">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {tableData.map((row) => (
              <TableRow key={row.id} row={row} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
