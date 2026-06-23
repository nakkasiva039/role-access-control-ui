import { Eye, SquarePen } from "lucide-react";

type Props = {
  row: {
    caseCategory: string;
    caseSubCategory: string;
    fieldName: string;
    accessType: string;
    maskingPattern: string;
  };
};

const TableRow = ({ row }: Props) => {
  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="px-4 py-3">{row.caseCategory}</td>

      <td className="px-4 py-3">{row.caseSubCategory}</td>

      <td className="px-4 py-3">{row.fieldName}</td>

      <td className="px-4 py-3">{row.accessType}</td>

      <td className="px-4 py-3">{row.maskingPattern}</td>

      <td className="px-4 py-3">
        <div className="flex gap-3 text-blue-600">
          <Eye size={18} className="cursor-pointer" />
          <SquarePen size={18} className="cursor-pointer" />
        </div>
      </td>
    </tr>
  );
};

export default TableRow;
