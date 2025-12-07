import { memo } from "react";
import { Flag } from "lucide-react";
import BaseNode from "./BaseNode";

const EndNode = ({ data, selected }: any) => {
  return (
    <BaseNode
      selected={selected}
      title="End Workflow"
      icon={Flag}
      isTarget={true}
      isSource={false}
      className="!border-red-200"
    >
      <div className="text-gray-500 text-xs">
        {data.label || "Process completes."}
      </div>
    </BaseNode>
  );
};

export default memo(EndNode);
