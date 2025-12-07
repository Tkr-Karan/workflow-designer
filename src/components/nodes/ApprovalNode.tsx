import { memo } from "react";
import { ShieldCheck } from "lucide-react";
import BaseNode from "./BaseNode";

const ApprovalNode = ({ data, selected }: any) => {
  return (
    <BaseNode
      selected={selected}
      title={data.label || "Approval Required"}
      icon={ShieldCheck}
    >
      <div className="flex justify-between items-center text-xs">
        <span className="font-medium text-gray-500">Approver:</span>
        <span className="font-bold text-gray-800">
          {data.approverRole || "Manager"}
        </span>
      </div>
    </BaseNode>
  );
};

export default memo(ApprovalNode);
